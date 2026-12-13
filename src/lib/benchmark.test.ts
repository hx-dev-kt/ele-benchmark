import { describe, expect, it } from 'vitest'
import { MATH_GENERATORS } from '../data/math'
import { MAP_MATH_GENERATORS } from '../data/mathMap'
import { validatePassageSet } from '../data/readingBank'
import { isCorrectSelection } from '../data/types'
import { READING_QUESTIONS } from '../data/reading'
import type { Difficulty, Grade, Question, Subject } from '../data/types'
import { TEST_LENGTH, buildStrandPlan, createQuestion, nextDifficulty, scoreResponses, strandsFor, type Response } from './benchmark'
import { MAX_ENTRIES, parseHistory } from './history'
import {
  MAP_GOALS,
  MAP_LENGTH,
  MAP_PASSAGE_FILES,
  MATH_GOAL_BY_KEY,
  WINTER_NORMS,
  buildMapPlan,
  buildMapReadingQuestions,
  createMapQuestion,
  difficultyFor,
  estimateRit,
  scoreMapResponses,
} from './map'
import { createRng } from './random'

const grades: Grade[] = [2, 3]
const difficulties: Difficulty[] = [1, 2, 3]

function expectWellFormed(options: string[], answer: string) {
  expect(options).toHaveLength(4)
  expect(new Set(options).size).toBe(4)
  expect(options).toContain(answer)
}

describe('math generators', () => {
  for (const generator of MATH_GENERATORS) {
    for (const grade of generator.grades) {
      it(`${generator.key} grade ${grade} always yields 4 distinct options including the answer`, () => {
        for (const difficulty of difficulties) {
          for (let seed = 0; seed < 300; seed++) {
            const draft = generator.make(createRng(seed * 7 + difficulty), difficulty, grade)
            expectWellFormed(draft.options, draft.answer)
            expect(draft.prompt.length).toBeGreaterThan(0)
          }
        }
      })
    }
  }

  it('reads clocks consistently with the answer', () => {
    const clock = MATH_GENERATORS.find((g) => g.key === 'time')!
    for (let seed = 0; seed < 200; seed++) {
      const draft = clock.make(createRng(seed), 2, 2)
      if (draft.visual?.kind !== 'clock') throw new Error('expected clock visual')
      expect(draft.answer).toBe(`${draft.visual.hour}:${String(draft.visual.minute).padStart(2, '0')}`)
    }
  })

  it('computes grade 2 whole-hour elapsed time from the clock', () => {
    const clock = MATH_GENERATORS.find((g) => g.key === 'time')!
    for (let seed = 0; seed < 200; seed++) {
      const draft = clock.make(createRng(seed), 3, 2)
      if (draft.visual?.kind !== 'clock') throw new Error('expected clock visual')
      const hours = Number(draft.prompt.match(/takes (\d+) hours/)![1])
      const endHour = ((draft.visual.hour + hours - 1) % 12) + 1
      expect(draft.answer).toBe(`${endHour}:${String(draft.visual.minute).padStart(2, '0')}`)
    }
  })
})

describe('reading bank', () => {
  for (const grade of grades) {
    it(`grade ${grade} items are well formed with unique ids and cover every strand at every difficulty`, () => {
      const items = READING_QUESTIONS[grade]
      expect(new Set(items.map((q) => q.id)).size).toBe(items.length)
      for (const item of items) expectWellFormed(item.options, item.answer)
      for (const strand of strandsFor('reading', grade)) {
        const levels = new Set(items.filter((q) => q.strand === strand).map((q) => q.difficulty))
        expect([...levels].sort()).toEqual([1, 2, 3])
      }
    })
  }
})

describe('adaptive engine', () => {
  it('moves difficulty up after correct answers and down after misses, within 1–3', () => {
    expect(nextDifficulty(2, true)).toBe(3)
    expect(nextDifficulty(3, true)).toBe(3)
    expect(nextDifficulty(2, false)).toBe(1)
    expect(nextDifficulty(1, false)).toBe(1)
  })

  it('covers each strand evenly in the plan', () => {
    const plan = buildStrandPlan('math', 3, 15, createRng(1))
    const counts = strandsFor('math', 3).map((strand) => plan.filter((s) => s === strand).length)
    expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(1)
  })

  it('does not repeat reading questions within a full test', () => {
    for (const grade of grades) {
      const rng = createRng(grade)
      const used = new Set<string>()
      for (const strand of buildStrandPlan('reading', grade, 12, rng)) {
        const q = createQuestion(grade, 'reading', strand, 2, used, rng)
        expect(used.has(q.id)).toBe(false)
        used.add(q.id)
      }
    }
  })
})

