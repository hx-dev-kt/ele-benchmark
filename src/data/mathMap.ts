import { pick, randInt, shuffle, type Rng } from '../lib/random'
import { ITEMS, NAMES, formatCents, formatNumber, formatTime, numberOptions, textOptions, type MathDraft, type MathGenerator } from './math'
import { joinChoices, type Difficulty, type Grade, type MapGoal } from './types'

/**
 * MAP Growth–style math items: equation choice, input/output tables, number lines,
 * "choose TWO" items, unit estimates, scaled graphs, and shape attributes.
 * Used only by MAP mode; the SOL benchmark keeps its own generators in math.ts.
 */
export type MapMathGenerator = MathGenerator & { goal: MapGoal }

type Choices = Pick<MathDraft, 'options' | 'answer' | 'answers'>

/** Multi-select choices: every answer must be picked. Throws on duplicates so tests catch bad items. */
export function multiOptions(rng: Rng, answers: string[], wrong: string[]): Choices {
  const all = [...answers, ...wrong]
  if (new Set(all).size !== all.length) throw new Error(`Duplicate choices: ${all.join(' | ')}`)
  const options = shuffle(rng, all)
  return { options, answers, answer: joinChoices(options.filter((option) => answers.includes(option))) }
}

function otherName(rng: Rng, name: string) {
  return pick(
    rng,
    NAMES.filter((n) => n !== name),
  )
}

/** Picks `count` distinct values that pass `ok`, retrying until it succeeds. */
function distinct<T>(count: number, make: () => T, ok: (value: T, chosen: T[]) => boolean): T[] {
  const chosen: T[] = []
  for (let attempt = 0; chosen.length < count; attempt++) {
    if (attempt > 500) throw new Error('Could not build distinct values')
    const value = make()
    if (!chosen.includes(value) && ok(value, chosen)) chosen.push(value)
  }
  return chosen
}

type Fact = { difficulty: Difficulty; prompt: string; answer: string; wrong: string[]; also?: string; explanation: string }

function fromFacts(rng: Rng, facts: Fact[], difficulty: Difficulty, skill: string): MathDraft {
  const atLevel = facts.filter((fact) => fact.difficulty === difficulty)
  const fact = pick(rng, atLevel.length > 0 ? atLevel : facts)
  const choices = fact.also ? multiOptions(rng, [fact.answer, fact.also], fact.wrong) : textOptions(rng, fact.answer, fact.wrong)
  return { skill, prompt: fact.prompt, ...choices, explanation: fact.explanation }
}

/* ---------------- Operations & Algebraic Thinking ---------------- */

const twoStep: MapMathGenerator = {
  key: 'map-two-step',
  goal: 'oa',
  strand: 'computation',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    const name = pick(rng, NAMES)
    const item = pick(rng, ITEMS)
    if (grade === 2) {
      if (difficulty === 1) {
        const a = randInt(rng, 25, 65)
        const b = randInt(rng, 15, 34)
        const answer = a + b
        return {
          skill: 'Word problems',
          prompt: `${name} has ${a} ${item}. A friend gives ${name} ${b} more. How many ${item} does ${name} have now?`,
          ...numberOptions(rng, answer, [Math.abs(a - b), answer + 10, answer - 10]),
          explanation: `Add to find the total: ${a} + ${b} = ${answer}.`,
        }
      }
      if (difficulty === 2) {
        const a = randInt(rng, 30, 60)
        const b = randInt(rng, 10, 30)
        const c = randInt(rng, 5, a)
        const answer = a + b - c
        return {
          skill: 'Two-step word problems',
          prompt: `${name} had ${a} ${item}. Then ${name} got ${b} more and gave ${c} away. How many ${item} does ${name} have now?`,
          ...numberOptions(rng, answer, [a + b, a - c, a + b + c]),
          explanation: `First add: ${a} + ${b} = ${a + b}. Then subtract: ${a + b} − ${c} = ${answer}.`,
        }
      }
      const other = otherName(rng, name)
      const a = randInt(rng, 25, 45)
      const diff = randInt(rng, 6, 19)
      const fewer = rng() < 0.5
      const second = fewer ? a - diff : a + diff
      const answer = a + second
      return {
        skill: 'Two-step word problems',
        prompt: `${name} has ${a} ${item}. ${other} has ${diff} ${fewer ? 'fewer' : 'more'} ${item} than ${name}. How many ${item} do they have in all?`,
        ...numberOptions(rng, answer, [second, fewer ? 2 * a + diff : 2 * a - diff, a + diff, 2 * a]),
        explanation: `${other} has ${a} ${fewer ? '−' : '+'} ${diff} = ${second}. Together: ${a} + ${second} = ${answer}.`,
      }
    }

    if (difficulty === 1) {
      const groups = randInt(rng, 4, 9)
      const each = randInt(rng, 4, 9)
      const answer = groups * each
      return {
        skill: 'Multiplication word problems',
        prompt: `${name} has ${groups} bags. Each bag has ${each} ${item}. How many ${item} does ${name} have in all?`,
        ...numberOptions(rng, answer, [groups + each, answer + each, answer - each]),
        explanation: `${groups} equal groups of ${each} is ${groups} × ${each} = ${answer}.`,
      }
    }
    if (difficulty === 2) {
      const groups = randInt(rng, 3, 8)
      const each = randInt(rng, 4, 9)
      const product = groups * each
      const extra = randInt(rng, 3, Math.min(15, product - 1))
      const adds = rng() < 0.5
      const answer = adds ? product + extra : product - extra
      return {
        skill: 'Two-step word problems',
        prompt: adds
          ? `${name} buys ${groups} packs of ${item}. Each pack has ${each}. ${name} also finds ${extra} more. How many ${item} does ${name} have now?`
          : `${name} buys ${groups} packs of ${item}. Each pack has ${each}. ${name} gives ${extra} to a friend. How many ${item} does ${name} have left?`,
        ...numberOptions(rng, answer, [product, adds ? product - extra : product + extra, groups + each + extra]),
        explanation: `${groups} × ${each} = ${product}. Then ${product} ${adds ? '+' : '−'} ${extra} = ${answer}.`,
      }
    }
    const friends = randInt(rng, 3, 8)
    const each = randInt(rng, 4, 9)
    const kept = randInt(rng, 3, 15)
    const total = friends * each + kept
    return {
      skill: 'Two-step word problems',
      prompt: `${name} had ${total} ${item}. ${name} kept ${kept} and shared the rest equally with ${friends} friends. How many ${item} did each friend get?`,
      ...numberOptions(rng, each, [total - kept, Math.floor(total / friends), each + 2, kept]),
      explanation: `${total} − ${kept} = ${total - kept} to share. ${total - kept} ÷ ${friends} = ${each} for each friend.`,
    }
  },
}

