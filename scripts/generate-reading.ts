/**
 * Generates new grade 2–3 reading passages with an AI model and saves the ones that
 * pass validation to src/data/generated/. Run it before `npm run dev` or `npm run build`.
 *
 *   npm run generate:reading -- --grade 2 --count 5
 *
 * Works with any OpenAI-compatible chat completions API. Credentials come only from the
 * environment (or a git-ignored .env.local file) and are never written to disk or logged.
 */
import { readFile, rename, writeFile } from 'node:fs/promises'
import { parseArgs } from 'node:util'
import { BUILT_IN_PASSAGES } from '../src/data/passages.ts'
import {
  MAX_READING_LEVEL,
  WORD_RANGE,
  extractJson,
  mergePassages,
  validatePassageSet,
  type PassageSet,
  type PassageStrand,
} from '../src/data/readingBank.ts'
import type { Grade } from '../src/data/types.ts'

const MAX_PASSAGES_PER_GRADE = 60
const MAX_ATTEMPTS = 3
const REQUEST_TIMEOUT_MS = 90_000

const TOPICS: Record<PassageStrand, string[]> = {
  fiction: [
    'a class pet that goes missing', 'learning to ride a bike', 'a rainy-day indoor adventure', 'a new kid at school',
    'helping a neighbor', 'a lost library book', 'a garden that will not grow', 'a school play',
    'a camping trip', 'making something for a family member', 'a snow day', 'a friendship argument and making up',
    'trying a new food', 'a lemonade stand', 'a field trip to a farm', 'a sibling who wants to help',
  ],
  nonfiction: [
    'how frogs grow', 'what bats eat', 'how bridges stay up', 'the water cycle', 'why leaves change color',
    'how honey is made', 'the Chesapeake Bay', 'how seeds travel', 'what astronauts eat', 'how penguins stay warm',
    'how mail gets delivered', 'recycling plastic', 'how a library works', 'Virginia state symbols',
    'how volcanoes form', 'how dogs help people', 'the life of a pumpkin', 'how weather is measured',
  ],
}

const SKILLS: Record<PassageStrand, string> = {
  fiction: 'story details, character feelings or traits, problem and solution, sequence, lesson or theme, vocabulary in context',
  nonfiction: 'key details, main idea, sequence, cause and effect, author’s purpose, text features, vocabulary in context',
}

type Config = { baseUrl: string; apiKey: string; model: string }

function resolveConfig(): Config {
  const env = process.env
  if (env.LLM_API_KEY) {
    return { apiKey: env.LLM_API_KEY, baseUrl: env.LLM_BASE_URL ?? 'https://api.openai.com/v1', model: env.LLM_MODEL ?? 'gpt-4o-mini' }
  }
  if (env.OPENAI_API_KEY) {
    return { apiKey: env.OPENAI_API_KEY, baseUrl: env.LLM_BASE_URL ?? 'https://api.openai.com/v1', model: env.LLM_MODEL ?? 'gpt-4o-mini' }
  }
  if (env.GITHUB_TOKEN) {
    return { apiKey: env.GITHUB_TOKEN, baseUrl: env.LLM_BASE_URL ?? 'https://models.github.ai/inference', model: env.LLM_MODEL ?? 'openai/gpt-4o-mini' }
  }
  throw new Error(
    'No API key found. Set one of LLM_API_KEY, OPENAI_API_KEY, or GITHUB_TOKEN (for GitHub Models) in your environment or in .env.local.',
  )
}

