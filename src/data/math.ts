import { pick, randInt, shuffle, type Rng } from '../lib/random'
import type { Coin, Difficulty, Grade, MathStrand, Question } from './types'

export type MathDraft = Pick<Question, 'skill' | 'prompt' | 'options' | 'answer' | 'answers' | 'explanation' | 'visual'>

export type MathGenerator = {
  key: string
  strand: MathStrand
  grades: readonly Grade[]
  make: (rng: Rng, difficulty: Difficulty, grade: Grade) => MathDraft
}

export const NAMES = ['Maya', 'Leo', 'Aisha', 'Diego', 'Hana', 'Omar', 'Priya', 'Sam', 'Zoe', 'Mateo', 'Grace', 'Eli']
export const ITEMS = ['stickers', 'marbles', 'stamps', 'shells', 'beads', 'cards', 'crayons', 'rocks']
const PLACE_NAMES = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands']

// Real-world settings so number-sense items read as word problems instead of bare numbers.
type CountStory = { noun: string; say: (n: string) => string }
const COUNT_STORIES: CountStory[] = [
  { noun: 'books', say: (n) => `The school library has ${n} books.` },
  { noun: 'chickens', say: (n) => `A farm has ${n} chickens.` },
  { noun: 'cans', say: (n) => `The school collected ${n} cans for a food drive.` },
  { noun: 'muffins', say: (n) => `A bakery sold ${n} muffins this year.` },
]
const BIG_COUNT_STORIES: CountStory[] = [
  { noun: 'people', say: (n) => `${n} people visited the science museum this year.` },
  { noun: 'tickets', say: (n) => `A stadium sold ${n} tickets this season.` },
  { noun: 'trees', say: (n) => `A state park has ${n} trees.` },
]

export const formatNumber = (value: number) => value.toLocaleString('en-US')

function countStory(rng: Rng, value: number): string {
  return pick(rng, value < 10000 ? COUNT_STORIES : BIG_COUNT_STORIES).say(formatNumber(value))
}

/** "a, b, c, and d" */
function listWords(items: string[]): string {
  return items.length <= 2 ? items.join(' and ') : `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`
}

export function formatCents(cents: number): string {
  return cents < 100 ? `${cents}¢` : `$${(cents / 100).toFixed(2)}`
}

export function formatTime(hour: number, minute: number): string {
  return `${hour}:${String(minute).padStart(2, '0')}`
}

export function numberOptions(
  rng: Rng,
  answer: number,
  candidates: number[],
  format: (value: number) => string = formatNumber,
): Pick<MathDraft, 'options' | 'answer'> {
  const values = [answer]
  const fallback = [answer + 1, answer - 1, answer + 2, answer + 10, answer - 10, answer + 3]
  for (const candidate of [...candidates, ...fallback]) {
    if (values.length === 4) break
    if (Number.isInteger(candidate) && candidate >= 0 && !values.includes(candidate)) values.push(candidate)
  }
  for (let step = 4; values.length < 4; step++) {
    if (!values.includes(answer + step)) values.push(answer + step)
  }
  return { options: shuffle(rng, values).map(format), answer: format(answer) }
}

export function textOptions(rng: Rng, answer: string, candidates: string[]): Pick<MathDraft, 'options' | 'answer'> {
  const values = [answer]
  for (const candidate of candidates) {
    if (values.length === 4) break
    if (!values.includes(candidate)) values.push(candidate)
  }
  if (values.length < 4) throw new Error(`Not enough distinct options for "${answer}"`)
  return { options: shuffle(rng, values), answer }
}

function distinctDigits(rng: Rng, count: number): number[] {
  const digits = shuffle(rng, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, count)
  if (digits[0] === 0) {
    const swapIndex = digits.findIndex((digit) => digit !== 0)
    ;[digits[0], digits[swapIndex]] = [digits[swapIndex], digits[0]]
  }
  return digits
}

const toNumber = (digits: number[]) => Number(digits.join(''))

function digitValueQuestion(rng: Rng, digitCount: number): MathDraft {
  // Distinct digits keep "the digit 6" unambiguous.
  const digits = distinctDigits(rng, digitCount)
  const positions = digits.map((digit, index) => ({ digit, place: digitCount - 1 - index })).filter((item) => item.digit !== 0)
  const { digit, place } = pick(rng, positions)
  const number = toNumber(digits)
  const answer = digit * 10 ** place
  const others = [0, 1, 2, 3, 4, 5]
    .filter((power) => power !== place)
    .sort((a, b) => Math.abs(a - place) - Math.abs(b - place))
    .map((power) => digit * 10 ** power)
  return {
    skill: 'Place value',
    prompt: `${countStory(rng, number)} What is the value of the digit ${digit} in ${formatNumber(number)}?`,
    ...numberOptions(rng, answer, others.slice(0, 3)),
    explanation: `The ${digit} is in the ${PLACE_NAMES[place]} place, so its value is ${formatNumber(answer)}.`,
  }
}