const equationChoice: MapMathGenerator = {
  key: 'map-equation',
  goal: 'oa',
  strand: 'algebra',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    const name = pick(rng, NAMES)
    const other = otherName(rng, name)
    const item = pick(rng, ITEMS)
    const prompt = (story: string) => `${story} Which equation can be used to solve the problem?`
    if (grade === 2) {
      if (difficulty === 1) {
        const a = randInt(rng, 25, 60)
        const b = randInt(rng, 10, a - 5)
        return {
          skill: 'Represent word problems',
          prompt: prompt(`${name} picked ${a} apples. ${other} picked ${b} apples. How many apples did they pick in all?`),
          ...textOptions(rng, `${a} + ${b} = ?`, [`${a} − ${b} = ?`, `${a} − ? = ${b}`, `${b} − ? = ${a}`]),
          explanation: `"In all" means put the two groups together, so add: ${a} + ${b} = ?`,
        }
      }
      if (difficulty === 2) {
        const a = randInt(rng, 30, 90)
        const left = randInt(rng, 10, a - 10)
        return {
          skill: 'Represent word problems',
          prompt: prompt(`${name} had ${a} ${item}. ${name} gave some away. Now ${name} has ${left}. How many ${item} did ${name} give away?`),
          ...textOptions(rng, `${a} − ? = ${left}`, [`${a} + ${left} = ?`, `? − ${a} = ${left}`, `? − ${left} = ${a}`]),
          explanation: `${name} started with ${a}, took some away (?), and ended with ${left}: ${a} − ? = ${left}.`,
        }
      }
      const diff = randInt(rng, 8, 30)
      if (rng() < 0.5) {
        // "Fewer" points the other way: the unknown amount is the bigger one, so add.
        const small = randInt(rng, 20, 65)
        return {
          skill: 'Represent word problems',
          prompt: prompt(`${name} has ${small} ${item}. That is ${diff} fewer than ${other} has. How many ${item} does ${other} have?`),
          ...textOptions(rng, `${small} + ${diff} = ?`, [`${small} − ${diff} = ?`, `${diff} − ? = ${small}`, `? + ${small} = ${diff}`]),
          explanation: `${name} has ${diff} fewer, so ${other} has ${diff} more than ${name}. Add: ${small} + ${diff} = ?`,
        }
      }
      const big = randInt(rng, 40, 95)
      return {
        skill: 'Represent word problems',
        prompt: prompt(`${name} has ${big} ${item}. That is ${diff} more than ${other} has. How many ${item} does ${other} have?`),
        ...textOptions(rng, `${big} − ${diff} = ?`, [`${big} + ${diff} = ?`, `? − ${big} = ${diff}`, `${diff} − ? = ${big}`]),
        explanation: `${other} has ${diff} fewer than ${name}, so subtract: ${big} − ${diff} = ?`,
      }
    }

    const groups = randInt(rng, 3, 9)
    const each = randInt(rng, 2, 9)
    const total = groups * each
    if (difficulty === 1) {
      return {
        skill: 'Represent word problems',
        prompt: prompt(`There are ${groups} boxes with ${each} crayons in each box. How many crayons are there in all?`),
        ...textOptions(rng, `${groups} × ${each} = ?`, [`${groups} + ${each} = ?`, `${groups} × ? = ${each}`, `${each} ÷ ${groups} = ?`]),
        explanation: `${groups} equal groups of ${each} means multiply: ${groups} × ${each} = ?`,
      }
    }
    if (difficulty === 2) {
      return {
        skill: 'Represent word problems',
        prompt: prompt(`${total} chairs are set up in ${groups} equal rows. How many chairs are in each row?`),
        ...textOptions(rng, `${total} ÷ ${groups} = ?`, [`${total} × ${groups} = ?`, `${total} − ${groups} = ?`, `${groups} ÷ ${total} = ?`]),
        explanation: `Split ${total} into ${groups} equal rows, so divide: ${total} ÷ ${groups} = ?`,
      }
    }
    return {
      skill: 'Represent word problems',
      prompt: prompt(`${name} puts ${total} ${item} into bags. Each bag holds ${each} ${item}. How many bags does ${name} fill?`),
      ...textOptions(rng, `? × ${each} = ${total}`, [`${total} × ${each} = ?`, `? ÷ ${each} = ${total}`, `${total} + ${each} = ?`]),
      explanation: `Some number of bags (?) times ${each} in each bag makes ${total}: ? × ${each} = ${total}.`,
    }
  },
}

const inOutTable: MapMathGenerator = {
  key: 'map-in-out',
  goal: 'oa',
  strand: 'algebra',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    const multiply = grade === 3
    const factor = multiply ? (difficulty === 1 ? pick(rng, [2, 5, 10]) : randInt(rng, 3, 9)) : difficulty === 1 ? pick(rng, [10, 5]) : randInt(rng, 3, 19)
    const subtract = !multiply && difficulty > 1 && rng() < 0.5
    const rule = (n: number) => (multiply ? n * factor : subtract ? n - factor : n + factor)
    const verb = multiply ? 'Multiply by' : subtract ? 'Subtract' : 'Add'
    const ruleText = `${verb} ${factor}`
    const start = multiply ? randInt(rng, 3, 5) : subtract ? randInt(rng, factor + 5, 60) : randInt(rng, 2, 40)
    // Harder multiplication tables skip around instead of counting up by 2.
    const inputs = multiply && difficulty > 1 ? shuffle(rng, [2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 4).sort((a, b) => a - b) : [start]
    while (inputs.length < 4) inputs.push(inputs[inputs.length - 1] + (multiply ? 2 : randInt(rng, 1, 4)))
    const rows = inputs.map((n) => [String(n), String(rule(n))] as [string, string])

    if (difficulty === 3) {
      const gap = rule(inputs[0]) - inputs[0]
      const wrong = multiply
        ? [`Add ${gap}`, `Multiply by ${factor + 1}`, `Add ${factor}`, `Multiply by ${factor - 1}`]
        : [`${subtract ? 'Add' : 'Subtract'} ${factor}`, `${verb} ${factor + 1}`, `${verb} ${factor - 1}`, `Multiply by 2`]
      return {
        skill: 'Input/output rules',
        visual: { kind: 'table', headers: ['In', 'Out'], rows },
        prompt: 'What is the rule for this table?',
        ...textOptions(rng, ruleText, wrong),
        explanation: `Every Out number is the In number ${multiply ? 'times' : subtract ? 'minus' : 'plus'} ${factor}. Check each row: ${rows.map(([a, b]) => `${a} → ${b}`).join(', ')}.`,
      }
    }
    const missingRow = difficulty === 1 ? 3 : randInt(rng, 1, 3)
    const missingInput = difficulty === 2 && rng() < 0.5
    const answer = missingInput ? inputs[missingRow] : rule(inputs[missingRow])
    const shown = rows.map((row, i) => (i === missingRow ? ((missingInput ? ['?', row[1]] : [row[0], '?']) as [string, string]) : row))
    const [op, undo] = multiply ? ['×', '÷'] : subtract ? ['−', '+'] : ['+', '−']
    return {
      skill: 'Input/output rules',
      visual: { kind: 'table', headers: ['In', 'Out'], rows: shown },
      prompt: `The rule is "${ruleText}." What number goes where the ? is?`,
      ...numberOptions(rng, answer, missingInput ? [rule(answer), answer + factor, answer - 1] : [inputs[missingRow], answer + factor, answer - factor]),
      explanation: missingInput ? `Work backward: ${rule(answer)} ${undo} ${factor} = ${answer}.` : `${inputs[missingRow]} ${op} ${factor} = ${answer}.`,
    }
  },
}

const PRODUCT_PAIRS: Record<number, [number, number][]> = {
  12: [[3, 4], [2, 6]],
  16: [[2, 8], [4, 4]],
  18: [[2, 9], [3, 6]],
  20: [[4, 5], [2, 10]],
  24: [[3, 8], [4, 6]],
  30: [[5, 6], [3, 10]],
  36: [[4, 9], [6, 6]],
  40: [[5, 8], [4, 10]],
}

