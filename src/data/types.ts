export type Grade = 2 | 3
export type Subject = 'math' | 'reading'
export type Difficulty = 1 | 2 | 3

export type MathStrand = 'number-sense' | 'computation' | 'measurement' | 'data' | 'algebra'
export type ReadingStrand = 'word-analysis' | 'fiction' | 'nonfiction'
export type Strand = MathStrand | ReadingStrand

/** NWEA MAP Growth–style goal areas, used only by the MAP practice mode. */
export type MapGoal =
  | 'oa'
  | 'number-ops'
  | 'measurement-data'
  | 'geometry'
  | 'literary'
  | 'informational'
  | 'craft'
  | 'vocabulary'

export type Coin = 'penny' | 'nickel' | 'dime' | 'quarter'

export type Visual =
  | { kind: 'clock'; hour: number; minute: number }
  | { kind: 'fraction'; parts: number; shaded: number }
  | { kind: 'array'; rows: number; columns: number; squares?: boolean }
  | { kind: 'barGraph'; title: string; labels: string[]; values: number[]; step: number }
  | { kind: 'coins'; coins: Coin[] }
  /** Tick marks split start–end into equal intervals; `labeled` and `point` are tick indexes. */
  | { kind: 'numberLine'; start: number; end: number; intervals: number; labeled: number[]; point: number; fractions?: boolean }
  | { kind: 'table'; headers: [string, string]; rows: [string, string][] }

export type Passage = {
  title: string
  genre: 'Fiction' | 'Nonfiction'
  /** A paragraph starting with "## " is shown as a section heading. */
  paragraphs: string[]
}

export type Question = {
  id: string
  grade: Grade
  subject: Subject
  strand: Strand
  skill: string
  difficulty: Difficulty
  prompt: string
  options: string[]
  /** Display text of the correct choice; for multi-select items, the correct choices joined by `joinChoices`. */
  answer: string
  /** Set only for multi-select ("choose TWO") items: every choice that must be selected. */
  answers?: string[]
  explanation: string
  passage?: Passage
  visual?: Visual
  /** Set for questions served by the MAP practice mode. */
  mapGoal?: MapGoal
}

export const STRANDS: Record<Subject, { id: Strand; name: string }[]> = {
  math: [
    { id: 'number-sense', name: 'Number & Number Sense' },
    { id: 'computation', name: 'Computation & Estimation' },
    { id: 'measurement', name: 'Measurement & Geometry' },
    { id: 'data', name: 'Probability & Statistics' },
    { id: 'algebra', name: 'Patterns, Functions & Algebra' },
  ],
  reading: [
    { id: 'word-analysis', name: 'Word Analysis & Vocabulary' },
    { id: 'fiction', name: 'Comprehension of Fiction' },
    { id: 'nonfiction', name: 'Comprehension of Nonfiction' },
  ],
}

/** A response is correct only when exactly the right choices are selected. */
export function isCorrectSelection(question: Pick<Question, 'answer' | 'answers'>, selected: readonly string[]): boolean {
  const expected = question.answers ?? [question.answer]
  return selected.length === expected.length && expected.every((choice) => selected.includes(choice))
}

/** Shows several chosen answers as one line; a semicolon reads well even when choices are sentences. */
export function joinChoices(choices: readonly string[]): string {
  return choices.join('; ')
}

export function choicesNeeded(question: Pick<Question, 'answers'>): number {
  return question.answers?.length ?? 1
}

export function strandName(strand: Strand): string {
  for (const list of Object.values(STRANDS)) {
    const match = list.find((item) => item.id === strand)
    if (match) return match.name
  }
  return strand
}
