import { MATH_GENERATORS } from '../data/math'
import { MAP_MATH_GENERATORS } from '../data/mathMap'
import { READING_SETS, buildReadingQuestions, type ReadingSetId } from '../data/reading'
import { MAP_PASSAGES, MAP_WORDS, type MapItemSpec, type MapPassageSet } from '../data/readingMap'
import { MAP_PASSAGES_2 } from '../data/readingMap2'
import { joinChoices, type Difficulty, type Grade, type MapGoal, type Question, type Strand, type Subject } from '../data/types'
import {
  makeMathQuestion,
  strandLevel,
  type Band,
  type BenchmarkResult,
  type MapDetails,
  type MapLength,
  type Response,
  type StrandResult,
} from './benchmark'
import { pick, shuffle, type Rng } from './random'

/** Full length mirrors MAP Growth 2–5 (about 40 reading and 43 math items). */
export const MAP_LENGTH: Record<Subject, Record<MapLength, number>> = {
  math: { full: 43, short: 20 },
  reading: { full: 40, short: 20 },
}

export const MAP_MINUTES: Record<MapLength, number> = { full: 50, short: 25 }

type GoalInfo = { id: MapGoal; name: string; weight: number; practice: Strand }

/**
 * Goal areas modeled on MAP Growth 2–5, each weighted equally. MAP reports literary
 * and informational craft separately; the question bank is too small for that, so
 * they are combined.
 */
export const MAP_GOALS: Record<Subject, GoalInfo[]> = {
  math: [
    { id: 'oa', name: 'Operations & Algebraic Thinking', weight: 1, practice: 'algebra' },
    { id: 'number-ops', name: 'Number & Operations', weight: 1, practice: 'number-sense' },
    { id: 'measurement-data', name: 'Measurement & Data', weight: 1, practice: 'measurement' },
    { id: 'geometry', name: 'Geometry', weight: 1, practice: 'measurement' },
  ],
  reading: [
    { id: 'literary', name: 'Literary Text: Key Ideas & Details', weight: 1, practice: 'fiction' },
    { id: 'informational', name: 'Informational Text: Key Ideas & Details', weight: 1, practice: 'nonfiction' },
    { id: 'craft', name: 'Language, Craft & Structure', weight: 1, practice: 'nonfiction' },
    { id: 'vocabulary', name: 'Vocabulary: Acquisition & Use', weight: 1, practice: 'word-analysis' },
  ],
}

export function mapGoalName(goal: MapGoal): string {
  return Object.values(MAP_GOALS).flat().find((g) => g.id === goal)?.name ?? goal
}

/** NWEA 2025 MAP Growth student achievement norms, winter term (week 20). */
export const WINTER_NORMS: Record<Subject, Record<Grade, { mean: number; sd: number }>> = {
  reading: { 2: { mean: 177, sd: 17 }, 3: { mean: 190, sd: 18 } },
  math: { 2: { mean: 181, sd: 16 }, 3: { mean: 193, sd: 16 } },
}

/** Assumed RIT of each difficulty level relative to the grade's winter mean. */
const DIFFICULTY_OFFSET: Record<Difficulty, number> = { 1: -12, 2: 0, 3: 12 }
const DIFFICULTIES: Difficulty[] = [1, 2, 3]

export const MATH_GOAL_BY_KEY: Record<string, MapGoal> = {
  'place-value': 'number-ops',
  compare: 'number-ops',
  rounding: 'number-ops',
  fractions: 'number-ops',
  'even-odd': 'oa',
  'add-subtract': 'oa',
  'equal-groups': 'oa',
  'multiply-divide': 'oa',
  patterns: 'oa',
  'missing-number': 'oa',
  time: 'measurement-data',
  money: 'measurement-data',
  'bar-graph': 'measurement-data',
  geometry: 'geometry',
}

function mathGoal(key: string, skill: string): MapGoal {
  // The geometry generator also makes perimeter and area items, which MAP reports under measurement.
  if (skill === 'Perimeter' || skill === 'Area') return 'measurement-data'
  return MATH_GOAL_BY_KEY[key]
}

const CRAFT_SKILLS = new Set([
  'Author’s purpose',
  'Figurative language',
  'Text structure',
  'Text features',
  'Vocabulary in context',
  'Compare and contrast',
  'Compare ideas',
  'Similes',
  'Idioms',
])

export function readingGoal(question: Pick<Question, 'strand' | 'skill'>): MapGoal {
  if (question.strand === 'word-analysis') return 'vocabulary'
  if (CRAFT_SKILLS.has(question.skill)) return 'craft'
  return question.strand === 'fiction' ? 'literary' : 'informational'
}