const equalExpressions: MapMathGenerator = {
  key: 'map-equal-to',
  goal: 'oa',
  strand: 'computation',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    if (grade === 2) {
      const target = randInt(rng, 35, 99)
      const sum = (total: number) => {
        const a = randInt(rng, 10, total - 10)
        return `${a} + ${total - a}`
      }
      const difference = (total: number) => {
        const b = randInt(rng, 5, 30)
        return `${total + b} − ${b}`
      }
      if (difficulty === 1) {
        return {
          skill: 'Equal expressions',
          prompt: `Which is equal to ${target}?`,
          ...textOptions(rng, sum(target), [sum(target + 1), sum(target - 1), sum(target + 10), sum(target - 10)]),
          explanation: `Add each pair to check. Only one adds up to exactly ${target}.`,
        }
      }
      const answers = distinct(2, () => (difficulty === 2 ? sum(target) : rng() < 0.5 ? sum(target) : difference(target)), () => true)
      const wrong = distinct(3, () => (rng() < 0.5 ? sum : difference)(target + pick(rng, [1, -1, 10, -10])), (value) => !answers.includes(value))
      return {
        skill: 'Equal expressions',
        prompt: `Which TWO are equal to ${target}?`,
        ...multiOptions(rng, answers, wrong),
        explanation: `${answers.join(' and ')} both equal ${target}. The others are off by 1 or 10.`,
      }
    }

    const target = pick(rng, Object.keys(PRODUCT_PAIRS).map(Number))
    const [[a1, b1], [a2, b2]] = PRODUCT_PAIRS[target]
    if (difficulty === 1) {
      return {
        skill: 'Equal expressions',
        prompt: `Which is equal to ${target}?`,
        ...textOptions(rng, `${a1} × ${b1}`, [`${a1 + 1} × ${b1}`, `${a1} + ${b1}`, `${a1} × ${b1 - 1}`]),
        explanation: `${a1} × ${b1} = ${target}.`,
      }
    }
    const k = randInt(rng, 2, 5)
    const answers = difficulty === 2 ? [`${a1} × ${b1}`, `${a2} × ${b2}`] : [`${a1} × ${b1}`, `${target * k} ÷ ${k}`]
    const pool = [`${a1 + 1} × ${b1}`, `${a2} × ${b2 - 1}`, `${a1} + ${b1}`, `${target * k} − ${k}`, `${target + k} ÷ ${k}`]
    const wrong = pool.filter((w) => !answers.includes(w)).slice(0, 3)
    return {
      skill: 'Equal expressions',
      prompt: `Which TWO are equal to ${target}?`,
      ...multiOptions(rng, answers, wrong),
      explanation: `${answers.join(' and ')} both equal ${target}.`,
    }
  },
}

const properties: MapMathGenerator = {
  key: 'map-properties',
  goal: 'oa',
  strand: 'algebra',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    if (grade === 2) {
      const [a, b] = distinct(2, () => randInt(rng, 3, 9), () => true)
      const sum = a + b
      const big = Math.max(a, b)
      const small = Math.min(a, b)
      if (difficulty === 1) {
        return {
          skill: 'Properties of addition',
          prompt: `Which is the same as ${a} + ${b}?`,
          ...textOptions(rng, `${b} + ${a}`, [`${big} − ${small}`, `${a} + ${a}`, `${b} + ${b}`]),
          explanation: `You can add in any order: ${a} + ${b} = ${b} + ${a} = ${sum}.`,
        }
      }
      if (difficulty === 2) {
        return {
          skill: 'Fact families',
          prompt: `Which number sentence is in the same fact family as ${a} + ${b} = ${sum}?`,
          ...textOptions(rng, `${sum} − ${b} = ${a}`, [`${big} − ${small} = ${big - small}`, `${sum} + ${b} = ${sum + b}`, `${a} + ${sum} = ${a + sum}`]),
          explanation: `A fact family uses the same three numbers: ${a}, ${b}, and ${sum}.`,
        }
      }
      return {
        skill: 'Fact families',
        prompt: `Which TWO number sentences are in the same fact family as ${a} + ${b} = ${sum}?`,
        ...multiOptions(rng, [`${sum} − ${b} = ${a}`, `${sum} − ${a} = ${b}`], [`${sum} + ${a} = ${sum + a}`, `${big} − ${small} = ${big - small}`, `${b} + ${b} = ${2 * b}`]),
        explanation: `${sum} − ${b} = ${a} and ${sum} − ${a} = ${b} use only ${a}, ${b}, and ${sum}.`,
      }
    }

    if (difficulty === 1) {
      const [a, b] = distinct(2, () => randInt(rng, 3, 9), () => true)
      return {
        skill: 'Properties of multiplication',
        prompt: `Which is the same as ${a} × ${b}?`,
        ...textOptions(rng, `${b} × ${a}`, [`${a} + ${b}`, `${a} × ${a}`, `${b} × ${b}`]),
        explanation: `You can multiply in any order: ${a} × ${b} = ${b} × ${a} = ${a * b}.`,
      }
    }
    if (difficulty === 2) {
      const a = randInt(rng, 3, 9)
      const b = randInt(rng, 6, 9)
      const rest = b - 5
      return {
        skill: 'Properties of multiplication',
        prompt: `Which is the same as ${a} × ${b}?`,
        ...textOptions(rng, `${a} × 5 + ${a} × ${rest}`, [`${a} × 5 + ${rest}`, `${a} + 5 × ${rest}`, `${a} × 5 × ${rest}`]),
        explanation: `Break ${b} into 5 + ${rest}: ${a} × ${b} = ${a} × 5 + ${a} × ${rest} = ${5 * a} + ${a * rest} = ${a * b}.`,
      }
    }
    let [a, b, c] = [randInt(rng, 2, 5), randInt(rng, 2, 5), randInt(rng, 2, 5)]
    if (a === 2 && b === 2) b = 3
    return {
      skill: 'Properties of multiplication',
      prompt: `Which is the same as (${a} × ${b}) × ${c}?`,
      ...textOptions(rng, `${a} × (${b} × ${c})`, [`${a} + (${b} × ${c})`, `(${a} + ${b}) × ${c}`, `${a} × ${b} + ${c}`]),
      explanation: `You can group factors in any way: (${a} × ${b}) × ${c} = ${a} × (${b} × ${c}) = ${a * b * c}.`,
    }
  },
}

/* ---------------- Number & Operations ---------------- */

const numberLine: MapMathGenerator = {
  key: 'map-number-line',
  goal: 'number-ops',
  strand: 'number-sense',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    const prompt = 'What number is shown by point P on the number line?'
    if (grade === 2) {
      const step = difficulty === 1 ? 1 : difficulty === 2 ? pick(rng, [2, 5]) : pick(rng, [5, 10])
      const start = difficulty === 3 ? randInt(rng, 1, 8) * 100 : randInt(rng, 0, 9) * 10
      const point = pick(rng, [1, 2, 3, 4, 6, 7, 8, 9])
      const value = start + point * step
      return {
        skill: 'Number lines',
        visual: { kind: 'numberLine', start, end: start + 10 * step, intervals: 10, labeled: difficulty === 1 ? [0, 5, 10] : [0, 10], point },
        prompt,
        ...numberOptions(rng, value, [value + step, value - step, start + point, value + 1]),
        explanation: `The line counts by ${step}s from ${formatNumber(start)}. Point P is ${point} jump${point === 1 ? '' : 's'} of ${step}: ${formatNumber(start)} + ${point * step} = ${formatNumber(value)}.`,
      }
    }

    const den = difficulty === 1 ? pick(rng, [2, 3, 4]) : pick(rng, difficulty === 2 ? [3, 4, 6, 8] : [2, 3, 4, 6])
    const wholes = difficulty === 3 ? 2 : 1
    const k = difficulty === 1 ? 1 : difficulty === 2 ? randInt(rng, 2, den - 1) : randInt(rng, den + 1, 2 * den - 1)
    const answer = `${k}/${den}`
    const wrong =
      difficulty === 3
        ? [`${k}/${2 * den}`, `${k - den}/${den}`, `${k + 1}/${den}`, `${k - 1}/${den}`]
        : [`${k}/${den + 1}`, `${k + 1}/${den}`, `${den}/${k}`, `${k}/${den + 2}`]
    return {
      skill: 'Fractions on a number line',
      visual: { kind: 'numberLine', start: 0, end: wholes, intervals: den * wholes, labeled: Array.from({ length: wholes + 1 }, (_, i) => i * den), point: k, fractions: true },
      prompt,
      ...textOptions(rng, answer, wrong),
      explanation: `Each whole is split into ${den} equal parts, so each jump is 1/${den}. Point P is ${k} jump${k === 1 ? '' : 's'} from 0, so it is ${answer}.`,
    }
  },
}

