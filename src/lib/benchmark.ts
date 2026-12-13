import { MATH_GENERATORS, type MathGenerator } from '../data/math'
import { READING_QUESTIONS } from '../data/reading'
import { STRANDS, type Difficulty, type Grade, type Question, type Strand, type Subject } from '../data/types'
import { pick, shuffle, type Rng } from './random'

export const TEST_LENGTH: Record<Subject, number> = { math: 15, reading: 12 }
export const START_DIFFICULTY: Difficulty = 2

export type Response = {
  question: Question
  selected: string
  correct: boolean
  seconds: number
}

export type Band = 'Above benchmark' | 'At benchmark' | 'Approaching benchmark' | 'Below benchmark'

export type StrandResult = {
  /** Reporting category id: a SOL strand or a MAP goal area. */
  id: string
  /** Skill-practice strand that best matches this category. */
  strand: Strand
  name: string
  correct: number
  total: number
  level: 'Strong' | 'Developing' | 'Needs practice'
}

export type MapLength = 'full' | 'short'
export type TestConfig = { mode: 'sol' } | { mode: 'map'; length: MapLength }

export type MapDetails = {
  length: MapLength
  /** Estimated RIT and the ±1 standard-error range around it. */
  rit: number
  low: number
  high: number
  percentile: number
  achievement: 'Low' | 'Low Average' | 'Average' | 'High Average' | 'High'
  normMean: number
}

export type BenchmarkResult = {
  grade: Grade
  subject: Subject
  mode: TestConfig['mode']
  score: number
  band: Band
  correct: number
  total: number
  seconds: number
  strands: StrandResult[]
  responses: Response[]
  map?: MapDetails
}

export function nextDifficulty(current: Difficulty, correct: boolean): Difficulty {
  return (correct ? Math.min(3, current + 1) : Math.max(1, current - 1)) as Difficulty
}

export function strandsFor(subject: Subject, grade: Grade): Strand[] {
  return STRANDS[subject]
    .map((item) => item.id)
    .filter((strand) => subject === 'reading' || MATH_GENERATORS.some((g) => g.strand === strand && g.grades.includes(grade)))
}

/** Interleaves strands so every reporting category gets roughly equal coverage. */
export function buildStrandPlan(subject: Subject, grade: Grade, length: number, rng: Rng): Strand[] {
  const strands = strandsFor(subject, grade)
  const plan: Strand[] = []
  while (plan.length < length) plan.push(...shuffle(rng, strands))
  return plan.slice(0, length)
}

function hashText(text: string): string {
  let hash = 0
  for (let i = 0; i < text.length; i++) hash = (Math.imul(hash, 31) + text.charCodeAt(i)) | 0
  return (hash >>> 0).toString(36)
}

export function createQuestion(
  grade: Grade,
  subject: Subject,
  strand: Strand,
  difficulty: Difficulty,
  usedIds: ReadonlySet<string>,
  rng: Rng,
): Question {
  if (subject === 'reading') {
    const pool = READING_QUESTIONS[grade].filter((q) => !usedIds.has(q.id))
    const candidates = pool.filter((q) => q.strand === strand)
    const source = candidates.length > 0 ? candidates : pool.length > 0 ? pool : READING_QUESTIONS[grade]
    const closest = Math.min(...source.map((q) => Math.abs(q.difficulty - difficulty)))
    const chosen = pick(rng, source.filter((q) => Math.abs(q.difficulty - difficulty) === closest))
    return { ...chosen, options: shuffle(rng, chosen.options) }
  }

  const generators = MATH_GENERATORS.filter((g) => g.strand === strand && g.grades.includes(grade))
  let question: Question | undefined
  for (let attempt = 0; attempt < 25; attempt++) {
    question = makeMathQuestion(pick(rng, generators), grade, difficulty, rng)
    if (!usedIds.has(question.id)) break
  }
  return question!
}

export function makeMathQuestion(generator: MathGenerator, grade: Grade, difficulty: Difficulty, rng: Rng): Question {
  const draft = generator.make(rng, difficulty, grade)
  const id = `${generator.key}-${hashText(draft.prompt + JSON.stringify(draft.visual ?? ''))}`
  return { ...draft, id, grade, subject: 'math', strand: generator.strand, difficulty }
}

function bandFor(score: number): Band {
  if (score >= 75) return 'Above benchmark'
  if (score >= 55) return 'At benchmark'
  if (score >= 35) return 'Approaching benchmark'
  return 'Below benchmark'
}

/**
 * Points for a correct answer at each level. Hard math items go a step beyond the
 * grade-level basics (two-step and work-backward problems), so they earn a bonus.
 */
export const CORRECT_POINTS: Record<Subject, Record<Difficulty, number>> = {
  math: { 1: 1, 2: 2.5, 3: 4 },
  reading: { 1: 1, 2: 2, 3: 3 },
}

export function strandLevel(correct: number, total: number): StrandResult['level'] {
  const ratio = total === 0 ? 0 : correct / total
  return ratio >= 0.8 ? 'Strong' : ratio >= 0.5 ? 'Developing' : 'Needs practice'
}

/**
 * Practice estimate, not an official scale score. Each item earns its points
 * when correct and one level less when missed, so harder items reached by an
 * adaptive test count for more than raw percent correct. Scores are out of
 * 3 points per item and capped at 100, so math bonus points raise the score.
 */
export function scoreResponses(grade: Grade, subject: Subject, responses: Response[]): BenchmarkResult {
  const points = responses.reduce((sum, r) => sum + (r.correct ? CORRECT_POINTS[subject][r.question.difficulty] : r.question.difficulty - 1), 0)
  const score = responses.length === 0 ? 0 : Math.min(100, Math.round((points / (responses.length * 3)) * 100))
  const strands = strandsFor(subject, grade).map((strand): StrandResult => {
    const items = responses.filter((r) => r.question.strand === strand)
    const correct = items.filter((r) => r.correct).length
    return {
      id: strand,
      strand,
      name: STRANDS[subject].find((s) => s.id === strand)!.name,
      correct,
      total: items.length,
      level: strandLevel(correct, items.length),
    }
  })
  return {
    grade,
    subject,
    mode: 'sol',
    score,
    band: bandFor(score),
    correct: responses.filter((r) => r.correct).length,
    total: responses.length,
    seconds: responses.reduce((sum, r) => sum + r.seconds, 0),
    strands,
    responses,
  }
}