function mapItemQuestion(id: string, grade: Grade, strand: Question['strand'], item: MapItemSpec, passage?: Question['passage']): Question {
  return {
    id,
    grade,
    subject: 'reading',
    strand,
    skill: item.skill,
    difficulty: item.difficulty,
    prompt: item.prompt,
    options: [item.answer, ...(item.also ? [item.also] : []), ...item.wrong],
    answer: item.also ? joinChoices([item.answer, item.also]) : item.answer,
    ...(item.also && { answers: [item.answer, item.also] }),
    explanation: item.explanation,
    passage,
    mapGoal: item.goal,
  }
}

/** Every MAP-only passage file, each with its own id prefix so existing ids never shift. */
export const MAP_PASSAGE_FILES: { prefix: string; passages: Record<Grade, MapPassageSet[]> }[] = [
  { prefix: 'p', passages: MAP_PASSAGES },
  { prefix: 'q', passages: MAP_PASSAGES_2 },
]

/** The MAP-only reading set (ids start with "m"). */
export function buildMapReadingQuestions(grade: Grade): Question[] {
  return [
    ...MAP_PASSAGE_FILES.flatMap(({ prefix, passages }) =>
      passages[grade].flatMap((set, setIndex) =>
        set.items.map((item, itemIndex) => mapItemQuestion(`m${grade}-${prefix}${setIndex}-${itemIndex}`, grade, set.strand, item, set.passage)),
      ),
    ),
    ...MAP_WORDS[grade].map((item, index) => mapItemQuestion(`m${grade}-w${index}`, grade, 'word-analysis', item)),
  ]
}

const readingPools: Partial<Record<Grade, { map: Question[]; backup: Question[] }>> = {}

/**
 * MAP-style items come first. The SOL sets A–J are a backup so a 40-item test
 * never runs out when a goal area has no unused MAP item at the right level.
 */
export function mapReadingPool(grade: Grade): { map: Question[]; backup: Question[] } {
  if (!readingPools[grade]) {
    const backup = new Map<string, Question>()
    for (const setId of Object.keys(READING_SETS) as ReadingSetId[]) {
      for (const q of buildReadingQuestions(grade, setId)) backup.set(q.id, { ...q, mapGoal: readingGoal(q) })
    }
    readingPools[grade] = { map: buildMapReadingQuestions(grade), backup: [...backup.values()] }
  }
  return readingPools[grade]
}

/** Interleaves goal areas by weight, shuffling each block so goals don't come in a fixed order. */
export function buildMapPlan(subject: Subject, length: number, rng: Rng): MapGoal[] {
  const block = MAP_GOALS[subject].flatMap((g) => Array<MapGoal>(g.weight).fill(g.id))
  const plan: MapGoal[] = []
  while (plan.length < length) plan.push(...shuffle(rng, block))
  return plan.slice(0, length)
}

export function itemRit(subject: Subject, grade: Grade, difficulty: Difficulty): number {
  return WINTER_NORMS[subject][grade].mean + DIFFICULTY_OFFSET[difficulty]
}

/** Picks the difficulty whose assumed RIT is closest to the current estimate, like MAP's item selection. */
export function difficultyFor(subject: Subject, grade: Grade, rit: number): Difficulty {
  return DIFFICULTIES.reduce((best, d) => (Math.abs(itemRit(subject, grade, d) - rit) < Math.abs(itemRit(subject, grade, best) - rit) ? d : best))
}

type Scored = { difficulty: Difficulty; correct: boolean }

/**
 * Rasch-model ability estimate on the RIT scale (10 RIT = 1 logit). Uses the
 * grade's winter norm as a prior, so perfect or zero scores stay finite.
 */
export function estimateRit(subject: Subject, grade: Grade, items: Scored[]): { rit: number; se: number } {
  const { mean, sd } = WINTER_NORMS[subject][grade]
  let theta = mean
  let information = 1 / (sd * sd)
  for (let iteration = 0; iteration < 50; iteration++) {
    let gradient = -(theta - mean) / (sd * sd)
    information = 1 / (sd * sd)
    for (const item of items) {
      const p = 1 / (1 + Math.exp(-(theta - itemRit(subject, grade, item.difficulty)) / 10))
      gradient += ((item.correct ? 1 : 0) - p) / 10
      information += (p * (1 - p)) / 100
    }
    const step = gradient / information
    theta += step
    if (Math.abs(step) < 0.01) break
  }
  return { rit: theta, se: 1 / Math.sqrt(information) }
}

function normalCdf(z: number): number {
  // Abramowitz–Stegun 7.1.26 approximation of erf.
  const x = Math.abs(z) / Math.SQRT2
  const t = 1 / (1 + 0.3275911 * x)
  const erf = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x)
  return 0.5 * (1 + Math.sign(z) * erf)
}

function closestFirst(difficulty: Difficulty): Difficulty[] {
  return [...DIFFICULTIES].sort((a, b) => Math.abs(a - difficulty) - Math.abs(b - difficulty))
}