const placeValue: MathGenerator = {
  key: 'place-value',
  strand: 'number-sense',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    if (grade === 2 && difficulty === 1) {
      const [hundreds, tens, ones] = distinctDigits(rng, 3)
      const number = toNumber([hundreds, tens, ones])
      return {
        skill: 'Place value',
        prompt: `${countStory(rng, number)} Which digit is in the tens place in ${number}?`,
        ...numberOptions(rng, tens, [hundreds, ones, tens * 10]),
        explanation: `${number} has ${hundreds} hundreds, ${tens} tens, and ${ones} ones. The tens digit is ${tens}.`,
      }
    }
    if (grade === 2 && difficulty === 3) {
      const hundreds = randInt(rng, 1, 7)
      // Extra tens AND extra ones force regrouping twice.
      const tens = randInt(rng, 10, 19)
      const ones = randInt(rng, 10, 19)
      const answer = hundreds * 100 + tens * 10 + ones
      const name = pick(rng, NAMES)
      return {
        skill: 'Place value',
        prompt: `${name} has ${hundreds} ${hundreds === 1 ? 'box' : 'boxes'} of 100 stickers, ${tens} packs of 10 stickers, and ${ones} loose stickers. How many stickers does ${name} have in all?`,
        ...numberOptions(rng, answer, [
          Number(`${hundreds}${tens}${ones}`),
          hundreds * 100 + (tens % 10) * 10 + ones,
          hundreds * 100 + tens + ones,
        ]),
        explanation: `${hundreds} hundreds = ${hundreds * 100}, ${tens} tens = ${tens * 10}, and ${ones} ones = ${ones}. ${hundreds * 100} + ${tens * 10} + ${ones} = ${answer}.`,
      }
    }
    const digitCount = grade === 2 ? 3 : [3, 4, 6][difficulty - 1]
    return digitValueQuestion(rng, digitCount)
  },
}

const compareNumbers: MathGenerator = {
  key: 'compare',
  strand: 'number-sense',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    const wantGreatest = rng() < 0.5
    const digitCount = grade === 2 ? 3 : [3, 4, 5][difficulty - 1]
    let numbers: number[]
    if (difficulty === 3) {
      // Same digits in different orders forces place-value reasoning.
      const digits = shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, digitCount)
      const unique = new Set<number>()
      while (unique.size < 4) unique.add(toNumber(shuffle(rng, digits)))
      numbers = [...unique]
    } else {
      const min = 10 ** (digitCount - 1)
      // Grade 2 medium items share a hundreds digit, so students must compare tens and ones.
      const base = grade === 2 && difficulty === 2 ? randInt(rng, 1, 9) * 100 : 0
      const unique = new Set<number>()
      while (unique.size < 4) unique.add(base > 0 ? base + randInt(rng, 0, 99) : randInt(rng, min, min * 10 - 1))
      numbers = [...unique]
    }
    // Hard items ask for the second place, so students must order all four numbers.
    const second = difficulty === 3
    const ranked = [...numbers].sort((a, b) => (wantGreatest ? b - a : a - b))
    const answer = ranked[second ? 1 : 0]
    const players = shuffle(rng, NAMES).slice(0, 4)
    const winner = players[numbers.indexOf(answer)]
    const game = pick(rng, ['a video game', 'pinball', 'a ring-toss game at the fair'])
    const scores = players.map((player, i) => `${player} scored ${formatNumber(numbers[i])} points`)
    const rank = `${second ? 'second ' : ''}${wantGreatest ? 'most' : 'fewest'}`
    return {
      skill: second ? 'Order numbers' : 'Compare numbers',
      prompt: `Four friends played ${game}. ${listWords(scores)}. Who scored the ${rank} points?`,
      ...textOptions(rng, winner, players.filter((player) => player !== winner)),
      explanation: second
        ? `Order the scores from ${wantGreatest ? 'greatest to least' : 'least to greatest'}: ${ranked.map(formatNumber).join(', ')}. The second number is ${formatNumber(answer)}, so ${winner} scored the ${rank} points.`
        : `Compare digits starting with the greatest place value. ${formatNumber(answer)} is the ${wantGreatest ? 'greatest' : 'least'} number, so ${winner} scored the ${rank} points.`,
    }
  },
}

const evenOdd: MathGenerator = {
  key: 'even-odd',
  strand: 'number-sense',
  grades: [2],
  make(rng, difficulty) {
    const wantEven = rng() < 0.5
    const max = [99, 999, 999][difficulty - 1]
    const matches = (n: number) => (n % 2 === 0) === wantEven
    const answer = (() => {
      let n = randInt(rng, 3, max)
      if (!matches(n)) n += 1
      return n
    })()
    const others = new Set<number>()
    while (others.size < 3) {
      const n = randInt(rng, 3, max)
      if (!matches(n) && n !== answer) others.add(n)
    }
    const name = pick(rng, NAMES)
    const item = pick(rng, ITEMS)
    return {
      skill: 'Even and odd',
      prompt:
        difficulty === 3
          ? `The whole school lines up in pairs for a field trip. Which number of students would leave ${wantEven ? 'no one' : 'one student'} without a partner?`
          : `${name} wants to share some ${item} equally with a friend. Which number of ${item} would ${wantEven ? 'split into 2 equal groups with none left over' : 'leave 1 left over'}?`,
      ...textOptions(rng, String(answer), [...others].map(String)),
      explanation: `Look at the ones digit. ${answer} ends in ${answer % 10}, so it is ${wantEven ? 'even' : 'odd'}. An ${wantEven ? 'even number can be split into pairs with none left over' : 'odd number always has one left over when split into pairs'}.`,
    }
  },
}

const PLACE_FOR_UNIT: Record<number, string> = { 10: 'ten', 100: 'hundred', 1000: 'thousand' }

const rounding: MathGenerator = {
  key: 'rounding',
  strand: 'number-sense',
  grades: [3],
  make(rng, difficulty) {
    // Hard items round 4-digit numbers to the nearest hundred or thousand.
    const number = [randInt(rng, 11, 98), randInt(rng, 101, 989), randInt(rng, 1001, 9989)][difficulty - 1]
    const unit = difficulty === 3 ? pick(rng, [100, 1000]) : 10
    if (number % unit === 0) return rounding.make(rng, difficulty, 3)
    const down = Math.floor(number / unit) * unit
    const answer = number % unit >= unit / 2 ? down + unit : down
    const other = answer === down ? down + unit : down
    const wrongPlace = unit === 10 ? answer + 100 : Math.round(number / (unit === 100 ? 1000 : 100)) * (unit === 100 ? 1000 : 100)
    const story = pick(rng, COUNT_STORIES)
    return {
      skill: 'Rounding',
      prompt: `${story.say(formatNumber(number))} About how many ${story.noun} is that, rounded to the nearest ${PLACE_FOR_UNIT[unit]}?`,
      ...numberOptions(rng, answer, [other, Math.round(number / (unit / 10)) * (unit / 10), answer + unit * (answer === down ? -1 : 1), wrongPlace]),
      explanation: `${formatNumber(number)} is between ${formatNumber(down)} and ${formatNumber(down + unit)}. It is closer to ${formatNumber(answer)}${number % unit === unit / 2 ? ' (halfway rounds up)' : ''}.`,
    }
  },
}