const PLACE_WORDS = ['one', 'ten', 'hundred', 'thousand']

/** "1 hundred", "3 hundreds" */
const placeCount = (count: number, place: number) => `${count} ${PLACE_WORDS[place]}${count === 1 ? '' : 's'}`

const numberForms: MapMathGenerator = {
  key: 'map-number-forms',
  goal: 'number-ops',
  strand: 'number-sense',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    const places = grade === 2 ? 3 : 4
    const digits = shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, places)
    const terms = digits.map((d, i) => d * 10 ** (places - 1 - i))
    const value = terms.reduce((a, b) => a + b, 0)
    const named = digits.map((d, i) => placeCount(d, places - 1 - i))

    if (difficulty === 1) {
      const reversed = Number([...digits].reverse().join(''))
      const swapped = Number([...digits.slice(0, -2), digits[places - 1], digits[places - 2]].join(''))
      return {
        skill: 'Place value',
        prompt: `What number has ${named.slice(0, -1).join(', ')}, and ${named[places - 1]}?`,
        ...numberOptions(rng, value, [reversed, swapped, value + 10 ** (places - 1)]),
        explanation: `Write each digit in its place: ${formatNumber(value)}.`,
      }
    }
    if (difficulty === 2) {
      const show = (parts: number[]) => parts.map(formatNumber).join(' + ')
      const n = places
      const swapLast = [...terms.slice(0, -2), terms[n - 1] * 10, terms[n - 2] / 10]
      const shrinkFirst = [terms[0] / 10, ...terms.slice(1)]
      const shrinkSecond = [terms[0], terms[1] / 10, ...terms.slice(2)]
      return {
        skill: 'Expanded form',
        prompt: `Which shows ${formatNumber(value)} in expanded form?`,
        ...textOptions(rng, show(terms), [show(swapLast), show(shrinkFirst), show(shrinkSecond)]),
        explanation: `Expanded form shows the value of each digit: ${show(terms)} = ${formatNumber(value)}.`,
      }
    }
    // Regrouped place value, e.g. "2 hundreds, 15 tens, 3 ones".
    const top = 10 ** (places - 1)
    const lead = randInt(rng, 1, 7)
    const middle = randInt(rng, 11, 19)
    const ones = randInt(rng, 1, 9)
    const answer = lead * top + middle * (top / 10) + ones
    return {
      skill: 'Place value',
      prompt: `What number is ${placeCount(lead, places - 1)}, ${placeCount(middle, places - 2)}, and ${placeCount(ones, 0)}?`,
      ...numberOptions(rng, answer, [Number(`${lead}${middle}${ones}`), lead * top + (middle - 10) * (top / 10) + ones, answer + top]),
      explanation: `${placeCount(middle, places - 2)} is ${formatNumber(middle * (top / 10))}. ${formatNumber(lead * top)} + ${formatNumber(middle * (top / 10))} + ${ones} = ${formatNumber(answer)}.`,
    }
  },
}

const numberChoice: MapMathGenerator = {
  key: 'map-number-choice',
  goal: 'number-ops',
  strand: 'number-sense',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    if (grade === 2) {
      if (difficulty === 1) {
        const step = pick(rng, [5, 10, 100])
        const start = randInt(rng, 1, step === 100 ? 4 : 15) * step
        const terms = [0, 1, 2, 3, 4].map((i) => start + i * step)
        const missing = randInt(rng, 2, 3)
        const answer = terms[missing]
        return {
          skill: 'Skip counting',
          prompt: `Count by ${step}s: ${terms.map((t, i) => (i === missing ? '___' : formatNumber(t))).join(', ')}. What number is missing?`,
          ...numberOptions(rng, answer, [answer + 1, answer + step, answer - 1]),
          explanation: `Each number is ${step} more than the one before: ${formatNumber(terms[missing - 1])} + ${step} = ${formatNumber(answer)}.`,
        }
      }
      if (difficulty === 2) {
        const digit = randInt(rng, 1, 9)
        const others = () => pick(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((d) => d !== digit))
        const withTens = distinct(2, () => others() * 100 + digit * 10 + others(), () => true)
        const without = distinct(
          3,
          () => (rng() < 0.5 ? digit * 100 + others() * 10 + others() : others() * 100 + others() * 10 + digit),
          (n) => !withTens.includes(n),
        )
        return {
          skill: 'Place value',
          prompt: `Which TWO numbers have a ${digit} in the tens place?`,
          ...multiOptions(rng, withTens.map(String), without.map(String)),
          explanation: `The tens place is the middle digit. ${withTens.join(' and ')} have ${digit} tens.`,
        }
      }
      const low = randInt(rng, 2, 8) * 100 + randInt(rng, 0, 4) * 10
      const high = low + 50
      const inside = distinct(2, () => randInt(rng, low + 1, high - 1), () => true)
      // One end number is always a choice: it is not greater than or less than itself.
      const edge = pick(rng, [low, high])
      const near = distinct(2, () => (rng() < 0.5 ? randInt(rng, low - 12, low - 1) : randInt(rng, high + 1, high + 12)), () => true)
      return {
        skill: 'Compare numbers',
        prompt: `Which TWO numbers are greater than ${low} and less than ${high}?`,
        ...multiOptions(rng, inside.map(String), [edge, ...near].map(String)),
        explanation: `${inside.join(' and ')} are between ${low} and ${high}. ${edge} is not ${edge === low ? 'greater' : 'less'} than ${edge}. They are equal. The others are less than ${low} or greater than ${high}.`,
      }
    }

    if (difficulty === 1) {
      const n = randInt(rng, 2, 8)
      return {
        skill: 'Fractions equal to 1',
        prompt: 'Which fraction is equal to 1 whole?',
        ...textOptions(rng, `${n}/${n}`, [`1/${n}`, `${n}/1`, `${n - 1}/${n}`, `${n}/${n + 1}`]),
        explanation: `When the top and bottom numbers are the same, all the parts are taken, so ${n}/${n} = 1.`,
      }
    }
    if (difficulty === 2) {
      const den = pick(rng, [2, 3, 4])
      const k = randInt(rng, 1, den - 1)
      return {
        skill: 'Equivalent fractions',
        visual: { kind: 'fraction', parts: den * 2, shaded: k * 2 },
        prompt: `The bar shows ${k * 2}/${den * 2} shaded. Which fraction is equal to ${k * 2}/${den * 2}?`,
        ...textOptions(rng, `${k}/${den}`, [`${2 * k}/${den}`, `${k}/${2 * den}`, `${k}/${den + 1}`, `${k + 1}/${den + 1}`]),
        explanation: `Put every 2 small parts together: ${den * 2} parts become ${den}, and ${k * 2} shaded become ${k}. So ${k * 2}/${den * 2} = ${k}/${den}.`,
      }
    }
    const fractions = [3, 4, 6, 8].flatMap((den) => Array.from({ length: den - 1 }, (_, i) => ({ num: i + 1, den })))
    const show = (f: { num: number; den: number }) => `${f.num}/${f.den}`
    const greater = distinct(2, () => show(pick(rng, fractions.filter((f) => 2 * f.num > f.den))), () => true)
    const notGreater = distinct(3, () => show(pick(rng, fractions.filter((f) => 2 * f.num <= f.den))), () => true)
    return {
      skill: 'Compare fractions',
      prompt: 'Which TWO fractions are greater than 1/2?',
      ...multiOptions(rng, greater, notGreater),
      explanation: `A fraction is greater than 1/2 when its top number is more than half its bottom number. ${greater.join(' and ')} are greater than 1/2.`,
    }
  },
}