/** Picks the closest difficulty available; at that level, MAP-style items win over backup items. */
function pickReading(grade: Grade, goal: MapGoal, difficulty: Difficulty, usedIds: ReadonlySet<string>, rng: Rng): Question | undefined {
  const { map, backup } = mapReadingPool(grade)
  const usable = (pool: Question[]) => pool.filter((q) => q.mapGoal === goal && !usedIds.has(q.id))
  const [mapItems, backupItems] = [usable(map), usable(backup)]
  const all = [...mapItems, ...backupItems]
  if (all.length === 0) return undefined
  const closest = Math.min(...all.map((q) => Math.abs(q.difficulty - difficulty)))
  const atLevel = (pool: Question[]) => pool.filter((q) => Math.abs(q.difficulty - difficulty) === closest)
  const preferred = atLevel(mapItems)
  const chosen = pick(rng, preferred.length > 0 ? preferred : atLevel(backupItems))
  return { ...chosen, options: shuffle(rng, chosen.options) }
}

function generateMath(grade: Grade, goal: MapGoal, difficulty: Difficulty, usedIds: ReadonlySet<string>, rng: Rng): Question | undefined {
  const mapGenerators = MAP_MATH_GENERATORS.filter((g) => g.goal === goal && g.grades.includes(grade))
  const backupGenerators = MATH_GENERATORS.filter(
    (g) => g.grades.includes(grade) && (MATH_GOAL_BY_KEY[g.key] === goal || (goal === 'measurement-data' && g.key === 'geometry')),
  )
  for (const level of closestFirst(difficulty)) {
    for (let attempt = 0; attempt < 30 && mapGenerators.length > 0; attempt++) {
      const question = makeMathQuestion(pick(rng, mapGenerators), grade, level, rng)
      if (!usedIds.has(question.id)) return { ...question, mapGoal: goal }
    }
    for (let attempt = 0; attempt < 30 && backupGenerators.length > 0; attempt++) {
      const generator = pick(rng, backupGenerators)
      const question = makeMathQuestion(generator, grade, level, rng)
      if (mathGoal(generator.key, question.skill) === goal && !usedIds.has(question.id)) return { ...question, mapGoal: goal }
    }
  }
  return undefined
}

/** Serves an unused item from the planned goal, falling back to other goals before ever repeating one. */
export function createMapQuestion(
  grade: Grade,
  subject: Subject,
  goal: MapGoal,
  difficulty: Difficulty,
  usedIds: ReadonlySet<string>,
  rng: Rng,
): Question {
  const make = subject === 'reading' ? pickReading : generateMath
  const others = shuffle(
    rng,
    MAP_GOALS[subject].map((g) => g.id).filter((id) => id !== goal),
  )
  for (const candidate of [goal, ...others]) {
    const question = make(grade, candidate, difficulty, usedIds, rng)
    if (question) return question
  }
  return make(grade, goal, difficulty, new Set(), rng)!
}

function achievementFor(percentile: number): MapDetails['achievement'] {
  if (percentile <= 20) return 'Low'
  if (percentile <= 40) return 'Low Average'
  if (percentile <= 60) return 'Average'
  if (percentile <= 80) return 'High Average'
  return 'High'
}

function bandForPercentile(percentile: number): Band {
  if (percentile > 60) return 'Above benchmark'
  if (percentile > 40) return 'At benchmark'
  if (percentile > 20) return 'Approaching benchmark'
  return 'Below benchmark'
}

/** Practice estimate only: item RITs are assumed from difficulty levels, not calibrated by NWEA. */
export function scoreMapResponses(grade: Grade, subject: Subject, responses: Response[], length: MapLength): BenchmarkResult {
  const { mean, sd } = WINTER_NORMS[subject][grade]
  const { rit, se } = estimateRit(
    subject,
    grade,
    responses.map((r) => ({ difficulty: r.question.difficulty, correct: r.correct })),
  )
  const percentile = Math.min(99, Math.max(1, Math.round(normalCdf((rit - mean) / sd) * 100)))
  const strands = MAP_GOALS[subject].map((goal): StrandResult => {
    const items = responses.filter((r) => r.question.mapGoal === goal.id)
    const correct = items.filter((r) => r.correct).length
    return { id: goal.id, strand: goal.practice, name: goal.name, correct, total: items.length, level: strandLevel(correct, items.length) }
  })
  return {
    grade,
    subject,
    mode: 'map',
    score: percentile,
    band: bandForPercentile(percentile),
    correct: responses.filter((r) => r.correct).length,
    total: responses.length,
    seconds: responses.reduce((sum, r) => sum + r.seconds, 0),
    strands,
    responses,
    map: {
      length,
      rit: Math.round(rit),
      low: Math.round(rit - se),
      high: Math.round(rit + se),
      percentile,
      achievement: achievementFor(percentile),
      normMean: mean,
    },
  }
}