const FRACTION_STORIES = [
  {
    thing: 'granola bar',
    setup: (name: string, parts: number) => `${name} cut a granola bar into ${parts} equal pieces and ate the shaded pieces.`,
    shaded: (name: string) => `What fraction of the granola bar did ${name} eat?`,
    unshaded: 'What fraction of the granola bar is left?',
  },
  {
    thing: 'board',
    setup: (name: string, parts: number) => `${name} marked a board into ${parts} equal parts and painted the shaded parts.`,
    shaded: (name: string) => `What fraction of the board did ${name} paint?`,
    unshaded: 'What fraction of the board is NOT painted?',
  },
]

const fractions: MathGenerator = {
  key: 'fractions',
  strand: 'number-sense',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    if (grade === 3 && difficulty === 2) {
      const denominator = randInt(rng, 5, 10)
      const numerators = shuffle(rng, Array.from({ length: denominator - 1 }, (_, i) => i + 1)).slice(0, 4)
      const best = Math.max(...numerators)
      const friends = shuffle(rng, NAMES).slice(0, 4)
      const winner = friends[numerators.indexOf(best)]
      return {
        skill: 'Compare fractions',
        prompt: `Four friends each had a same-size pizza cut into ${denominator} equal slices. ${listWords(friends.map((friend, i) => `${friend} ate ${numerators[i]}/${denominator}`))} of a pizza. Who ate the most pizza?`,
        ...textOptions(rng, winner, friends.filter((friend) => friend !== winner)),
        explanation: `All the fractions have ${denominator} equal parts. The one with the most parts, ${best}/${denominator}, is greatest, so ${winner} ate the most.`,
      }
    }
    if (grade === 3 && difficulty === 3) {
      // Same numerator, different denominators: fewer equal parts means bigger parts.
      const numerator = randInt(rng, 2, 4)
      const denominators = shuffle(rng, [5, 6, 8, 10, 12]).slice(0, 4)
      const wantMost = rng() < 0.5
      const best = wantMost ? Math.min(...denominators) : Math.max(...denominators)
      const friends = shuffle(rng, NAMES).slice(0, 4)
      const winner = friends[denominators.indexOf(best)]
      return {
        skill: 'Compare fractions',
        prompt: `Four friends each had a same-size sandwich. ${listWords(friends.map((friend, i) => `${friend} ate ${numerator}/${denominators[i]}`))} of a sandwich. Who ate the ${wantMost ? 'most' : 'least'}?`,
        ...textOptions(rng, winner, friends.filter((friend) => friend !== winner)),
        explanation: `Each friend ate ${numerator} parts. When the whole is cut into ${wantMost ? 'fewer' : 'more'} parts, each part is ${wantMost ? 'bigger' : 'smaller'}. ${numerator}/${best} is the ${wantMost ? 'greatest' : 'least'}, so ${winner} ate the ${wantMost ? 'most' : 'least'}.`,
      }
    }
    const parts = randInt(rng, 3, grade === 2 && difficulty === 1 ? 6 : 8)
    const shaded = randInt(rng, 1, parts - 1)
    const askUnshaded = grade === 2 && difficulty === 3
    const count = askUnshaded ? parts - shaded : shaded
    const answer = `${count}/${parts}`
    const name = pick(rng, NAMES)
    const story = pick(rng, FRACTION_STORIES)
    return {
      skill: 'Fractions',
      visual: { kind: 'fraction', parts, shaded },
      prompt: `${story.setup(name, parts)} ${askUnshaded ? story.unshaded : story.shaded(name)}`,
      ...textOptions(rng, answer, [`${parts - count}/${parts}`, `${parts}/${count}`, `${count}/${parts + 1}`, `${count}/${parts - 1}`]),
      explanation: `The ${story.thing} has ${parts} equal parts and ${count} ${count === 1 ? 'is' : 'are'} ${askUnshaded ? 'not shaded' : 'shaded'}, so the fraction is ${answer}.`,
    }
  },
}

function hasAddRegroup(a: number, b: number) {
  return (a % 10) + (b % 10) >= 10 || (Math.floor(a / 10) % 10) + (Math.floor(b / 10) % 10) >= 10
}

function hasSubtractRegroup(a: number, b: number) {
  return a % 10 < b % 10 || Math.floor(a / 10) % 10 < Math.floor(b / 10) % 10
}