function buildPrompt(grade: Grade, strand: PassageStrand, topic: string, avoidTitles: string[]): string {
  const [minWords, maxWords] = WORD_RANGE[grade]
  const example = BUILT_IN_PASSAGES[grade].find((set) => set.strand === strand)
  return [
    `Write ONE original ${strand} reading passage for a Virginia grade ${grade} student, about: ${topic}.`,
    '',
    'Passage rules:',
    `- ${minWords + 20}–${maxWords - 30} words, 3–6 short paragraphs, simple sentences suitable for grade ${grade} (Flesch-Kincaid grade ${MAX_READING_LEVEL[grade] - 1} or lower).`,
    '- Completely original. Do not copy or retell any published book, test item, or story.',
    '- Kind, school-appropriate content. No violence, scary content, brand names, real living people, or stereotypes. Use diverse first names.',
    strand === 'nonfiction' ? '- Facts must be accurate and widely accepted.' : '- Include a clear problem, events, and an ending.',
    '',
    'Question rules (aligned to the Virginia 2024 English Standards of Learning):',
    `- Exactly 3 multiple-choice questions: difficulty 1 (easy, literal), difficulty 2 (medium), difficulty 3 (harder, inference). Skills to choose from: ${SKILLS[strand]}.`,
    '- Each question has one clearly correct answer that can be proven from the passage, and exactly 3 believable but clearly wrong choices.',
    '- All 4 choices are different and about the same length. Never use "all of the above" or "none of the above".',
    '- "explanation" is one short sentence a child can understand, quoting or pointing to the passage.',
    avoidTitles.length > 0 ? `- Do not use any of these titles: ${avoidTitles.join('; ')}.` : '',
    '',
    `Respond with ONLY a JSON object in exactly this shape (strand must be "${strand}", genre must be "${strand === 'fiction' ? 'Fiction' : 'Nonfiction'}"):`,
    JSON.stringify(example, null, 2),
  ].join('\n')
}

/** Errors that retrying can't fix (bad key, wrong URL, proxy interference); stop the run. */
class FatalApiError extends Error {}

