import { useEffect, useRef, useState } from 'react'
import type { Difficulty, Grade, MapGoal, Question, Strand, Subject } from '../data/types'
import { choicesNeeded, isCorrectSelection, joinChoices, strandName } from '../data/types'
import {
  START_DIFFICULTY,
  TEST_LENGTH,
  buildStrandPlan,
  createQuestion,
  nextDifficulty,
  scoreResponses,
  type BenchmarkResult,
  type Response,
  type TestConfig,
} from '../lib/benchmark'
import { MAP_LENGTH, buildMapPlan, createMapQuestion, difficultyFor, estimateRit, mapGoalName, scoreMapResponses } from '../lib/map'
import { canSpeak, questionToSpeech, speak, stopSpeaking } from '../lib/speech'
import { QuestionCard } from './QuestionCard'

type Props = {
  grade: Grade
  subject: Subject
  config: TestConfig
  onFinish: (result: BenchmarkResult) => void
  onExit: () => void
}

type Entry = { question: Question; selected: string[]; eliminated: Set<string>; seconds: number }

type SessionState = {
  plan: (Strand | MapGoal)[]
  usedIds: Set<string>
  /** Difficulty of the newest question; changing an earlier answer later does not re-route the test. */
  difficulty: Difficulty
  entries: Entry[]
}

const newEntry = (question: Question): Entry => ({ question, selected: [], eliminated: new Set(), seconds: 0 })

const isAnswered = (entry: Entry) => entry.selected.length === choicesNeeded(entry.question)

/** Shows the chosen options in the order they were listed. */
const describeSelection = (entry: Entry) => joinChoices(entry.question.options.filter((option) => entry.selected.includes(option)))

function testLength(subject: Subject, config: TestConfig): number {
  return config.mode === 'map' ? MAP_LENGTH[subject][config.length] : TEST_LENGTH[subject]
}

function makeQuestion(grade: Grade, subject: Subject, config: TestConfig, target: Strand | MapGoal, difficulty: Difficulty, usedIds: ReadonlySet<string>): Question {
  return config.mode === 'map'
    ? createMapQuestion(grade, subject, target as MapGoal, difficulty, usedIds, Math.random)
    : createQuestion(grade, subject, target as Strand, difficulty, usedIds, Math.random)
}

function startSession(grade: Grade, subject: Subject, config: TestConfig): SessionState {
  const length = testLength(subject, config)
  const plan = config.mode === 'map' ? buildMapPlan(subject, length, Math.random) : buildStrandPlan(subject, grade, length, Math.random)
  const question = makeQuestion(grade, subject, config, plan[0], START_DIFFICULTY, new Set())
  return { plan, usedIds: new Set([question.id]), difficulty: START_DIFFICULTY, entries: [newEntry(question)] }
}

function formatClock(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
  return `${minutes}:${String(totalSeconds % 60).padStart(2, '0')}`
}