const wordProblems: MathGenerator = {
  key: 'add-subtract',
  strand: 'computation',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    const name = pick(rng, NAMES)
    const item = pick(rng, ITEMS)
    const big = grade === 2 ? 99 : 999
    const small = grade === 2 ? 10 : 100

    if (difficulty === 3) {
      // Hard items step up a place value: 3-digit for grade 2, 4-digit for grade 3.
      const hardBig = big * 10 + 9
      const hardSmall = small * 10
      let start: number, gain: number, loss: number
      do {
        start = randInt(rng, hardSmall * 2, Math.floor(hardBig * 0.6))
        gain = randInt(rng, hardSmall, Math.floor(hardBig * 0.3))
        loss = randInt(rng, hardSmall, start)
      } while (!hasAddRegroup(start, gain) && !hasSubtractRegroup(start + gain, loss))
      const answer = start + gain - loss
      return {
        skill: 'Two-step word problem',
        prompt: `${name} had ${formatNumber(start)} ${item}. ${name} got ${formatNumber(gain)} more ${item}, then gave ${formatNumber(loss)} to a friend. How many ${item} does ${name} have now?`,
        ...numberOptions(rng, answer, [start + gain + loss, start + gain, start - loss, answer + 10]),
        explanation: `First add: ${formatNumber(start)} + ${formatNumber(gain)} = ${formatNumber(start + gain)}. Then subtract: ${formatNumber(start + gain)} − ${formatNumber(loss)} = ${formatNumber(answer)}.`,
      }
    }

    const regroup = difficulty === 2
    if (rng() < 0.5) {
      let a: number, b: number
      do {
        a = randInt(rng, small, Math.floor(big * 0.6))
        b = randInt(rng, 11, big - a)
      } while (hasAddRegroup(a, b) !== regroup)
      const answer = a + b
      return {
        skill: 'Addition',
        prompt: `${name} has ${a} ${item}. ${name} gets ${b} more. How many ${item} does ${name} have now?`,
        ...numberOptions(rng, answer, [answer - 10, answer + 10, Math.abs(a - b), answer - 1]),
        explanation: `Add to find the total: ${a} + ${b} = ${answer}.`,
      }
    }
    let a: number, b: number
    do {
      a = randInt(rng, small * 2, big)
      b = randInt(rng, 11, a - 1)
    } while (hasSubtractRegroup(a, b) !== regroup)
    const answer = a - b
    return {
      skill: 'Subtraction',
      prompt: `${name} has ${a} ${item}. ${name} gives away ${b} of them. How many ${item} are left?`,
      ...numberOptions(rng, answer, [a + b, answer + 10, answer - 10, answer + 1]),
      explanation: `Subtract to find how many are left: ${a} − ${b} = ${answer}.`,
    }
  },
}

const equalGroups: MathGenerator = {
  key: 'equal-groups',
  strand: 'computation',
  grades: [2],
  make(rng, difficulty) {
    if (difficulty === 1) {
      const rows = randInt(rng, 2, 5)
      const columns = randInt(rng, 3, 5)
      const answer = rows * columns
      const name = pick(rng, NAMES)
      return {
        skill: 'Equal groups',
        visual: { kind: 'array', rows, columns },
        prompt: `${name} set up chairs for a show in ${rows} rows with ${columns} chairs in each row. Each dot is a chair. How many chairs are there in all?`,
        ...numberOptions(rng, answer, [rows + columns, answer + columns, answer - rows]),
        explanation: `There are ${rows} rows of ${columns}. ${Array(rows).fill(columns).join(' + ')} = ${answer}.`,
      }
    }
    const size = difficulty === 2 ? randInt(rng, 2, 5) : pick(rng, [2, 3, 4, 5, 10])
    const groups = difficulty === 2 ? randInt(rng, 4, 6) : randInt(rng, 4, 10)
    const [container, thing] = pick(rng, [['bags', 'apples'], ['boxes', 'crayons'], ['vases', 'flowers'], ['plates', 'cookies']])
    const answer = size * groups
    if (difficulty === 3) {
      return {
        skill: 'Equal groups',
        prompt: `There are ${answer} ${thing}. Each of the ${container} holds ${size} ${thing}. How many ${container} are there?`,
        ...numberOptions(rng, groups, [answer - size, answer + size, groups + 1, groups - 1]),
        explanation: `Skip count by ${size} until you reach ${answer}: ${Array.from({ length: groups }, (_, i) => size * (i + 1)).join(', ')}. That is ${groups} ${container}.`,
      }
    }
    return {
      skill: 'Equal groups',
      prompt: `There are ${groups} ${container}. Each one has ${size} ${thing}. How many ${thing} are there in all?`,
      ...numberOptions(rng, answer, [size + groups, answer + size, answer - size]),
      explanation: `Skip count by ${size} ${groups} times: ${Array.from({ length: groups }, (_, i) => size * (i + 1)).join(', ')}.`,
    }
  },
}

const multiplyDivide: MathGenerator = {
  key: 'multiply-divide',
  strand: 'computation',
  grades: [3],
  make(rng, difficulty) {
    const name = pick(rng, NAMES)
    if (difficulty === 1) {
      const a = pick(rng, [0, 1, 2, 5, 10])
      const b = randInt(rng, 2, 9)
      const answer = a * b
      return {
        skill: 'Multiplication facts',
        prompt: `${name} played ${b} rounds of a game and scored ${a} ${a === 1 ? 'point' : 'points'} in each round. How many points did ${name} score in all?`,
        ...numberOptions(rng, answer, [a + b, answer + b, Math.abs(answer - b), b]),
        explanation: `${b} rounds of ${a} ${a === 1 ? 'point' : 'points'}: ${b} × ${a} = ${answer}.`,
      }
    }
    const a = randInt(rng, 3, 9)
    const b = randInt(rng, 3, 9)
    const product = a * b
    if (difficulty === 2) {
      return {
        skill: 'Multiplication',
        prompt: `${name} puts ${b} muffins on each tray. There are ${a} trays. How many muffins are there in all?`,
        ...numberOptions(rng, product, [a + b, product + a, product - a, product + b]),
        explanation: `${a} groups of ${b}: ${a} × ${b} = ${product}.`,
      }
    }
    // Two steps: take away the kept stickers, then divide the rest.
    const kept = randInt(rng, 2, 9)
    const total = product + kept
    return {
      skill: 'Two-step division',
      prompt: `${name} has ${total} stickers. ${name} keeps ${kept} and shares the rest equally among ${a} friends. How many stickers does each friend get?`,
      ...numberOptions(rng, b, [Math.floor(total / a), b + 1, b - 1, a, product]),
      explanation: `First subtract: ${total} − ${kept} = ${product}. Then divide: ${product} ÷ ${a} = ${b}, because ${a} × ${b} = ${product}.`,
    }
  },
}

