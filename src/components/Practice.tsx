import { useState } from 'react'
import { STRANDS, strandName, type Difficulty, type Grade, type Question, type Strand, type Subject } from '../data/types'
import { READING_QUESTIONS } from '../data/reading'
import { createQuestion, nextDifficulty, strandsFor } from '../lib/benchmark'
import { pick } from '../lib/random'
import { canSpeak, questionToSpeech, speak } from '../lib/speech'
import { QuestionCard } from './QuestionCard'

export const PRACTICE_LENGTH = 10

type Props = {
  grade: Grade
  subject: Subject
  strand: Strand | 'mixed'
  onChangeStrand: (strand: Strand | 'mixed') => void
  onExit: () => void
}

function makeQuestion(grade: Grade, subject: Subject, strand: Strand | 'mixed', difficulty: Difficulty, used: Set<string>): Question {
  const target = strand === 'mixed' ? pick(Math.random, strandsFor(subject, grade)) : strand
  return createQuestion(grade, subject, target, difficulty, used, Math.random)
}

export function Practice({ grade, subject, strand, onChangeStrand, onExit }: Props) {
  const [difficulty, setDifficulty] = useState<Difficulty>(1)
  const [used, setUsed] = useState<Set<string>>(() => new Set())
  const [question, setQuestion] = useState(() => makeQuestion(grade, subject, strand, 1, new Set()))
  const [selected, setSelected] = useState<string | null>(null)
  const [checked, setChecked] = useState(false)
  const [count, setCount] = useState(1)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const isCorrect = selected === question.answer

  function check() {
    if (!selected || checked) return
    if (isCorrect) setScore((s) => s + 1)
    setChecked(true)
  }

  function next() {
    if (count >= PRACTICE_LENGTH) {
      setDone(true)
      return
    }
    const nextLevel = nextDifficulty(difficulty, isCorrect)
    const nextUsed = new Set([...used, question.id])
    // Once every reading item has been seen, start reusing them.
    const pool = subject === 'reading' && nextUsed.size >= READING_QUESTIONS[grade].length ? new Set<string>([question.id]) : nextUsed
    setDifficulty(nextLevel)
    setUsed(pool)
    setQuestion(makeQuestion(grade, subject, strand, nextLevel, pool))
    setSelected(null)
    setChecked(false)
    setCount((c) => c + 1)
  }

  function restart() {
    const fresh = makeQuestion(grade, subject, strand, 1, new Set())
    setDifficulty(1)
    setUsed(new Set())
    setQuestion(fresh)
    setSelected(null)
    setChecked(false)
    setCount(1)
    setScore(0)
    setDone(false)
  }

  return (
    <section className="practice-shell" aria-label="Skill practice">
      <header className="practice-header">
        <div>
          <p className="eyebrow">SKILL PRACTICE · GRADE {grade} {subject.toUpperCase()}</p>
          <h1>{strand === 'mixed' ? 'Mixed review' : strandName(strand)}</h1>
        </div>
        <button type="button" className="ghost-button" onClick={onExit}>← Home</button>
      </header>

      <div className="chip-row" role="group" aria-label="Choose a skill">
        {(['mixed', ...STRANDS[subject].map((s) => s.id)] as const).map((id) => (
          <button
            key={id}
            type="button"
            className={`chip ${strand === id ? 'active' : ''}`}
            aria-pressed={strand === id}
            onClick={() => onChangeStrand(id)}
          >
            {id === 'mixed' ? 'Mixed' : strandName(id)}
          </button>
        ))}
      </div>

      <div className="panel practice-panel">
        {done ? (
          <div className="completion-view" aria-live="polite">
            <div className="completion-illustration" aria-hidden="true">{score >= 8 ? '🎉' : '🌟'}</div>
            <p className="eyebrow">PRACTICE COMPLETE</p>
            <h2>{score >= 8 ? 'Amazing work!' : score >= 5 ? 'Nice progress!' : 'Keep going — you’re learning!'}</h2>
            <p className="completion-copy">You got <strong>{score} out of {PRACTICE_LENGTH}</strong> right.</p>
            <div className="dialog-actions">
              <button type="button" className="primary-button" onClick={restart}>Practice again ↻</button>
              <button type="button" className="ghost-button" onClick={onExit}>Home</button>
            </div>
          </div>
        ) : (
          <>
            <div className="practice-topline">
              <span className="skill-tag">{question.skill}</span>
              <span className="practice-count">
                {count} / {PRACTICE_LENGTH} · <span className="score-pill">⭐ {score}</span>
              </span>
              {subject === 'math' && canSpeak() && (
                <button type="button" className="tool-button" onClick={() => speak(questionToSpeech(question))}>
                  <span aria-hidden="true">🔊</span> Read aloud
                </button>
              )}
            </div>
            <QuestionCard key={question.id + count} question={question} selected={selected ? [selected] : []} onSelect={setSelected} reveal={checked} />
            {checked && (
              <div className={`feedback ${isCorrect ? 'feedback-correct' : 'feedback-try'}`} role="status">
                <span className="feedback-icon" aria-hidden="true">{isCorrect ? '✓' : '↗'}</span>
                <p><strong>{isCorrect ? 'That’s right!' : 'Good try!'}</strong> {question.explanation}</p>
              </div>
            )}
            <div className="practice-footer">
              {!checked ? (
                <button type="button" className="primary-button" disabled={!selected} onClick={check}>
                  Check answer <span aria-hidden="true">→</span>
                </button>
              ) : (
                <button type="button" className="primary-button" onClick={next}>
                  {count >= PRACTICE_LENGTH ? 'See my results' : 'Next question'} <span aria-hidden="true">→</span>
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