/* ---------------- Measurement & Data ---------------- */

const UNIT_FACTS: Record<Grade, Fact[]> = {
  2: [
    { difficulty: 1, prompt: 'Which is the best estimate for the length of a crayon?', answer: '4 inches', wrong: ['4 feet', '4 yards', '40 inches'], explanation: 'A crayon is short, about as long as your finger, so inches make sense.' },
    { difficulty: 1, prompt: 'Which tool should you use to measure how long a book is?', answer: 'A ruler', wrong: ['A clock', 'A scale', 'A cup'], explanation: 'A ruler measures length.' },
    { difficulty: 1, prompt: 'Which is the best estimate for the height of a classroom door?', answer: '7 feet', wrong: ['7 inches', '70 feet', '1 foot'], explanation: 'A door is a bit taller than a grown-up, about 7 feet.' },
    { difficulty: 2, prompt: 'Which is the best estimate for the length of a school bus?', answer: '40 feet', wrong: ['40 inches', '4 feet', '400 feet'], explanation: 'A school bus is very long, about 40 feet.' },
    { difficulty: 2, prompt: 'Kim measured a table in feet and then in inches. Which is true?', answer: 'There are more inches than feet.', wrong: ['There are more feet than inches.', 'The numbers are the same.', 'You cannot measure a table in inches.'], explanation: 'An inch is smaller than a foot, so it takes more inches to measure the same table.' },
    { difficulty: 2, prompt: 'A paper clip is about 3 centimeters long. Which object is about 30 centimeters long?', answer: 'A ruler', wrong: ['An ant', 'A car', 'A house'], explanation: 'A ruler is about as long as 10 paper clips, or 30 centimeters.' },
    { difficulty: 3, prompt: 'Which TWO objects are best measured in feet?', answer: 'The length of a car', also: 'The height of a door', wrong: ['The length of a bee', 'The width of a coin', 'The length of an eraser'], explanation: 'Cars and doors are big, so feet work well. Small things are measured in inches.' },
    { difficulty: 3, prompt: 'A yardstick is 3 feet long. Ana lays 2 yardsticks end to end. How long is that?', answer: '6 feet', wrong: ['5 feet', '3 feet', '2 feet'], explanation: '3 feet + 3 feet = 6 feet.' },
    { difficulty: 3, prompt: 'Ben measured a rope with a 1-foot ruler and got 6. Then he measured it with a 1-yard stick. Which is true?', answer: 'He will get a number less than 6.', wrong: ['He will get a number greater than 6.', 'He will get 6 again.', 'He will get 0.'], explanation: 'A yard is longer than a foot, so fewer yards fit along the rope.' },
  ],
  3: [
    { difficulty: 1, prompt: 'Which is the best estimate for the mass of a paper clip?', answer: '1 gram', wrong: ['1 kilogram', '100 grams', '10 kilograms'], explanation: 'A paper clip is very light, about 1 gram.' },
    { difficulty: 1, prompt: 'Which tool measures mass?', answer: 'A balance scale', wrong: ['A ruler', 'A thermometer', 'A clock'], explanation: 'A balance scale compares and measures mass.' },
    { difficulty: 1, prompt: 'Which is the best estimate for the amount of water in a full bathtub?', answer: '150 liters', wrong: ['1 liter', '5 liters', '1 gram'], explanation: 'A bathtub holds a lot of water, about 150 liters.' },
    { difficulty: 2, prompt: 'Which is the best estimate for the mass of a bicycle?', answer: '12 kilograms', wrong: ['12 grams', '1 gram', '1,200 kilograms'], explanation: 'A bike is heavy enough to use kilograms, about 12 kilograms.' },
    { difficulty: 2, prompt: 'Which unit is best for measuring the mass of a watermelon?', answer: 'Kilograms', wrong: ['Grams', 'Liters', 'Meters'], explanation: 'A watermelon is heavy, so kilograms are best.' },
    { difficulty: 2, prompt: 'A jug holds 4 liters of juice. Ms. Park pours out 1 liter, then 2 more liters. How many liters are left?', answer: '1 liter', wrong: ['3 liters', '7 liters', '2 liters'], explanation: '4 − 1 − 2 = 1 liter.' },
    { difficulty: 3, prompt: 'A bag of apples has a mass of 3 kilograms. A bag of oranges has a mass of 2 kilograms. What is the mass of 2 bags of apples and 1 bag of oranges?', answer: '8 kilograms', wrong: ['7 kilograms', '5 kilograms', '10 kilograms'], explanation: '3 + 3 + 2 = 8 kilograms.' },
    { difficulty: 3, prompt: 'Four buckets hold the same amount of water. Together they hold 24 liters. How much does each bucket hold?', answer: '6 liters', wrong: ['20 liters', '28 liters', '96 liters'], explanation: '24 ÷ 4 = 6 liters in each bucket.' },
    { difficulty: 3, prompt: 'Which TWO are best measured in liters?', answer: 'Water in a fish tank', also: 'Juice in a large pitcher', wrong: ['The mass of a dog', 'The length of a desk', 'The mass of a pencil'], explanation: 'Liters measure how much liquid something holds.' },
  ],
}

const units: MapMathGenerator = {
  key: 'map-units',
  goal: 'measurement-data',
  strand: 'measurement',
  grades: [2, 3],
  make: (rng, difficulty, grade) => fromFacts(rng, UNIT_FACTS[grade], difficulty, 'Measurement units'),
}

function addMinutes(hour: number, minute: number, delta: number): string {
  const total = (((hour % 12) * 60 + minute + delta) % 720 + 720) % 720
  const h = Math.floor(total / 60)
  return formatTime(h === 0 ? 12 : h, total % 60)
}