function addMinutes(hour: number, minute: number, add: number) {
  const total = (hour % 12) * 60 + minute + add
  const newHour = Math.floor(total / 60) % 12
  return { hour: newHour === 0 ? 12 : newHour, minute: total % 60 }
}

const CLOCK_MOMENTS = ['the school bus came', 'lunch started', 'the movie began', 'art class started', 'swim lessons began', 'Grandma called']

const tellingTime: MathGenerator = {
  key: 'time',
  strand: 'measurement',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    const hour = randInt(rng, 1, 12)
    // Grade 2 SOL stops at the nearest five minutes and whole-hour elapsed time; grade 3 adds nearest minute and elapsed minutes.
    if (grade === 2 && difficulty === 3) {
      const minute = randInt(rng, 0, 11) * 5
      const hours = randInt(rng, 2, 5)
      const at = (add: number) => {
        const t = addMinutes(hour, minute, add * 60)
        return formatTime(t.hour, t.minute)
      }
      const answer = at(hours)
      return {
        skill: 'Elapsed time',
        visual: { kind: 'clock', hour, minute },
        prompt: `The clock shows when a family leaves for the beach. The drive takes ${hours} hours. What time do they get there?`,
        ...textOptions(rng, answer, [at(hours + 1), at(hours - 1), formatTime(hour, (minute + hours * 5) % 60)]),
        explanation: `Start at ${formatTime(hour, minute)} and count forward ${hours} hours to ${answer}. The minutes stay the same.`,
      }
    }
    const level = grade === 2 ? difficulty : difficulty + 1
    if (level >= 4) {
      // Grade 3 hard items work backward: find the start time from the end time.
      const minute = randInt(rng, 0, 11) * 5
      const elapsed = pick(rng, [15, 20, 25, 35, 40, 45, 50])
      const at = (add: number) => {
        const t = addMinutes(hour, minute, add + 720)
        return formatTime(t.hour, t.minute)
      }
      const answer = at(-elapsed)
      return {
        skill: 'Elapsed time',
        visual: { kind: 'clock', hour, minute },
        prompt: `The clock shows when soccer practice ended. Practice lasted ${elapsed} minutes. What time did practice start?`,
        ...textOptions(rng, answer, [at(elapsed), at(-elapsed + 10), at(-elapsed - 10), at(-elapsed - 60)]),
        explanation: `Start at ${formatTime(hour, minute)} and count back ${elapsed} minutes to ${answer}.`,
      }
    }
    const minute = level === 1 ? pick(rng, [0, 30]) : level === 2 ? randInt(rng, 1, 11) * 5 : randInt(rng, 1, 59)
    const answer = formatTime(hour, minute)
    const nextHour = hour === 12 ? 1 : hour + 1
    const minuteNumber = Math.round(minute / 5) || 12
    const wrong = [
      formatTime(nextHour, minute),
      formatTime(minuteNumber, (hour * 5) % 60),
      formatTime(hour, (minute + 5) % 60),
      formatTime(hour, (minute + 55) % 60),
    ]
    return {
      skill: 'Tell time',
      visual: { kind: 'clock', hour, minute },
      prompt: `${pick(rng, NAMES)} looked at the clock when ${pick(rng, CLOCK_MOMENTS)}. What time was it?`,
      ...textOptions(rng, answer, wrong),
      explanation: `The short hour hand has passed the ${hour}, and the long minute hand shows ${minute} minutes. The time is ${answer}.`,
    }
  },
}

const COIN_VALUES: Record<Coin, number> = { penny: 1, nickel: 5, dime: 10, quarter: 25 }

function coinTotal(coins: Coin[]) {
  return coins.reduce((sum, coin) => sum + COIN_VALUES[coin], 0)
}

function randomCoins(rng: Rng, kinds: Coin[], min: number, max: number): Coin[] {
  const coins: Coin[] = []
  for (const kind of kinds) {
    const count = randInt(rng, min, max)
    for (let i = 0; i < count; i++) coins.push(kind)
  }
  return coins
}

const money: MathGenerator = {
  key: 'money',
  strand: 'measurement',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    const level = grade === 2 ? difficulty : Math.min(3, difficulty + 1)
    const coins =
      level === 1 ? randomCoins(rng, ['dime', 'nickel', 'penny'], 1, 3) : randomCoins(rng, ['quarter', 'dime', 'nickel', 'penny'], 1, 3)
    const total = coinTotal(coins)
    const name = pick(rng, NAMES)

    if (difficulty === 3) {
      // Two items: add the costs, then subtract from the amount paid.
      const paid = grade === 2 ? 100 : pick(rng, [200, 500])
      const budget = Math.floor(paid * 0.9)
      const firstCost = randInt(rng, 11, Math.floor(budget / 2))
      const secondCost = randInt(rng, 11, budget - firstCost)
      const cost = firstCost + secondCost
      const answer = paid - cost
      const [first, second] = shuffle(rng, ['a juice box', 'a granola bar', 'a pencil', 'an eraser', 'a sticker sheet', 'a bag of pretzels']).slice(0, 2)
      return {
        skill: 'Make change',
        prompt: `${name} buys ${first} for ${formatCents(firstCost)} and ${second} for ${formatCents(secondCost)}. ${name} pays with ${formatCents(paid)}. How much change should ${name} get?`,
        ...numberOptions(rng, answer, [paid - firstCost, paid - secondCost, answer + 10, answer - 10, cost], formatCents),
        explanation: `First add the costs: ${formatCents(firstCost)} + ${formatCents(secondCost)} = ${formatCents(cost)}. Then subtract: ${formatCents(paid)} − ${formatCents(cost)} = ${formatCents(answer)}.`,
      }
    }
    const quarterAsTwenty = total - coins.filter((coin) => coin === 'quarter').length * 5
    return {
      skill: 'Count money',
      visual: { kind: 'coins', coins },
      prompt: `${name} found these coins in ${pick(rng, ['a coat pocket', 'the couch cushions', 'a piggy bank'])}. How much money did ${name} find?`,
      ...numberOptions(rng, total, [quarterAsTwenty, coins.length, total + 5, total - 5, total + 10], formatCents),
      explanation: `Count the coins from greatest to least value: ${coins.map((coin) => formatCents(COIN_VALUES[coin])).join(' + ')} = ${formatCents(total)}.`,
    }
  },
}

