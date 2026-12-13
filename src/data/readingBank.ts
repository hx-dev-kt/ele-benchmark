import type { Difficulty, Grade, Passage, ReadingStrand } from './types.ts'

export type ItemSpec = {
  difficulty: Difficulty
  skill: string
  prompt: string
  answer: string
  wrong: [string, string, string]
  explanation: string
}

export type PassageStrand = Extract<ReadingStrand, 'fiction' | 'nonfiction'>

export type PassageSet = { strand: PassageStrand; passage: Passage; items: ItemSpec[] }

export const WORD_RANGE: Record<Grade, [number, number]> = { 2: [50, 230], 3: [80, 330] }

// Flesch-Kincaid ceilings; the hand-written passages score below these.
export const MAX_READING_LEVEL: Record<Grade, number> = { 2: 4, 3: 5 }

const MAX_TEXT_LENGTH = 200

export function countSyllables(word: string): number {
  const clean = word.toLowerCase().replace(/[^a-z]/g, '')
  if (clean.length === 0) return 0
  if (clean.length <= 3) return 1
  const trimmed = clean.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '')
  return Math.max(1, trimmed.match(/[aeiouy]{1,2}/g)?.length ?? 1)
}

export function countWords(text: string): number {
  return text.split(/\s+/).filter((word) => /[a-z0-9]/i.test(word)).length
}

/** Flesch-Kincaid grade level: a rough U.S. grade estimate for a passage. */
export function readingLevel(text: string): number {
  const words = text.split(/\s+/).filter((word) => /[a-z]/i.test(word))
  if (words.length === 0) return 0
  const sentences = Math.max(1, text.split(/[.!?]+["”’)]*(?:\s|$)/).filter((s) => /[a-z]/i.test(s)).length)
  const syllables = words.reduce((sum, word) => sum + countSyllables(word), 0)
  return 0.39 * (words.length / sentences) + 11.8 * (syllables / words.length) - 15.59
}

const isText = (value: unknown, max = MAX_TEXT_LENGTH): value is string =>
  typeof value === 'string' && value.trim().length > 0 && value.length <= max

const normalize = (text: string) => text.trim().toLowerCase().replace(/\s+/g, ' ')

export function normalizeTitle(title: string): string {
  return normalize(title).replace(/[^a-z0-9 ]/g, '')
}

export type ValidationResult = { ok: true; value: PassageSet } | { ok: false; errors: string[] }

/** Checks untrusted data (model output or hand-edited JSON) before it reaches students. */
export function validatePassageSet(raw: unknown, grade: Grade): ValidationResult {
  const errors: string[] = []
  if (typeof raw !== 'object' || raw === null) return { ok: false, errors: ['Not an object'] }
  const data = raw as Record<string, unknown>
  const passage = data.passage as Record<string, unknown> | undefined

  if (data.strand !== 'fiction' && data.strand !== 'nonfiction') errors.push('strand must be "fiction" or "nonfiction"')
  if (typeof passage !== 'object' || passage === null) return { ok: false, errors: [...errors, 'Missing passage'] }

  const expectedGenre = data.strand === 'fiction' ? 'Fiction' : 'Nonfiction'
  if (passage.genre !== expectedGenre) errors.push(`passage.genre must be "${expectedGenre}" for strand "${String(data.strand)}"`)
  if (!isText(passage.title, 60)) errors.push('passage.title must be 1–60 characters')

  const paragraphs = passage.paragraphs
  if (!Array.isArray(paragraphs) || paragraphs.length < 2 || paragraphs.length > 8 || !paragraphs.every((p) => isText(p, 800))) {
    errors.push('passage.paragraphs must be 2–8 non-empty strings')
  } else {
    const text = paragraphs.join(' ')
    const words = countWords(text)
    const [min, max] = WORD_RANGE[grade]
    if (words < min || words > max) errors.push(`passage has ${words} words; grade ${grade} needs ${min}–${max}`)
    const level = readingLevel(text)
    if (level > MAX_READING_LEVEL[grade]) {
      errors.push(`reading level ${level.toFixed(1)} is above the grade ${grade} limit of ${MAX_READING_LEVEL[grade]}`)
    }
  }

  const items = data.items
  if (!Array.isArray(items) || items.length < 2 || items.length > 5) {
    errors.push('items must be an array of 2–5 questions')
  } else {
    items.forEach((item: unknown, index) => {
      const label = `items[${index}]`
      if (typeof item !== 'object' || item === null) {
        errors.push(`${label} is not an object`)
        return
      }
      const q = item as Record<string, unknown>
      if (q.difficulty !== 1 && q.difficulty !== 2 && q.difficulty !== 3) errors.push(`${label}.difficulty must be 1, 2, or 3`)
      for (const field of ['skill', 'prompt', 'answer'] as const) {
        if (!isText(q[field])) errors.push(`${label}.${field} must be 1–${MAX_TEXT_LENGTH} characters`)
      }
      if (!isText(q.explanation, 300)) errors.push(`${label}.explanation must be 1–300 characters`)
      if (!Array.isArray(q.wrong) || q.wrong.length !== 3 || !q.wrong.every((w) => isText(w))) {
        errors.push(`${label}.wrong must be exactly 3 non-empty strings`)
      } else if (isText(q.answer)) {
        const choices = [q.answer, ...q.wrong].map((c) => normalize(c as string))
        if (new Set(choices).size !== 4) errors.push(`${label} answer choices must all be different`)
      }
    })
    const levels = new Set(items.map((item: unknown) => (item as { difficulty?: unknown } | null)?.difficulty))
    if (levels.size < 2) errors.push('items must include at least two difficulty levels')
  }

  if (errors.length > 0) return { ok: false, errors }
  const p = passage as unknown as Passage
  return {
    ok: true,
    value: {
      strand: data.strand as PassageStrand,
      passage: { title: p.title.trim(), genre: p.genre, paragraphs: p.paragraphs.map((x) => x.trim()) },
      items: (items as ItemSpec[]).map((q) => ({
        difficulty: q.difficulty,
        skill: q.skill.trim(),
        prompt: q.prompt.trim(),
        answer: q.answer.trim(),
        wrong: q.wrong.map((w) => w.trim()) as ItemSpec['wrong'],
        explanation: q.explanation.trim(),
      })),
    },
  }
}

/** Pulls a JSON object out of a model reply, tolerating ```json fences or surrounding text. */
export function extractJson(reply: string): unknown {
  const fenced = reply.match(/```(?:json)?\s*([\s\S]*?)```/)
  const body = fenced ? fenced[1] : reply
  const start = body.indexOf('{')
  const end = body.lastIndexOf('}')
  if (start === -1 || end <= start) throw new Error('No JSON object found in reply')
  return JSON.parse(body.slice(start, end + 1))
}

/** Adds new passages, skipping titles already present, keeping at most `limit` (newest dropped first). */
export function mergePassages(existing: PassageSet[], incoming: PassageSet[], reservedTitles: Iterable<string>, limit: number) {
  const seen = new Set([...reservedTitles].map(normalizeTitle))
  const merged: PassageSet[] = []
  const skipped: string[] = []
  for (const set of [...existing, ...incoming]) {
    const key = normalizeTitle(set.passage.title)
    if (seen.has(key) || merged.length >= limit) {
      skipped.push(set.passage.title)
      continue
    }
    seen.add(key)
    merged.push(set)
  }
  return { merged, skipped }
}