const elapsedTime: MapMathGenerator = {
  key: 'map-elapsed',
  goal: 'measurement-data',
  strand: 'measurement',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    const hour = randInt(rng, 1, 11)
    const event = pick(rng, ['Recess', 'Art class', 'The soccer game', 'The library visit', 'Music class'])
    if (grade === 2) {
      if (difficulty === 1) {
        return {
          skill: 'Telling time',
          prompt: `Which time means half past ${hour}?`,
          ...textOptions(rng, formatTime(hour, 30), [formatTime(hour, 0), addMinutes(hour, 30, -60), formatTime(hour, 15)]),
          explanation: `Half past ${hour} is 30 minutes after ${hour}:00, which is ${formatTime(hour, 30)}.`,
        }
      }
      if (difficulty === 2) {
        const past = rng() < 0.5
        const answer = past ? formatTime(hour, 15) : addMinutes(hour, 0, -15)
        return {
          skill: 'Telling time',
          prompt: `Which time means quarter ${past ? 'past' : 'to'} ${hour}?`,
          ...textOptions(rng, answer, [formatTime(hour, 45), past ? addMinutes(hour, 0, -15) : formatTime(hour, 15), addMinutes(hour, 15, -60)]),
          explanation: past ? `Quarter past ${hour} is 15 minutes after ${hour}:00.` : `Quarter to ${hour} is 15 minutes before ${hour}:00, which is ${answer}.`,
        }
      }
      const minute = pick(rng, [15, 30, 45])
      const duration = pick(rng, [15, 30, 45].filter((d) => minute + d >= 60))
      const answer = addMinutes(hour, minute, duration)
      return {
        skill: 'Elapsed time',
        prompt: `${event} starts at ${formatTime(hour, minute)}. It lasts ${duration} minutes. What time does it end?`,
        ...textOptions(rng, answer, [addMinutes(hour, minute, duration - 60), addMinutes(hour, minute, duration + 15), addMinutes(hour, minute, duration + 60)]),
        explanation: `Count on ${duration} minutes from ${formatTime(hour, minute)}. You pass ${addMinutes(hour + 1, 0, 0)}, so it ends at ${answer}.`,
      }
    }

    if (difficulty === 1) {
      const minute = randInt(rng, 0, 6) * 5
      const duration = randInt(rng, 3, 9) * 5
      const answer = addMinutes(hour, minute, duration)
      return {
        skill: 'Elapsed time',
        prompt: `${event} starts at ${formatTime(hour, minute)}. It lasts ${duration} minutes. What time does it end?`,
        ...textOptions(rng, answer, [addMinutes(hour, minute, duration + 10), addMinutes(hour, minute, duration - 5), addMinutes(hour, minute, duration + 60)]),
        explanation: `${formatTime(hour, minute)} + ${duration} minutes = ${answer}.`,
      }
    }
    if (difficulty === 2) {
      const minute = randInt(rng, 7, 11) * 5
      // Always cross the hour: at least 5 minutes past the next hour.
      const duration = randInt(rng, Math.max(4, (65 - minute) / 5), 9) * 5
      const answer = addMinutes(hour, minute, duration)
      return {
        skill: 'Elapsed time',
        prompt: `${event} starts at ${formatTime(hour, minute)}. It lasts ${duration} minutes. What time does it end?`,
        ...textOptions(rng, answer, [addMinutes(hour, minute, duration - 60), addMinutes(hour, minute, duration + 10), addMinutes(hour, minute, duration - 10)]),
        explanation: `From ${formatTime(hour, minute)}, it takes ${60 - minute} minutes to reach the next hour. ${duration - (60 - minute)} more minutes makes ${answer}.`,
      }
    }
    const endMinute = randInt(rng, 0, 5) * 5
    // Up to 90 minutes, so some items cross back over more than one hour mark.
    const duration = randInt(rng, 5, 18) * 5
    const answer = addMinutes(hour, endMinute, -duration)
    return {
      skill: 'Elapsed time',
      prompt: `${event} ended at ${formatTime(hour, endMinute)}. It lasted ${duration} minutes. What time did it start?`,
      ...textOptions(rng, answer, [addMinutes(hour, endMinute, duration), addMinutes(hour, endMinute, -duration + 10), addMinutes(hour, endMinute, -duration - 10)]),
      explanation: `Count back ${duration} minutes from ${formatTime(hour, endMinute)} to get ${answer}.`,
    }
  },
}

const makingChange: MapMathGenerator = {
  key: 'map-change',
  goal: 'measurement-data',
  strand: 'measurement',
  grades: [2],
  make(rng, difficulty) {
    const name = pick(rng, NAMES)
    const cents = (n: number) => formatCents(n)
    if (difficulty === 1) {
      const price = randInt(rng, 11, 89)
      const answer = 100 - price
      return {
        skill: 'Money',
        prompt: `${name} pays $1.00 for a pencil that costs ${cents(price)}. How much change should ${name} get?`,
        ...numberOptions(rng, answer, [price, answer + 10, answer - 10], cents),
        explanation: `$1.00 is 100¢. 100¢ − ${price}¢ = ${answer}¢.`,
      }
    }
    if (difficulty === 2) {
      const [a, b] = distinct(2, () => randInt(rng, 11, 45), () => true)
      const answer = 100 - a - b
      return {
        skill: 'Money',
        prompt: `${name} buys an eraser for ${cents(a)} and a sticker for ${cents(b)}. ${name} pays with $1.00. How much change should ${name} get?`,
        ...numberOptions(rng, answer, [a + b, 100 - a, 100 - b, answer + 10], cents),
        explanation: `${a}¢ + ${b}¢ = ${a + b}¢. 100¢ − ${a + b}¢ = ${answer}¢.`,
      }
    }
    const coins = [
      { count: randInt(rng, 1, 2), one: 'quarter', many: 'quarters', value: 25 },
      { count: randInt(rng, 1, 3), one: 'dime', many: 'dimes', value: 10 },
      { count: randInt(rng, 0, 2), one: 'nickel', many: 'nickels', value: 5 },
      { count: randInt(rng, 0, 4), one: 'penny', many: 'pennies', value: 1 },
    ].filter((coin) => coin.count > 0)
    const words = coins.map((coin) => `${coin.count} ${coin.count === 1 ? coin.one : coin.many}`)
    const list = words.length === 2 ? words.join(' and ') : `${words.slice(0, -1).join(', ')}, and ${words[words.length - 1]}`
    const have = coins.reduce((sum, coin) => sum + coin.count * coin.value, 0)
    const answer = 100 - have
    return {
      skill: 'Money',
      prompt: `${name} has ${list}. A toy costs $1.00. How much more money does ${name} need?`,
      ...numberOptions(rng, answer, [have, answer + 10, answer - 5, answer + 1], cents),
      explanation: `${name} has ${have}¢. 100¢ − ${have}¢ = ${answer}¢ more.`,
    }
  },
}

const GRAPH_TOPICS = [
  { title: 'Favorite Season', labels: ['Fall', 'Winter', 'Spring', 'Summer'] },
  { title: 'Favorite Snack', labels: ['Apples', 'Popcorn', 'Pretzels', 'Yogurt'] },
  { title: 'Favorite Zoo Animal', labels: ['Lion', 'Giraffe', 'Panda', 'Zebra'] },
  { title: 'Class Trip Vote', labels: ['Zoo', 'Museum', 'Farm', 'Park'] },
]

const scaledGraph: MapMathGenerator = {
  key: 'map-graph',
  goal: 'measurement-data',
  strand: 'data',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    const topic = pick(rng, GRAPH_TOPICS)
    const step = grade === 2 ? (difficulty === 1 ? 1 : 2) : difficulty === 1 ? 2 : 5
    const values = shuffle(rng, Array.from({ length: 10 }, (_, i) => (i + 1) * step)).slice(0, 4)
    let [x, y, z] = shuffle(rng, [0, 1, 2, 3])
    const visual = { kind: 'barGraph' as const, title: topic.title, labels: topic.labels, values, step }
    const intro = `Students voted in a "${topic.title}" poll. The bar graph shows the votes.`
    const [X, Y] = [topic.labels[x], topic.labels[y]]
    if (difficulty === 1) {
      const answer = values[x] + values[y]
      return {
        skill: 'Bar graphs',
        visual,
        prompt: `${intro} How many votes did ${X} and ${Y} get in all?`,
        ...numberOptions(rng, answer, [values[x], values[y], Math.abs(values[x] - values[y])]),
        explanation: `${X} got ${values[x]} and ${Y} got ${values[y]}. ${values[x]} + ${values[y]} = ${answer}.`,
      }
    }
    if (difficulty === 2) {
      if (values[x] < values[y]) [x, y] = [y, x]
      const answer = values[x] - values[y]
      return {
        skill: 'Bar graphs',
        visual,
        prompt: `${intro} How many more votes did ${topic.labels[x]} get than ${topic.labels[y]}?`,
        ...numberOptions(rng, answer, [values[x] + values[y], values[x], values[y]]),
        explanation: `${topic.labels[x]} got ${values[x]} and ${topic.labels[y]} got ${values[y]}. ${values[x]} − ${values[y]} = ${answer}.`,
      }
    }
    if (values[x] + values[y] <= values[z]) [x, z] = [z, x]
    const together = values[x] + values[y]
    const answer = together - values[z]
    return {
      skill: 'Bar graphs',
      visual,
      prompt: `${intro} How many more votes did ${topic.labels[x]} and ${topic.labels[y]} get together than ${topic.labels[z]}?`,
      ...numberOptions(rng, answer, [together + values[z], together, values[z]]),
      explanation: `${values[x]} + ${values[y]} = ${together}. Then ${together} − ${values[z]} = ${answer}.`,
    }
  },
}