type ShapeFact = { difficulty: Difficulty; prompt: string; answer: string; wrong: string[]; explanation: string }

const SHAPE_FACTS: Record<Grade, ShapeFact[]> = {
  2: [
    { difficulty: 1, prompt: 'Leo cut a sandwich into triangles. How many sides does each triangle have?', answer: '3', wrong: ['4', '5', '6'], explanation: 'A triangle has 3 sides and 3 vertices.' },
    { difficulty: 1, prompt: 'Each cell in a honeycomb is shaped like a hexagon. How many sides does each cell have?', answer: '6', wrong: ['5', '8', '4'], explanation: 'A hexagon has 6 sides.' },
    { difficulty: 2, prompt: 'Maya drew a shape with 4 equal sides and 4 square corners. What shape did Maya draw?', answer: 'Square', wrong: ['Rectangle', 'Pentagon', 'Triangle'], explanation: 'A square has 4 sides that are all the same length and 4 square corners.' },
    { difficulty: 2, prompt: 'Sam drew a shape with 5 sides and 5 vertices. What shape did Sam draw?', answer: 'Pentagon', wrong: ['Hexagon', 'Octagon', 'Square'], explanation: 'A pentagon has 5 sides and 5 vertices.' },
    { difficulty: 3, prompt: 'Grace has a toy box with 6 faces that are all squares. What solid figure is the toy box shaped like?', answer: 'Cube', wrong: ['Cylinder', 'Cone', 'Sphere'], explanation: 'A cube has 6 square faces, 12 edges, and 8 vertices.' },
    { difficulty: 3, prompt: 'Omar has a toy with no flat faces that can roll in any direction. What solid figure is the toy shaped like?', answer: 'Sphere', wrong: ['Cube', 'Cylinder', 'Cone'], explanation: 'A sphere is round like a ball and has no flat faces.' },
    { difficulty: 2, prompt: 'A stop sign has 8 sides. What shape is a stop sign?', answer: 'Octagon', wrong: ['Hexagon', 'Pentagon', 'Rectangle'], explanation: 'An octagon has 8 sides and 8 vertices, like a stop sign.' },
    { difficulty: 3, prompt: 'A pencil is 7 inches long. A crayon is 4 inches long. How much longer is the pencil?', answer: '3 inches', wrong: ['11 inches', '4 inches', '7 inches'], explanation: '7 − 4 = 3, so the pencil is 3 inches longer.' },
    { difficulty: 3, prompt: 'Zoe is building a cube out of straws and clay balls. Each vertex needs one clay ball. How many clay balls does Zoe need?', answer: '8', wrong: ['6', '12', '4'], explanation: 'A cube has 8 vertices (corners), so Zoe needs 8 clay balls. It also has 6 faces and 12 edges.' },
    { difficulty: 3, prompt: 'A soup can has 2 flat faces that are circles. What solid figure is a soup can?', answer: 'Cylinder', wrong: ['Cone', 'Cube', 'Sphere'], explanation: 'A cylinder, like a can, has a circle face on the top and on the bottom.' },
    { difficulty: 3, prompt: 'A rope is 26 inches long. Tia cuts off 9 inches. How long is the rope now?', answer: '17 inches', wrong: ['35 inches', '23 inches', '13 inches'], explanation: '26 − 9 = 17, so the rope is 17 inches long now.' },
  ],
  3: [
    { difficulty: 1, prompt: 'A stop sign is shaped like an octagon. How many vertices does a stop sign have?', answer: '8', wrong: ['6', '10', '5'], explanation: 'An octagon has 8 sides and 8 vertices.' },
    { difficulty: 1, prompt: 'Ms. Diaz asks the class to draw a quadrilateral. Which shape could they draw?', answer: 'Rectangle', wrong: ['Triangle', 'Pentagon', 'Hexagon'], explanation: 'A quadrilateral is any polygon with 4 sides. A rectangle has 4 sides.' },
    { difficulty: 2, prompt: 'Eli drew a shape with 4 sides. Its opposite sides are parallel, but its corners are not right angles. What shape did Eli draw?', answer: 'Parallelogram', wrong: ['Square', 'Rectangle', 'Triangle'], explanation: 'A parallelogram has two pairs of parallel sides, but its angles do not have to be right angles.' },
    { difficulty: 3, prompt: 'A square photo has a perimeter of 24 centimeters. How long is each side of the photo?', answer: '6 centimeters', wrong: ['8 centimeters', '4 centimeters', '12 centimeters'], explanation: 'A square has 4 equal sides. 24 ÷ 4 = 6 centimeters.' },
  ],
}