async function askModel(config: Config, prompt: string): Promise<string> {
  const url = `${config.baseUrl.replace(/\/$/, '')}/chat/completions`
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${config.apiKey}` },
    body: JSON.stringify({
      model: config.model,
      temperature: 0.9,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: 'You are an experienced elementary reading teacher and test writer. You output only valid JSON.' },
        { role: 'user', content: prompt },
      ],
    }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })
  const body = await response.text()
  const snippet = JSON.stringify(body.slice(0, 200))
  if (!response.ok) {
    const hint =
      response.status === 401 || response.status === 403
        ? ' Check that the API key is valid (a GitHub token needs the "Models: read" permission).'
        : ''
    const message = `API request to ${url} failed (${response.status} ${response.statusText}): ${snippet}.${hint}`
    if (response.status >= 400 && response.status < 500 && response.status !== 429) throw new FatalApiError(message)
    throw new Error(message)
  }
  let data: { choices?: { message?: { content?: string } }[] }
  try {
    data = JSON.parse(body)
  } catch {
    const proxy = process.env.HTTPS_PROXY || process.env.https_proxy || process.env.HTTP_PROXY || process.env.http_proxy
    throw new FatalApiError(
      `Expected JSON from ${url} but got ${response.status} (${response.headers.get('content-type') ?? 'no content type'}): ${snippet}. ` +
        (proxy
          ? 'An HTTP proxy is configured (HTTPS_PROXY/HTTP_PROXY), and it is probably answering instead of the API. Allow this host in the proxy, add it to NO_PROXY, or run from a network without the proxy.'
          : 'Check LLM_BASE_URL: it should be the base of an OpenAI-compatible API (the part before /chat/completions), and the service must still be available.'),
    )
  }
  const content = data.choices?.[0]?.message?.content
  if (!content) throw new Error(`API response had no message content: ${snippet}`)
  return content
}

async function generatePassage(config: Config, grade: Grade, strand: PassageStrand, topic: string, avoidTitles: string[]) {
  let prompt = buildPrompt(grade, strand, topic, avoidTitles)
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    let errors: string[]
    try {
      const result = validatePassageSet(extractJson(await askModel(config, prompt)), grade)
      if (result.ok && result.value.strand === strand) return result.value
      errors = result.ok ? [`strand must be "${strand}"`] : result.errors
    } catch (error) {
      if (error instanceof FatalApiError) throw error
      errors = [error instanceof Error ? error.message : String(error)]
    }
    console.log(`    attempt ${attempt} rejected: ${errors.join('; ')}`)
    prompt = `${buildPrompt(grade, strand, topic, avoidTitles)}\n\nYour previous answer was rejected for these reasons. Fix them:\n- ${errors.join('\n- ')}`
  }
  return null
}

function pickTopics(strand: PassageStrand, count: number): string[] {
  const shuffled = [...TOPICS[strand]].sort(() => Math.random() - 0.5)
  return Array.from({ length: count }, (_, i) => shuffled[i % shuffled.length])
}

async function readGenerated(path: URL, grade: Grade): Promise<PassageSet[]> {
  try {
    const raw: unknown = JSON.parse(await readFile(path, 'utf8'))
    if (!Array.isArray(raw)) return []
    return raw.flatMap((entry) => {
      const result = validatePassageSet(entry, grade)
      return result.ok ? [result.value] : []
    })
  } catch {
    return []
  }
}

async function writeAtomically(path: URL, data: unknown) {
  const temp = new URL(`${path.href}.tmp`)
  await writeFile(temp, `${JSON.stringify(data, null, 2)}\n`, 'utf8')
  await rename(temp, path)
}

async function main() {
  const { values } = parseArgs({
    options: {
      grade: { type: 'string' },
      count: { type: 'string', default: '4' },
      'dry-run': { type: 'boolean', default: false },
      help: { type: 'boolean', short: 'h', default: false },
    },
  })
  if (values.help) {
    console.log('Usage: npm run generate:reading -- [--grade 2|3] [--count N] [--dry-run]')
    return
  }
  const grades: Grade[] = values.grade === '2' ? [2] : values.grade === '3' ? [3] : values.grade === undefined ? [2, 3] : []
  const count = Number(values.count)
  if (grades.length === 0) throw new Error('--grade must be 2 or 3')
  if (!Number.isInteger(count) || count < 1 || count > 20) throw new Error('--count must be a whole number from 1 to 20')

  const config = resolveConfig()
  console.log(`Using model ${config.model} at ${new URL(config.baseUrl).host}`)

  for (const grade of grades) {
    const path = new URL(`../src/data/generated/reading-grade${grade}.json`, import.meta.url)
    const existing = await readGenerated(path, grade)
    const builtInTitles = BUILT_IN_PASSAGES[grade].map((set) => set.passage.title)
    const avoid = [...builtInTitles, ...existing.map((set) => set.passage.title)]
    const strands: PassageStrand[] = Array.from({ length: count }, (_, i) => (i % 2 === 0 ? 'fiction' : 'nonfiction'))
    const topics = { fiction: pickTopics('fiction', count), nonfiction: pickTopics('nonfiction', count) }

    console.log(`\nGrade ${grade}: generating ${count} passage(s)…`)
    const created: PassageSet[] = []
    let fatal: FatalApiError | null = null
    for (const [i, strand] of strands.entries()) {
      const topic = topics[strand][i]
      console.log(`  [${i + 1}/${count}] ${strand}: ${topic}`)
      let set: PassageSet | null = null
      try {
        set = await generatePassage(config, grade, strand, topic, avoid)
      } catch (error) {
        if (!(error instanceof FatalApiError)) throw error
        fatal = error
        console.log('    ✗ stopping: the API cannot be reached correctly (details below)')
        break
      }
      if (set) {
        created.push(set)
        avoid.push(set.passage.title)
        console.log(`    ✓ "${set.passage.title}"`)
      } else {
        console.log('    ✗ gave up after repeated validation failures')
      }
    }

    const { merged, skipped } = mergePassages(existing, created, builtInTitles, MAX_PASSAGES_PER_GRADE)
    if (skipped.length > 0) console.log(`  Skipped (duplicate title or ${MAX_PASSAGES_PER_GRADE}-passage limit): ${skipped.join(', ')}`)
    if (values['dry-run']) {
      console.log(JSON.stringify(created, null, 2))
      console.log('  Dry run: nothing saved.')
    } else {
      await writeAtomically(path, merged)
      console.log(`  Saved ${merged.length - existing.length} new passage(s); ${merged.length} total in ${path.pathname}`)
    }
    if (fatal) throw fatal
  }
  console.log('\nPlease read the new passages and questions before students use them.')
}

main().catch((error: unknown) => {
  console.error(`\nError: ${error instanceof Error ? error.message : String(error)}`)
  process.exitCode = 1
})