describe('scoring', () => {
  const simulate = (grade: Grade, isCorrect: (q: Question) => boolean, subject: Subject = 'math', seed = 42): Response[] => {
    const rng = createRng(seed)
    const used = new Set<string>()
    let difficulty: Difficulty = 2
    return buildStrandPlan(subject, grade, TEST_LENGTH[subject], rng).map((strand) => {
      const question = createQuestion(grade, subject, strand, difficulty, used, rng)
      used.add(question.id)
      const correct = isCorrect(question)
      difficulty = nextDifficulty(difficulty, correct)
      return { question, selected: correct ? question.answer : 'x', correct, seconds: 10 }
    })
  }

  it('rates a student who answers everything correctly above benchmark', () => {
    const result = scoreResponses(3, 'math', simulate(3, () => true))
    expect(result.band).toBe('Above benchmark')
    expect(result.correct).toBe(15)
    expect(result.strands.every((s) => s.level === 'Strong')).toBe(true)
  })

  it('gives correct hard math items bonus points, capped at 100, but not reading items', () => {
    const responses = simulate(3, () => true)
    expect(scoreResponses(3, 'math', responses).score).toBe(100)
    expect(scoreResponses(3, 'reading', responses).score).toBeLessThan(100)
  })

  it('has enough hard reading items that a perfect run stays at the top difficulty', () => {
    for (const grade of grades) {
      for (let seed = 0; seed < 50; seed++) {
        const responses = simulate(grade, () => true, 'reading', seed)
        expect(responses.slice(1).map((r) => r.question.difficulty), `grade ${grade} seed ${seed}`).toEqual(Array(responses.length - 1).fill(3))
      }
    }
  })

  it('rates a student who misses everything below benchmark', () => {
    const result = scoreResponses(2, 'math', simulate(2, () => false))
    expect(result.band).toBe('Below benchmark')
    expect(result.score).toBeLessThan(10)
  })

  it('scores a student who only handles easy items lower than one who handles hard items', () => {
    const easyOnly = scoreResponses(2, 'math', simulate(2, (q) => q.difficulty === 1))
    const strong = scoreResponses(2, 'math', simulate(2, (q) => q.difficulty <= 2))
    expect(easyOnly.score).toBeLessThan(strong.score)
  })
})

