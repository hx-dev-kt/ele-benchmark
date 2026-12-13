import { describe, expect, it } from 'vitest'
import { BUILT_IN_PASSAGES } from './passages'
import { READING_QUESTIONS, READING_SETS, buildReadingQuestions, loadGeneratedPassages, type ReadingSetId } from './reading'
import { extractJson, mergePassages, normalizeTitle, readingLevel, validatePassageSet, type PassageSet } from './readingBank'

const sample = (grade: 2 | 3): PassageSet => structuredClone(BUILT_IN_PASSAGES[grade].find((set) => set.strand === 'nonfiction')!)

describe('validatePassageSet', () => {
  for (const grade of [2, 3] as const) {
    it(`accepts every built-in grade ${grade} passage`, () => {
      for (const set of BUILT_IN_PASSAGES[grade]) {
        const result = validatePassageSet(set, grade)
        expect(result.ok ? [] : result.errors, set.passage.title).toEqual([])
      }
    })
  }

  it('rejects duplicate or missing answer choices', () => {
    const set = sample(2)
    set.items[0].wrong = [set.items[0].answer, 'b', 'c']
    const result = validatePassageSet(set, 2)
    expect(result.ok).toBe(false)
  })

  it('rejects passages written above grade level', () => {
    const set = sample(2)
    set.passage.paragraphs = [
      'Photosynthesis is the biochemical mechanism whereby chlorophyll-containing organisms transform electromagnetic radiation into chemical energy, generating carbohydrates and liberating molecular oxygen.',
      'Consequently, terrestrial ecosystems fundamentally depend upon autotrophic organisms, which constitute the foundational trophic level supporting heterotrophic consumers throughout the biosphere, including invertebrates and vertebrates.',
      'Environmental scientists investigate atmospheric concentrations, temperature variability, and precipitation patterns to understand productivity across geographically diverse ecological communities internationally.',
    ]
    const result = validatePassageSet(set, 2)
    expect(result.ok).toBe(false)
    if (!result.ok) expect(result.errors.join(' ')).toMatch(/reading level/)
  })

  it('rejects a mismatched genre and malformed input', () => {
    const set = sample(3)
    set.passage.genre = 'Fiction'
    expect(validatePassageSet(set, 3).ok).toBe(false)
    expect(validatePassageSet(null, 3).ok).toBe(false)
    expect(validatePassageSet({ strand: 'poetry' }, 3).ok).toBe(false)
  })

  it('scores simple text lower than complex text', () => {
    expect(readingLevel('The cat sat on the mat. It was a sunny day.')).toBeLessThan(
      readingLevel('Comprehensive environmental regulations necessitate considerable administrative documentation.'),
    )
  })
})

describe('extractJson', () => {
  it('handles plain JSON, code fences, and surrounding text', () => {
    expect(extractJson('{"a":1}')).toEqual({ a: 1 })
    expect(extractJson('Here you go:\n```json\n{"a":2}\n```\nEnjoy!')).toEqual({ a: 2 })
    expect(extractJson('Sure! {"a":{"b":3}} done')).toEqual({ a: { b: 3 } })
    expect(() => extractJson('no json here')).toThrow()
  })
})

describe('mergePassages', () => {
  it('skips duplicate and reserved titles and enforces the limit', () => {
    const make = (title: string) => ({ ...sample(2), passage: { ...sample(2).passage, title } })
    const { merged, skipped } = mergePassages([make('One')], [make('one!'), make('Two'), make('Busy Beavers'), make('Three')], ['Busy Beavers'], 3)
    expect(merged.map((s) => s.passage.title)).toEqual(['One', 'Two', 'Three'])
    expect(skipped).toEqual(['one!', 'Busy Beavers'])
  })
})

describe('loadGeneratedPassages', () => {
  it('keeps valid passages and drops invalid or duplicate ones', () => {
    const fresh = { ...sample(2), passage: { ...sample(2).passage, title: 'A Brand New Story' } }
    const loaded = loadGeneratedPassages(2, [fresh, sample(2), { junk: true }])
    expect(loaded.map((s) => s.passage.title)).toEqual(['A Brand New Story'])
    expect(loadGeneratedPassages(2, 'not an array')).toEqual([])
  })

  it('keeps every reading set complete and distinct so sets can be rotated', () => {
    const titles = new Set<string>()
    for (const grade of [2, 3] as const) {
      const allIds = new Set<string>()
      for (const setId of Object.keys(READING_SETS) as ReadingSetId[]) {
        const items = buildReadingQuestions(grade, setId).filter((q) => !q.id.includes('-g-'))
        for (const strand of ['word-analysis', 'fiction', 'nonfiction']) {
          const levels = new Set(items.filter((q) => q.strand === strand).map((q) => q.difficulty))
          expect([...levels].sort(), `set ${setId} grade ${grade} ${strand}`).toEqual([1, 2, 3])
        }
        for (const q of items) {
          expect(allIds.has(q.id), q.id).toBe(false)
          allIds.add(q.id)
        }
        for (const set of READING_SETS[setId].passages[grade]) {
          const key = normalizeTitle(set.passage.title)
          expect(titles.has(key), set.passage.title).toBe(false)
          titles.add(key)
        }
      }
    }
  })

  it('gives generated items unique ids in the question bank', () => {
    for (const grade of [2, 3] as const) {
      const ids = READING_QUESTIONS[grade].map((q) => q.id)
      expect(new Set(ids).size).toBe(ids.length)
    }
  })
})