export function TestSession({ grade, subject, config, onFinish, onExit }: Props) {
  const [session, setSession] = useState(() => startSession(grade, subject, config))
  const [index, setIndex] = useState(0)
  const [confirmingExit, setConfirmingExit] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const startedAt = useRef(0)
  const questionStartedAt = useRef(0)
  const headingRef = useRef<HTMLDivElement>(null)

  const total = testLength(subject, config)
  const isMap = config.mode === 'map'
  const number = index + 1
  const { question, selected, eliminated } = session.entries[index]
  const answeredCount = session.entries.filter(isAnswered).length
  const ready = isAnswered(session.entries[index])

  useEffect(() => {
    startedAt.current = Date.now()
    const timer = window.setInterval(() => setElapsed(Math.floor((Date.now() - startedAt.current) / 1000)), 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    questionStartedAt.current = Date.now()
    headingRef.current?.focus()
    return stopSpeaking
  }, [index])

  function updateCurrent(change: (entry: Entry) => Partial<Entry>) {
    setSession((current) => ({
      ...current,
      entries: current.entries.map((entry, i) => (i === index ? { ...entry, ...change(entry) } : entry)),
    }))
  }

  function choose(option: string) {
    updateCurrent((entry) => {
      const nextEliminated = new Set(entry.eliminated)
      nextEliminated.delete(option)
      if (choicesNeeded(entry.question) === 1) return { selected: [option], eliminated: nextEliminated }
      // Multi-select: toggle, ignoring extra picks once enough are chosen.
      if (entry.selected.includes(option)) return { selected: entry.selected.filter((choice) => choice !== option) }
      if (entry.selected.length >= choicesNeeded(entry.question)) return {}
      return { selected: [...entry.selected, option], eliminated: nextEliminated }
    })
  }

  function toggleEliminate(option: string) {
    updateCurrent((entry) => {
      const nextEliminated = new Set(entry.eliminated)
      if (nextEliminated.has(option)) nextEliminated.delete(option)
      else nextEliminated.add(option)
      return { eliminated: nextEliminated, selected: entry.selected.filter((choice) => choice !== option) }
    })
  }

  /** Adds time spent on the current question, since a student may visit it more than once. */
  function entriesWithTime(): Entry[] {
    const spent = Math.round((Date.now() - questionStartedAt.current) / 1000)
    return session.entries.map((entry, i) => (i === index ? { ...entry, seconds: entry.seconds + spent } : entry))
  }

  function goBack() {
    if (index === 0 || isMap) return
    setSession({ ...session, entries: entriesWithTime() })
    setIndex(index - 1)
  }

  function submit() {
    if (!ready) return
    const entries = entriesWithTime()
    if (index + 1 >= total) {
      stopSpeaking()
      const responses: Response[] = entries.map((entry) => ({
        question: entry.question,
        selected: describeSelection(entry),
        correct: isCorrectSelection(entry.question, entry.selected),
        seconds: entry.seconds,
      }))
      onFinish(config.mode === 'map' ? scoreMapResponses(grade, subject, responses, config.length) : scoreResponses(grade, subject, responses))
      return
    }
    if (index + 1 < entries.length) {
      setSession({ ...session, entries })
    } else {
      const difficulty = isMap
        ? difficultyFor(subject, grade, estimateRit(subject, grade, entries.map((e) => ({ difficulty: e.question.difficulty, correct: isCorrectSelection(e.question, e.selected) }))).rit)
        : nextDifficulty(session.difficulty, isCorrectSelection(question, selected))
      const nextQuestion = makeQuestion(grade, subject, config, session.plan[entries.length], difficulty, session.usedIds)
      setSession({
        ...session,
        difficulty,
        entries: [...entries, newEntry(nextQuestion)],
        usedIds: new Set([...session.usedIds, nextQuestion.id]),
      })
    }
    setIndex(index + 1)
  }

  // Keyboard shortcuts: A–E or 1–5 to choose, Enter to submit. Re-bound each render so handlers see fresh state.
  useEffect(() => {
    if (confirmingExit) return
    function onKey(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (target && ['INPUT', 'TEXTAREA'].includes(target.tagName)) return
      const key = event.key.toLowerCase()
      const optionIndex = 'abcde'.indexOf(key) >= 0 ? 'abcde'.indexOf(key) : '12345'.indexOf(key)
      if (key.length === 1 && optionIndex >= 0 && optionIndex < question.options.length) {
        choose(question.options[optionIndex])
      } else if (key === 'enter' && target?.tagName !== 'BUTTON') {
        submit()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <section className="test-shell" aria-label={`${subject} ${isMap ? 'MAP Growth practice' : 'benchmark'} test`}>
      <header className="test-header">
        <div className="test-title">
          <span className={`mini-subject-icon ${subject}`} aria-hidden="true">{subject === 'math' ? '＋' : 'Aa'}</span>
          <div>
            <strong>Grade {grade} {subject === 'math' ? 'Math' : 'Reading'} {isMap ? 'MAP Growth Practice' : 'Benchmark'}</strong>
            <span>{question.mapGoal ? mapGoalName(question.mapGoal) : strandName(question.strand)}</span>
          </div>
        </div>
        <div className="test-meta">
          <span className="timer" aria-label={`Time elapsed ${formatClock(elapsed)}`}>⏱ {formatClock(elapsed)}</span>
          <button type="button" className="ghost-button" onClick={() => setConfirmingExit(true)}>
            Exit test
          </button>
        </div>
      </header>

      <div className="test-progress">
        <div className="progress-label">
          Question <strong>{number}</strong> of {total}
        </div>
        <div className="progress-bar" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={answeredCount}>
          <span style={{ width: `${(answeredCount / total) * 100}%` }} />
        </div>
      </div>

      <div className="toolbar" role="toolbar" aria-label="Test tools">
        {subject === 'math' && canSpeak() && (
          <button type="button" className="tool-button" onClick={() => speak(questionToSpeech(question))}>
            <span aria-hidden="true">🔊</span> Read aloud
          </button>
        )}
        <span className="tool-hint">Tip: use ⓧ to cross out answers you know are wrong.</span>
      </div>

      <div className="test-question" ref={headingRef} tabIndex={-1}>
        <QuestionCard
          key={question.id}
          question={question}
          selected={selected}
          onSelect={choose}
          eliminated={eliminated}
          onToggleEliminate={toggleEliminate}
        />
      </div>

      <footer className="test-footer">
        {isMap ? (
          <span className="footer-note">Like MAP Growth, you can’t go back. Check your answer before you press Next.</span>
        ) : (
          <>
            <button type="button" className="ghost-button" disabled={index === 0} onClick={goBack}>
              <span aria-hidden="true">←</span> Back
            </button>
            <span className="footer-note">You can go back to check or change an answer before you finish.</span>
          </>
        )}
        <button type="button" className="primary-button" disabled={!ready} onClick={submit}>
          {number === total ? 'Finish test' : 'Next'} <span aria-hidden="true">→</span>
        </button>
      </footer>

      {confirmingExit && (
        <div className="dialog-backdrop" role="presentation">
          <div className="dialog" role="alertdialog" aria-modal="true" aria-labelledby="exit-title">
            <h2 id="exit-title">Leave this test?</h2>
            <p>Your answers so far will not be saved.</p>
            <div className="dialog-actions">
              <button type="button" className="ghost-button" onClick={() => setConfirmingExit(false)} autoFocus>
                Keep going
              </button>
              <button
                type="button"
                className="danger-button"
                onClick={() => {
                  stopSpeaking()
                  onExit()
                }}
              >
                Exit test
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
