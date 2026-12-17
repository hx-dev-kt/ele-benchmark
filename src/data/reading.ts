import generatedGrade2 from './generated/reading-grade2.json'
import generatedGrade3 from './generated/reading-grade3.json'
import { BUILT_IN_PASSAGES } from './passages'
import { normalizeTitle, validatePassageSet, type ItemSpec, type PassageSet } from './readingBank'
import { SET_A_PASSAGES, SET_A_WORDS } from './readingSetA'
import { SET_B_PASSAGES, SET_B_WORDS } from './readingSetB'
import { SET_C_PASSAGES, SET_C_WORDS } from './readingSetC'
import { SET_D_PASSAGES, SET_D_WORDS } from './readingSetD'
import { SET_E_PASSAGES, SET_E_WORDS } from './readingSetE'
import { SET_F_PASSAGES, SET_F_WORDS } from './readingSetF'
import { SET_G_PASSAGES, SET_G_WORDS } from './readingSetG'
import { SET_H_PASSAGES, SET_H_WORDS } from './readingSetH'
import { SET_I_PASSAGES, SET_I_WORDS } from './readingSetI'
import { SET_J_PASSAGES, SET_J_WORDS } from './readingSetJ'
import { SET_K_PASSAGES, SET_K_WORDS } from './readingSetK'
import type { Grade, Passage, Question, ReadingStrand } from './types'

type ReadingSet = { passages: Record<Grade, PassageSet[]>; words: Record<Grade, ItemSpec[]> }

export const READING_SETS = {
  A: { passages: SET_A_PASSAGES, words: SET_A_WORDS },
  B: { passages: SET_B_PASSAGES, words: SET_B_WORDS },
  C: { passages: SET_C_PASSAGES, words: SET_C_WORDS },
  D: { passages: SET_D_PASSAGES, words: SET_D_WORDS },
  E: { passages: SET_E_PASSAGES, words: SET_E_WORDS },
  F: { passages: SET_F_PASSAGES, words: SET_F_WORDS },
  G: { passages: SET_G_PASSAGES, words: SET_G_WORDS },
  H: { passages: SET_H_PASSAGES, words: SET_H_WORDS },
  I: { passages: SET_I_PASSAGES, words: SET_I_WORDS },
  J: { passages: SET_J_PASSAGES, words: SET_J_WORDS },
  K: { passages: SET_K_PASSAGES, words: SET_K_WORDS },
} satisfies Record<string, ReadingSet>

export type ReadingSetId = keyof typeof READING_SETS

/** Which hand-written set students see. Change this to rotate sets; generated passages are always included. */
export const ACTIVE_READING_SET: ReadingSetId = 'K'

const GENERATED_RAW: Record<Grade, unknown> = { 2: generatedGrade2, 3: generatedGrade3 }

/** Loads script-generated passages, re-validating them and skipping titles that duplicate built-in ones. */
export function loadGeneratedPassages(grade: Grade, raw: unknown = GENERATED_RAW[grade]): PassageSet[] {
  if (!Array.isArray(raw)) return []
  const seen = new Set(BUILT_IN_PASSAGES[grade].map((set) => normalizeTitle(set.passage.title)))
  const accepted: PassageSet[] = []
  for (const entry of raw) {
    const result = validatePassageSet(entry, grade)
    if (!result.ok) {
      console.warn(`Skipping invalid generated grade ${grade} passage:`, result.errors)
      continue
    }
    const key = normalizeTitle(result.value.passage.title)
    if (seen.has(key)) continue
    seen.add(key)
    accepted.push(result.value)
  }
  return accepted
}

function slug(text: string) {
  return normalizeTitle(text).replace(/ /g, '-').slice(0, 40)
}

export function buildReadingQuestions(grade: Grade, setId: ReadingSetId): Question[] {
  const { passages, words } = READING_SETS[setId]
  // Set A keeps its original ids; other sets get a distinct prefix.
  const prefix = setId === 'A' ? `r${grade}` : `r${grade}${setId.toLowerCase()}`
  const build = (id: string, strand: ReadingStrand, item: ItemSpec, passage?: Passage): Question => ({
    id,
    grade,
    subject: 'reading',
    strand,
    skill: item.skill,
    difficulty: item.difficulty,
    prompt: item.prompt,
    options: [item.answer, ...item.wrong],
    answer: item.answer,
    explanation: item.explanation,
    passage,
  })
  return [
    ...passages[grade].flatMap((set, setIndex) =>
      set.items.map((item, itemIndex) => build(`${prefix}-p${setIndex}-${itemIndex}`, set.strand, item, set.passage)),
    ),
    ...loadGeneratedPassages(grade).flatMap((set) =>
      set.items.map((item, itemIndex) => build(`r${grade}-g-${slug(set.passage.title)}-${itemIndex}`, set.strand, item, set.passage)),
    ),
    ...words[grade].map((item, index) => build(`${prefix}-w${index}`, 'word-analysis', item)),
  ]
}

export const READING_QUESTIONS: Record<Grade, Question[]> = {
  2: buildReadingQuestions(2, ACTIVE_READING_SET),
  3: buildReadingQuestions(3, ACTIVE_READING_SET),
}