describe('MAP mode', () => {
  const subjects: Subject[] = ['math', 'reading']

  const simulateMap = (grade: Grade, subject: Subject, isCorrect: (q: Question) => boolean, seed = 7): Response[] => {
    const rng = createRng(seed)
    const used = new Set<string>()
    const responses: Response[] = []
    for (const goal of buildMapPlan(subject, MAP_LENGTH[subject].full, rng)) {
      const { rit } = estimateRit(subject, grade, responses.map((r) => ({ difficulty: r.question.difficulty, correct: r.correct })))
      const question = createMapQuestion(grade, subject, goal, difficultyFor(subject, grade, rit), used, rng)
      used.add(question.id)
      const correct = isCorrect(question)
      responses.push({ question, selected: correct ? question.answer : 'x', correct, seconds: 10 })
    }
    return responses
  }

  it('maps every math generator to a goal area', () => {
    for (const generator of MATH_GENERATORS) expect(MATH_GOAL_BY_KEY[generator.key], generator.key).toBeDefined()
  })

  const expectWellFormedMap = (q: Pick<Question, 'options' | 'answer' | 'answers'>, label: string) => {
    expect(new Set(q.options).size, label).toBe(q.options.length)
    if (q.answers) {
      expect(q.options, label).toHaveLength(5)
      expect(new Set(q.answers).size, label).toBe(2)
      for (const choice of q.answers) expect(q.options, label).toContain(choice)
    } else {
      expectWellFormed(q.options, q.answer)
    }
  }

  for (const generator of MAP_MATH_GENERATORS) {
    for (const grade of generator.grades) {
      it(`MAP ${generator.key} grade ${grade} yields well-formed items at every level`, () => {
        for (const difficulty of difficulties) {
          for (let seed = 0; seed < 300; seed++) {
            const draft = generator.make(createRng(seed * 13 + difficulty), difficulty, grade)
            expectWellFormedMap(draft, `${generator.key} g${grade} d${difficulty} seed ${seed}: ${draft.prompt}`)
          }
        }
      })
    }
  }

  for (const grade of grades) {
    it(`grade ${grade} MAP reading set is well formed and passes the passage checks`, () => {
      const sets = MAP_PASSAGE_FILES.flatMap((file) => file.passages[grade])
      expect(new Set(sets.map((set) => set.passage.title)).size).toBe(sets.length)
      for (const set of sets) {
        const result = validatePassageSet(set, grade)
        expect(result.ok ? [] : result.errors, set.passage.title).toEqual([])
      }
      const items = buildMapReadingQuestions(grade)
      expect(new Set(items.map((q) => q.id)).size).toBe(items.length)
      for (const item of items) expectWellFormedMap(item, item.prompt)
      for (const goal of MAP_GOALS.reading) {
        const levels = new Set(items.filter((q) => q.mapGoal === goal.id).map((q) => q.difficulty))
        expect([...levels].sort(), goal.id).toEqual([1, 2, 3].filter((d) => goal.id !== 'craft' || d > 1))
      }
    })
  }

  it('grades choose-two items only when exactly both answers are picked', () => {
    const q = { answer: 'a and b', answers: ['a', 'b'] }
    expect(isCorrectSelection(q, ['b', 'a'])).toBe(true)
    expect(isCorrectSelection(q, ['a'])).toBe(false)
    expect(isCorrectSelection(q, ['a', 'c'])).toBe(false)
    expect(isCorrectSelection({ answer: 'a' }, ['a'])).toBe(true)
  })

  for (const subject of subjects) {
    for (const grade of grades) {
      it(`${subject} grade ${grade} full test draws mostly from the MAP-only set`, () => {
        const isMapItem = (q: Question) => (subject === 'math' ? q.id.startsWith('map-') : /^m\d-/.test(q.id))
        for (let seed = 0; seed < 10; seed++) {
          const responses = simulateMap(grade, subject, (q) => q.difficulty < 3, seed)
          const share = responses.filter((r) => isMapItem(r.question)).length / responses.length
          expect(share, `seed ${seed}`).toBeGreaterThanOrEqual(subject === 'math' ? 0.95 : 0.85)
        }
      })
    }
  }

  for (const subject of subjects) {
    for (const grade of grades) {
      it(`${subject} grade ${grade} full test never repeats an item and covers every goal area`, () => {
        for (let seed = 0; seed < 10; seed++) {
          const responses = simulateMap(grade, subject, (q) => q.difficulty < 3, seed)
          expect(new Set(responses.map((r) => r.question.id)).size).toBe(responses.length)
          const goals = new Set(responses.map((r) => r.question.mapGoal))
          expect([...goals].sort()).toEqual(MAP_GOALS[subject].map((g) => g.id).sort())
        }
      })
    }
  }

  it('raises the RIT estimate with each additional correct answer', () => {
    const rits = [0, 10, 20, 30, 40].map(
      (correct) => estimateRit('reading', 3, Array.from({ length: 40 }, (_, i) => ({ difficulty: 2 as Difficulty, correct: i < correct }))).rit,
    )
    for (let i = 1; i < rits.length; i++) expect(rits[i]).toBeGreaterThan(rits[i - 1])
    expect(Math.abs(rits[2] - WINTER_NORMS.reading[3].mean)).toBeLessThan(1)
  })

  it('places perfect and zero runs at opposite ends of the winter norms', () => {
    for (const subject of subjects) {
      const high = scoreMapResponses(3, subject, simulateMap(3, subject, () => true), 'full')
      const low = scoreMapResponses(3, subject, simulateMap(3, subject, () => false), 'full')
      expect(high.map!.rit).toBeGreaterThan(WINTER_NORMS[subject][3].mean + 15)
      expect(high.band).toBe('Above benchmark')
      expect(low.map!.rit).toBeLessThan(WINTER_NORMS[subject][3].mean - 15)
      expect(low.band).toBe('Below benchmark')
      expect(high.map!.low).toBeLessThan(high.map!.rit)
      expect(high.map!.high).toBeGreaterThan(high.map!.rit)
    }
  })

  it('serves harder items to a student who keeps answering correctly', () => {
    const responses = simulateMap(2, 'math', () => true)
    expect(responses.slice(-10).every((r) => r.question.difficulty === 3)).toBe(true)
  })
})

describe('history', () => {
  it('ignores corrupt or tampered storage', () => {
    expect(parseHistory(null)).toEqual([])
    expect(parseHistory('not json')).toEqual([])
    expect(parseHistory('{"a":1}')).toEqual([])
    const valid = { id: '1', date: '2026-01-01', grade: 2, subject: 'math', score: 50, band: 'At benchmark', correct: 5, total: 10 }
    expect(parseHistory(JSON.stringify([valid, { ...valid, grade: 9 }, 'junk']))).toEqual([valid])
    const map = { ...valid, mode: 'map', rit: 190 }
    expect(parseHistory(JSON.stringify([map, { ...map, mode: 'other' }, { ...map, rit: '190' }]))).toEqual([map])
  })

  it('keeps the most recent results', () => {
    const entries = Array.from({ length: MAX_ENTRIES + 20 }, (_, i) => ({ id: String(i), date: '2026-01-01', grade: 2, subject: 'math', score: 50, band: 'At benchmark', correct: 5, total: 10 }))
    const history = parseHistory(JSON.stringify(entries))
    expect(history).toHaveLength(MAX_ENTRIES)
    expect(history[0].id).toBe('0')
  })
})