const geometry: MathGenerator = {
  key: 'geometry',
  strand: 'measurement',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    if (grade === 3 && difficulty >= 2 && rng() < 0.6) {
      const length = randInt(rng, 4, 15)
      const width = randInt(rng, 2, length - 1)
      if (difficulty === 3) {
        // Work backward from the perimeter to a missing side.
        const perimeter = 2 * (length + width)
        return {
          skill: 'Perimeter',
          prompt: `A rectangular garden has a perimeter of ${perimeter} feet. It is ${length} feet long. How wide is the garden?`,
          ...numberOptions(rng, width, [perimeter - length, perimeter / 2, perimeter - 2 * length, length], (n) => `${n} feet`),
          explanation: `The two lengths are ${length} + ${length} = ${2 * length} feet. ${perimeter} − ${2 * length} = ${2 * width} feet for the two widths, so each width is ${2 * width} ÷ 2 = ${width} feet.`,
        }
      }
      if (rng() < 0.5) {
        const answer = 2 * (length + width)
        return {
          skill: 'Perimeter',
          prompt: `A rectangle is ${length} feet long and ${width} feet wide. What is its perimeter?`,
          ...numberOptions(rng, answer, [length + width, length * width, answer + 2, answer - 2], (n) => `${n} feet`),
          explanation: `Add all four sides: ${length} + ${width} + ${length} + ${width} = ${answer} feet.`,
        }
      }
      const rows = randInt(rng, 3, 6)
      const columns = randInt(rng, 3, 7)
      const answer = rows * columns
      return {
        skill: 'Area',
        visual: { kind: 'array', rows, columns, squares: true },
        prompt: 'Each small square is 1 square unit. What is the area of the rug?',
        ...numberOptions(rng, answer, [2 * (rows + columns), rows + columns, answer + rows], (n) => `${n} square units`),
        explanation: `The rug has ${rows} rows of ${columns} square units. ${rows} × ${columns} = ${answer} square units.`,
      }
    }
    const facts = SHAPE_FACTS[grade].filter((fact) => fact.difficulty === difficulty)
    const fact = pick(rng, facts.length > 0 ? facts : SHAPE_FACTS[grade])
    return { skill: 'Shapes and measurement', prompt: fact.prompt, ...textOptions(rng, fact.answer, fact.wrong), explanation: fact.explanation }
  },
}

const GRAPH_THEMES = [
  { title: 'Favorite Fruit', labels: ['Apple', 'Banana', 'Grape', 'Orange'], noun: 'students', verb: 'chose', intro: 'Ms. Lee’s class voted for their favorite fruit. The bar graph shows the votes.' },
  { title: 'Class Pets Vote', labels: ['Fish', 'Hamster', 'Turtle', 'Bird'], noun: 'students', verb: 'voted for', intro: 'A class voted on which pet to keep in the classroom. The bar graph shows the votes.' },
  { title: 'Books Read This Week', labels: ['Ana', 'Ben', 'Cara', 'Dev'], noun: 'books', verb: 'read by', intro: 'Four friends kept track of how many books they read this week. The bar graph shows their results.' },
  { title: 'Favorite Sport', labels: ['Soccer', 'Swimming', 'Tennis', 'Baseball'], noun: 'students', verb: 'chose', intro: 'Students at Pine School picked their favorite sport. The bar graph shows their choices.' },
]

const barGraph: MathGenerator = {
  key: 'bar-graph',
  strand: 'data',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    const theme = pick(rng, GRAPH_THEMES)
    const step = grade === 2 && difficulty === 1 ? 1 : 2
    const values = shuffle(rng, Array.from({ length: 10 }, (_, i) => (i + 1) * step)).slice(0, 4)
    const visual = { kind: 'barGraph' as const, title: theme.title, labels: theme.labels, values, step }
    const howMany = (index: number) =>
      theme.verb === 'read by'
        ? `How many books did ${theme.labels[index]} read?`
        : `How many ${theme.noun} ${theme.verb} ${theme.labels[index]}?`

    if (difficulty === 1) {
      const index = randInt(rng, 0, 3)
      return {
        skill: 'Read a bar graph',
        visual,
        prompt: `${theme.intro} ${howMany(index)}`,
        ...numberOptions(rng, values[index], values.filter((_, i) => i !== index)),
        explanation: `Find the bar for ${theme.labels[index]} and read across to the scale: ${values[index]}.`,
      }
    }
    if (difficulty === 2) {
      const sorted = [...values].sort((a, b) => b - a)
      const more = values.indexOf(sorted[0])
      const less = values.indexOf(sorted[pick(rng, [1, 2, 3])])
      const answer = values[more] - values[less]
      const question =
        theme.verb === 'read by'
          ? `How many more books did ${theme.labels[more]} read than ${theme.labels[less]}?`
          : `How many more ${theme.noun} chose ${theme.labels[more]} than ${theme.labels[less]}?`
      return {
        skill: 'Compare data',
        visual,
        prompt: `${theme.intro} ${question}`,
        ...numberOptions(rng, answer, [values[more] + values[less], values[more], values[less]]),
        explanation: `${theme.labels[more]} has ${values[more]} and ${theme.labels[less]} has ${values[less]}. ${values[more]} − ${values[less]} = ${answer}.`,
      }
    }
    // Two steps: add two bars, then compare the sum with a third bar.
    const [k, i, j] = shuffle(rng, [0, 1, 2, 3]).slice(0, 3).sort((x, y) => values[x] - values[y])
    const together = values[i] + values[j]
    const answer = together - values[k]
    const total = values.reduce((sum, value) => sum + value, 0)
    const question =
      theme.verb === 'read by'
        ? `How many more books did ${theme.labels[i]} and ${theme.labels[j]} read together than ${theme.labels[k]}?`
        : `How many more ${theme.noun} chose ${theme.labels[i]} or ${theme.labels[j]} than ${theme.labels[k]}?`
    return {
      skill: 'Interpret data',
      visual,
      prompt: `${theme.intro} ${question}`,
      ...numberOptions(rng, answer, [together, together + values[k], total, answer + step, answer - step]),
      explanation: `First add: ${values[i]} + ${values[j]} = ${together}. Then compare with ${theme.labels[k]}: ${together} − ${values[k]} = ${answer}.`,
    }
  },
}