const lengthArea: MapMathGenerator = {
  key: 'map-length-area',
  goal: 'measurement-data',
  strand: 'measurement',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    const name = pick(rng, NAMES)
    if (grade === 2) {
      if (difficulty === 1) {
        const long = randInt(rng, 12, 30)
        const short = randInt(rng, 4, long - 3)
        const answer = long - short
        return {
          skill: 'Length word problems',
          prompt: `A pencil is ${long} centimeters long. A crayon is ${short} centimeters long. How much longer is the pencil than the crayon?`,
          ...numberOptions(rng, answer, [long + short, long, short], (n) => `${n} centimeters`),
          explanation: `${long} − ${short} = ${answer} centimeters.`,
        }
      }
      if (difficulty === 2) {
        const parts = [randInt(rng, 11, 29), randInt(rng, 11, 29), randInt(rng, 11, 29)]
        const answer = parts[0] + parts[1] + parts[2]
        return {
          skill: 'Length word problems',
          prompt: `${name} walked ${parts[0]} meters to the swings, ${parts[1]} meters to the slide, and ${parts[2]} meters to the gate. How far did ${name} walk in all?`,
          ...numberOptions(rng, answer, [parts[0] + parts[1], answer + 10, answer - 10], (n) => `${n} meters`),
          explanation: `${parts.join(' + ')} = ${answer} meters.`,
        }
      }
      const rope = randInt(rng, 60, 95)
      const [a, b] = [randInt(rng, 11, 25), randInt(rng, 11, 25)]
      const answer = rope - a - b
      return {
        skill: 'Length word problems',
        prompt: `${name} had a ribbon ${rope} inches long. ${name} cut off one piece ${a} inches long and another piece ${b} inches long. How long is the ribbon now?`,
        ...numberOptions(rng, answer, [rope - a, rope - b, a + b], (n) => `${n} inches`),
        explanation: `${a} + ${b} = ${a + b} inches cut off. ${rope} − ${a + b} = ${answer} inches.`,
      }
    }

    const length = randInt(rng, 4, 9)
    const width = randInt(rng, 2, length - 1)
    const area = length * width
    if (difficulty === 1) {
      return {
        skill: 'Area',
        prompt: `A rectangular rug is ${length} feet long and ${width} feet wide. What is the area of the rug?`,
        ...numberOptions(rng, area, [2 * (length + width), length + width, area + length], (n) => `${n} square feet`),
        explanation: `Area = length × width = ${length} × ${width} = ${area} square feet.`,
      }
    }
    if (difficulty === 2) {
      return {
        skill: 'Area',
        prompt: `A rectangular garden has an area of ${area} square meters. It is ${length} meters long. How wide is the garden?`,
        ...numberOptions(rng, width, [area - length, length, width + 2], (n) => `${n} meters`),
        explanation: `${length} × ? = ${area}. Since ${length} × ${width} = ${area}, the garden is ${width} meters wide.`,
      }
    }
    const small = [randInt(rng, 2, 4), randInt(rng, 2, 3)]
    const answer = area + small[0] * small[1]
    return {
      skill: 'Area',
      prompt: `A play area is made of two rectangles that do not overlap. One is ${length} meters by ${width} meters. The other is ${small[0]} meters by ${small[1]} meters. What is the total area?`,
      ...numberOptions(rng, answer, [length + width + small[0] + small[1], area, (length + small[0]) * (width + small[1])], (n) => `${n} square meters`),
      explanation: `${length} × ${width} = ${area} and ${small[0]} × ${small[1]} = ${small[0] * small[1]}. ${area} + ${small[0] * small[1]} = ${answer} square meters.`,
    }
  },
}

/* ---------------- Geometry ---------------- */

const SHAPE_FACTS: Record<Grade, Fact[]> = {
  2: [
    { difficulty: 1, prompt: 'How many sides does a pentagon have?', answer: '5', wrong: ['4', '6', '3'], explanation: 'A pentagon has 5 sides and 5 vertices.' },
    { difficulty: 1, prompt: 'Which shape has 3 sides and 3 vertices?', answer: 'Triangle', wrong: ['Square', 'Pentagon', 'Hexagon'], explanation: 'A triangle has 3 sides and 3 vertices.' },
    { difficulty: 1, prompt: 'Which solid figure is shaped like a ball?', answer: 'Sphere', wrong: ['Cube', 'Cone', 'Cylinder'], explanation: 'A sphere is round like a ball.' },
    { difficulty: 1, prompt: 'How many vertices does a square have?', answer: '4', wrong: ['3', '5', '8'], explanation: 'A square has 4 corners, or vertices.' },
    { difficulty: 2, prompt: 'How many faces does a cube have?', answer: '6', wrong: ['4', '8', '12'], explanation: 'A cube has 6 square faces.' },
    { difficulty: 2, prompt: 'A shape has 6 sides. What is it called?', answer: 'Hexagon', wrong: ['Pentagon', 'Octagon', 'Quadrilateral'], explanation: 'A hexagon has 6 sides.' },
    { difficulty: 2, prompt: 'Which solid figure has a flat circle on one end and a point on the other end?', answer: 'Cone', wrong: ['Cylinder', 'Sphere', 'Cube'], explanation: 'A cone has one circle face and comes to a point.' },
    { difficulty: 2, prompt: 'Which shape is a quadrilateral?', answer: 'Rectangle', wrong: ['Triangle', 'Hexagon', 'Circle'], explanation: 'A quadrilateral has 4 sides. A rectangle has 4 sides.' },
    { difficulty: 3, prompt: 'Which TWO shapes have exactly 4 sides?', answer: 'Rhombus', also: 'Trapezoid', wrong: ['Triangle', 'Pentagon', 'Hexagon'], explanation: 'A rhombus and a trapezoid each have 4 sides.' },
    { difficulty: 3, prompt: 'How many edges does a cube have?', answer: '12', wrong: ['6', '8', '4'], explanation: 'A cube has 12 edges, 6 faces, and 8 vertices.' },
    { difficulty: 3, prompt: 'Jen drew a shape with 4 sides. None of the sides are the same length. Which name fits her shape?', answer: 'Quadrilateral', wrong: ['Square', 'Triangle', 'Pentagon'], explanation: 'Any shape with 4 sides is a quadrilateral. A square needs 4 equal sides.' },
    { difficulty: 3, prompt: 'Which TWO solid figures have a curved surface?', answer: 'Cylinder', also: 'Cone', wrong: ['Cube', 'Rectangular prism', 'Pyramid'], explanation: 'Cylinders and cones have curved surfaces. Cubes, prisms, and pyramids have only flat faces.' },
  ],
  3: [
    { difficulty: 1, prompt: 'A shape has 8 sides. What is it called?', answer: 'Octagon', wrong: ['Hexagon', 'Pentagon', 'Quadrilateral'], explanation: 'An octagon has 8 sides.' },
    { difficulty: 1, prompt: 'How many right angles does a rectangle have?', answer: '4', wrong: ['2', '0', '1'], explanation: 'Every corner of a rectangle is a right angle.' },
    { difficulty: 1, prompt: 'Which shape is a quadrilateral?', answer: 'Trapezoid', wrong: ['Triangle', 'Hexagon', 'Pentagon'], explanation: 'A quadrilateral has 4 sides. A trapezoid has 4 sides.' },
    { difficulty: 1, prompt: 'How many vertices does a triangle have?', answer: '3', wrong: ['4', '2', '6'], explanation: 'A triangle has 3 vertices.' },
    { difficulty: 2, prompt: 'Which shape has 4 sides of equal length but may not have right angles?', answer: 'Rhombus', wrong: ['Rectangle', 'Trapezoid', 'Triangle'], explanation: 'A rhombus has 4 equal sides. Its angles do not have to be right angles.' },
    { difficulty: 2, prompt: 'Which shape is ALWAYS a rectangle?', answer: 'Square', wrong: ['Rhombus', 'Trapezoid', 'Parallelogram'], explanation: 'A square has 4 right angles, so it is always a rectangle.' },
    { difficulty: 2, prompt: 'Which TWO shapes always have 4 right angles?', answer: 'Square', also: 'Rectangle', wrong: ['Rhombus', 'Trapezoid', 'Parallelogram'], explanation: 'Squares and rectangles always have 4 right angles.' },
    { difficulty: 2, prompt: 'What do a square, a rhombus, and a trapezoid all have in common?', answer: 'They all have 4 sides.', wrong: ['They all have 4 right angles.', 'They all have 4 equal sides.', 'They all have 3 vertices.'], explanation: 'All three are quadrilaterals, so they all have 4 sides.' },
    { difficulty: 3, prompt: 'Which TWO statements are true about every rhombus?', answer: 'It has 4 sides of equal length.', also: 'It is a quadrilateral.', wrong: ['It has 4 right angles.', 'It has exactly 3 vertices.', 'It is always a square.'], explanation: 'A rhombus is a quadrilateral with 4 equal sides. It does not need right angles.' },
    { difficulty: 3, prompt: 'A quadrilateral has 4 right angles, but its sides are not all the same length. What shape is it?', answer: 'Rectangle', wrong: ['Square', 'Rhombus', 'Trapezoid'], explanation: 'A rectangle has 4 right angles. A square would also need 4 equal sides.' },
    { difficulty: 3, prompt: 'Which shape is NOT a quadrilateral?', answer: 'Pentagon', wrong: ['Square', 'Rhombus', 'Trapezoid'], explanation: 'A pentagon has 5 sides. Quadrilaterals have 4.' },
    { difficulty: 3, prompt: 'Which TWO shapes are polygons with more than 4 sides?', answer: 'Pentagon', also: 'Hexagon', wrong: ['Triangle', 'Rectangle', 'Rhombus'], explanation: 'A pentagon has 5 sides and a hexagon has 6.' },
  ],
}

const shapes: MapMathGenerator = {
  key: 'map-shapes',
  goal: 'geometry',
  strand: 'measurement',
  grades: [2, 3],
  make: (rng, difficulty, grade) => fromFacts(rng, SHAPE_FACTS[grade], difficulty, 'Shape attributes'),
}

const PART_NAMES: Record<number, { one: string; many: string; count: string }> = {
  2: { one: 'half', many: 'halves', count: 'two' },
  3: { one: 'third', many: 'thirds', count: 'three' },
  4: { one: 'fourth', many: 'fourths', count: 'four' },
}

const partition: MapMathGenerator = {
  key: 'map-partition',
  goal: 'geometry',
  strand: 'measurement',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    if (grade === 2) {
      const parts = difficulty === 1 ? pick(rng, [2, 4]) : pick(rng, [2, 3, 4])
      const name = PART_NAMES[parts]
      const otherNames = [2, 3, 4].filter((p) => p !== parts).map((p) => PART_NAMES[p])
      if (difficulty === 1) {
        return {
          skill: 'Equal shares',
          visual: { kind: 'fraction', parts, shaded: 1 },
          prompt: 'The rectangle is split into equal parts. How much of the rectangle is shaded?',
          ...textOptions(rng, `one ${name.one}`, [...otherNames.map((n) => `one ${n.one}`), 'one fifth']),
          explanation: `There are ${parts} equal parts and 1 is shaded, so one ${name.one} is shaded.`,
        }
      }
      if (difficulty === 2) {
        const shaded = randInt(rng, 1, parts - 1)
        const words = ['zero', 'one', 'two', 'three']
        const answer = `${words[shaded]} ${shaded === 1 ? name.one : name.many}`
        const wrongShaded = shaded === 1 ? `two ${name.many}` : `one ${name.one}`
        return {
          skill: 'Equal shares',
          visual: { kind: 'fraction', parts, shaded },
          prompt: 'The rectangle is split into equal parts. How much of the rectangle is shaded?',
          ...textOptions(rng, answer, [...otherNames.map((n) => `${words[shaded]} ${shaded === 1 ? n.one : n.many}`), wrongShaded, 'one fifth']),
          explanation: `There are ${parts} equal parts (${name.many}) and ${shaded} ${shaded === 1 ? 'is' : 'are'} shaded.`,
        }
      }
      const capital = name.count[0].toUpperCase() + name.count.slice(1)
      return {
        skill: 'Equal shares',
        visual: { kind: 'fraction', parts, shaded: 0 },
        prompt: `Ella cut a rectangle into ${parts} equal parts. Which TWO statements are true?`,
        ...multiOptions(rng, [`Each part is one ${name.one} of the rectangle.`, `${capital} ${name.many} make the whole rectangle.`], [
          `Each part is one ${otherNames[0].one} of the rectangle.`,
          'The parts are different sizes.',
          `${capital} ${otherNames[1].many} make the whole rectangle.`,
        ]),
        explanation: `${parts} equal parts are called ${name.many}. ${capital} ${name.many} make one whole.`,
      }
    }

    if (difficulty === 1) {
      const parts = randInt(rng, 2, 8)
      return {
        skill: 'Partition shapes',
        visual: { kind: 'fraction', parts, shaded: 1 },
        prompt: `The rectangle is split into ${parts} parts with equal area. What fraction of the area is the shaded part?`,
        ...textOptions(rng, `1/${parts}`, [`${parts}/1`, `1/${parts + 1}`, `${parts - 1}/${parts}`, `2/${parts}`]),
        explanation: `Each of the ${parts} equal parts is 1/${parts} of the whole area.`,
      }
    }
    const parts = pick(rng, [3, 5, 6, 8])
    const shaded = pick(rng, Array.from({ length: parts - 2 }, (_, i) => i + 2).filter((k) => 2 * k !== parts))
    if (difficulty === 2) {
      return {
        skill: 'Partition shapes',
        visual: { kind: 'fraction', parts, shaded },
        prompt: `The rectangle is split into ${parts} parts with equal area. What fraction of the area is shaded?`,
        ...textOptions(rng, `${shaded}/${parts}`, [`${parts - shaded}/${parts}`, `${shaded}/${parts - shaded}`, `${parts}/${shaded}`, `${shaded}/${parts + 1}`]),
        explanation: `${shaded} of the ${parts} equal parts are shaded, so ${shaded}/${parts} of the area is shaded.`,
      }
    }
    return {
      skill: 'Partition shapes',
      visual: { kind: 'fraction', parts, shaded },
      prompt: `The rectangle is split into ${parts} parts with equal area. Which TWO statements are true?`,
      ...multiOptions(rng, [`The shaded part is ${shaded}/${parts} of the area.`, `Each part is 1/${parts} of the area.`], [
        `The shaded part is ${parts}/${shaded} of the area.`,
        `Each part is 1/${shaded} of the area.`,
        `The unshaded part is ${shaded}/${parts} of the area.`,
      ]),
      explanation: `Each part is 1/${parts} of the area. ${shaded} parts are shaded, so ${shaded}/${parts} is shaded and ${parts - shaded}/${parts} is not.`,
    }
  },
}

export const MAP_MATH_GENERATORS: MapMathGenerator[] = [
  twoStep,
  equationChoice,
  inOutTable,
  equalExpressions,
  properties,
  numberLine,
  numberForms,
  numberChoice,
  units,
  elapsedTime,
  makingChange,
  scaledGraph,
  lengthArea,
  shapes,
  partition,
]