const patterns: MathGenerator = {
  key: 'patterns',
  strand: 'algebra',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    const steps = grade === 2 ? [[2, 3, 5, 10], [3, 4, 5, 25], [4, 5, 25, 50, 100]] : [[3, 4, 6], [6, 7, 8, 9, 25], [15, 25, 50, 100]]
    const step = pick(rng, steps[difficulty - 1])
    const descending = difficulty >= 2 && rng() < 0.5
    const start = descending ? randInt(rng, step * 6, Math.max(step * 8, grade === 2 ? 200 : 900)) : randInt(rng, 1, grade === 2 ? 100 : 300)
    const terms = Array.from({ length: 5 }, (_, i) => start + (descending ? -1 : 1) * step * i)
    const missing = difficulty === 3 ? randInt(rng, 1, 3) : 4
    const answer = terms[missing]
    const shown = terms.map((term, i) => (i === missing ? '___' : formatNumber(term))).slice(0, difficulty === 3 ? 5 : 4)
    const list = `${shown.join(', ')}${difficulty === 3 ? '' : ', ___'}`
    const name = pick(rng, NAMES)
    const item = pick(rng, ITEMS)
    return {
      skill: 'Number patterns',
      prompt: descending
        ? `A store sells the same number of ${item} every day. These numbers show how many ${item} are left at the end of each day:  ${list}. What number is missing?`
        : `${name} adds the same number of ${item} to a collection every week. These numbers show how many ${item} ${name} has each week:  ${list}. What number is missing?`,
      ...numberOptions(rng, answer, [answer + step, answer - step, answer + 1, answer + (descending ? step : -step) * 2]),
      explanation: `The pattern ${descending ? 'subtracts' : 'adds'} ${step} each time, so the missing number is ${formatNumber(answer)}.`,
    }
  },
}

const missingNumber: MathGenerator = {
  key: 'missing-number',
  strand: 'algebra',
  grades: [2, 3],
  make(rng, difficulty, grade) {
    const [name, other] = shuffle(rng, NAMES).slice(0, 2)
    const item = pick(rng, ITEMS)
    if (grade === 3) {
      const a = randInt(rng, 2, 9)
      const b = randInt(rng, 2, 9)
      if (difficulty === 1) {
        return {
          skill: 'Unknown factor',
          prompt: `${name} has ${a * b} crayons and puts ${a} crayons in each box. How many boxes does ${name} fill?  ${a} × ___ = ${a * b}`,
          ...numberOptions(rng, b, [a * b - a, a, b + 1, b - 1]),
          explanation: `${a} × ${b} = ${a * b}, so the missing number is ${b}.`,
        }
      }
      if (difficulty === 2) {
        return {
          skill: 'Unknown in division',
          prompt: `${name} shared some cookies equally among ${a} friends. Each friend got ${b} cookies. How many cookies did ${name} share?  ___ ÷ ${a} = ${b}`,
          ...numberOptions(rng, a * b, [a + b, b - a > 0 ? b - a : a * b + a, a * b - b]),
          explanation: `Division undoes multiplication. ${a} × ${b} = ${a * b}, so ${a * b} ÷ ${a} = ${b}.`,
        }
      }
      const pairs: [number, number, number][] = [[2, 6, 3], [3, 4, 2], [4, 6, 3], [2, 8, 4], [3, 6, 2], [4, 9, 6], [6, 4, 3], [8, 3, 4]]
      const [x, y, z] = pick(rng, pairs)
      const answer = (x * y) / z
      return {
        skill: 'Equal expressions',
        prompt: `${name} has ${x} bags with ${y} marbles in each bag. ${other} has the same number of marbles in ${z} bags, with the same number in each bag. How many marbles are in each of ${other}’s bags?  ${x} × ${y} = ${z} × ___`,
        ...numberOptions(rng, answer, [x * y, x * y - z, y, answer + 1]),
        explanation: `${x} × ${y} = ${x * y}. ${z} × ${answer} is also ${x * y}, so both sides are equal.`,
      }
    }
    if (difficulty === 1) {
      const a = randInt(rng, 6, 15)
      const b = randInt(rng, 5, 12)
      return {
        skill: 'Unknown addend',
        prompt: `${name} had some ${item}. Then ${name} got ${a} more. Now ${name} has ${a + b} ${item}. How many ${item} did ${name} have at first?  ___ + ${a} = ${a + b}`,
        ...numberOptions(rng, b, [a + b + a, a, b + 1, b - 1]),
        explanation: `${a + b} − ${a} = ${b}, so ${b} + ${a} = ${a + b}.`,
      }
    }
    if (difficulty === 2) {
      const total = randInt(rng, 40, 99)
      const part = randInt(rng, 11, total - 11)
      const answer = total - part
      return {
        skill: 'Unknown in subtraction',
        prompt: `${name} had ${total} ${item} and gave some to friends. Now ${name} has ${part} ${item} left. How many ${item} did ${name} give away?  ${total} − ___ = ${part}`,
        ...numberOptions(rng, answer, [total + part, answer + 10, answer - 10, part]),
        explanation: `${total} − ${answer} = ${part}. You can check: ${part} + ${answer} = ${total}.`,
      }
    }
    const a = randInt(rng, 12, 30)
    const b = randInt(rng, 6, 15)
    const c = randInt(rng, 5, a + b - 2)
    const answer = a + b - c
    return {
      skill: 'Equal sign',
      prompt: `${name} has ${a} red ${item} and ${b} blue ${item}. ${other} has ${c} ${item}. How many more ${item} does ${other} need to have the same number as ${name}?  ${a} + ${b} = ${c} + ___`,
      ...numberOptions(rng, answer, [a + b, a + b + c, answer + 1, answer - 1]),
      explanation: `${a} + ${b} = ${a + b}. ${c} + ${answer} also equals ${a + b}, so the equal sign is true.`,
    }
  },
}

export const MATH_GENERATORS: MathGenerator[] = [
  placeValue,
  compareNumbers,
  evenOdd,
  rounding,
  fractions,
  wordProblems,
  equalGroups,
  multiplyDivide,
  tellingTime,
  money,
  geometry,
  barGraph,
  patterns,
  missingNumber,
]
