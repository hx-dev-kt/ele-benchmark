import { useState } from 'react'
import type { Grade, Strand, Subject } from '../data/types'
import { TEST_LENGTH, type TestConfig } from '../lib/benchmark'
import type { HistoryEntry } from '../lib/history'
import { MAP_LENGTH, MAP_MINUTES } from '../lib/map'

type Mode = TestConfig['mode']

const HISTORY_PREVIEW = 20

type Props = {
  grade: Grade
  mode: Mode
  history: HistoryEntry[]
  /** Ids of history entries whose full results are saved and can be reopened. */
  savedIds: Set<string>
  onGradeChange: (grade: Grade) => void
  onModeChange: (mode: Mode) => void
  onStartTest: (subject: Subject, config: TestConfig) => void
  onPractice: (subject: Subject, strand: Strand | 'mixed') => void
  onOpenResult: (id: string) => void
  onClearHistory: () => void
}

const SUBJECTS: { id: Subject; title: string; icon: string; blurb: Record<Grade, string> }[] = [
  {
    id: 'math',
    title: 'Math',
    icon: '＋',
    blurb: {
      2: 'Place value, adding and subtracting to 100, time, money, fractions, graphs, and patterns.',
      3: 'Place value to 100,000, multiplication and division, fractions, time, perimeter, area, and graphs.',
    },
  },
  {
    id: 'reading',
    title: 'Reading',
    icon: 'Aa',
    blurb: {
      2: 'Short stories and nonfiction passages, word parts, vowel sounds, and vocabulary.',
      3: 'Fiction and nonfiction passages, main idea, theme, prefixes and suffixes, and context clues.',
    },
  },
]

const MODES: { id: Mode; label: string }[] = [
  { id: 'sol', label: 'SOL benchmark' },
  { id: 'map', label: 'MAP Growth' },
]

const OFFICIAL_LINKS = [
  { label: 'Virginia SOL released test items (TestNav)', href: 'https://download.pearsonaccessnext.com/virginia/va-releasedtest.html?links=1' },
  { label: 'VDOE SOL practice items', href: 'https://www.doe.virginia.gov/teaching-learning-assessment/student-assessment/sol-practice-items-all-subjects' },
  { label: 'FCPS screening, growth & diagnostic tests', href: 'https://www.fcps.edu/academic-screening-growth-and-diagnostic-tests' },
]

export function Home({ grade, mode, history, savedIds, onGradeChange, onModeChange, onStartTest, onPractice, onOpenResult, onClearHistory }: Props) {
  const gradeHistory = history.filter((entry) => entry.grade === grade)
  const [showAll, setShowAll] = useState(false)
  const shownHistory = showAll ? gradeHistory : gradeHistory.slice(0, HISTORY_PREVIEW)
  const isMap = mode === 'map'
  return (
    <>
      <section className="welcome-row">
        <div>
          <p className="eyebrow">{isMap ? 'MAP GROWTH–STYLE PRACTICE · WINTER NORMS' : 'VIRGINIA SOL–ALIGNED PRACTICE'}</p>
          <h1>
            Get ready for your <span>{isMap ? 'MAP Growth test.' : 'benchmark test.'}</span>
          </h1>
          <p className="welcome-copy">
            {isMap
              ? 'Like MAP Growth, each answer updates your estimated RIT score and the next question is picked to match it. Your results are compared with NWEA winter norms for your grade.'
              : 'The benchmark adapts like a real computer test: answer correctly and questions get harder, miss one and they get easier.'}
          </p>
        </div>
        <div className="welcome-controls">
          <div className="mode-picker" role="radiogroup" aria-label="Choose test style">
            {MODES.map((option) => (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={mode === option.id}
                className={`mode-button ${mode === option.id ? 'selected' : ''}`}
                onClick={() => onModeChange(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
          <div className="grade-picker" role="radiogroup" aria-label="Choose grade">
            <span className="grade-label">I’m in grade</span>
            {([2, 3] as const).map((option) => (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={grade === option}
                className={`grade-button ${grade === option ? 'selected' : ''}`}
                onClick={() => onGradeChange(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="subject-grid">
        {SUBJECTS.map((subject) => (
          <article key={subject.id} className={`subject-card ${subject.id}`}>
            <div className="subject-card-top">
              <span className={`subject-icon ${subject.id}`} aria-hidden="true">{subject.icon}</span>
              <div>
                <h2>Grade {grade} {subject.title}</h2>
                <p className="subject-meta">
                  {isMap
                    ? `${MAP_LENGTH[subject.id].full} questions · about ${MAP_MINUTES.full} minutes, or a ${MAP_LENGTH[subject.id].short}-question short test`
                    : `${TEST_LENGTH[subject.id]} questions · about ${subject.id === 'math' ? 20 : 25} minutes`}
                </p>
              </div>
            </div>
            <p className="subject-blurb">{subject.blurb[grade]}</p>
            <div className="subject-actions">
              {isMap ? (
                <>
                  <button type="button" className="primary-button" onClick={() => onStartTest(subject.id, { mode: 'map', length: 'full' })}>
                    Start full MAP test <span aria-hidden="true">→</span>
                  </button>
                  <button type="button" className="ghost-button" onClick={() => onStartTest(subject.id, { mode: 'map', length: 'short' })}>
                    Short test ({MAP_LENGTH[subject.id].short})
                  </button>
                </>
              ) : (
                <button type="button" className="primary-button" onClick={() => onStartTest(subject.id, { mode: 'sol' })}>
                  Start benchmark <span aria-hidden="true">→</span>
                </button>
              )}
              <button type="button" className="ghost-button" onClick={() => onPractice(subject.id, 'mixed')}>
                Skill practice
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="home-grid">
        <section className="panel" aria-labelledby="history-title">
          <div className="panel-title-row">
            <h2 id="history-title">My benchmark history</h2>
            {gradeHistory.length > 0 && (
              <button type="button" className="link-button" onClick={onClearHistory}>Clear</button>
            )}
          </div>
          {gradeHistory.length === 0 ? (
            <p className="panel-sub">Take a benchmark and your scores will show up here so you can watch yourself grow. Scores are saved only on this device.</p>
          ) : (
            <>
              {gradeHistory.some((entry) => savedIds.has(entry.id)) && (
                <p className="panel-sub">Tap a test to see its full results again.</p>
              )}
              <ul className="history-list">
                {shownHistory.map((entry) => {
                  const subjectName = entry.subject === 'math' ? 'Math' : 'Reading'
                  const date = new Date(entry.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
                  const row = (
                    <>
                      <span className={`mini-subject-icon ${entry.subject}`} aria-hidden="true">{entry.subject === 'math' ? '＋' : 'Aa'}</span>
                      <span className="history-name">
                        {subjectName}{entry.mode === 'map' && ' · MAP'}
                        <small>{date}</small>
                      </span>
                      <span className="history-bar"><span style={{ width: `${entry.score}%` }} /></span>
                      {entry.mode === 'map' ? (
                        <span className="history-score" title={`Estimated RIT ${entry.rit}; bar shows winter percentile ${entry.score}`}>
                          {entry.rit}<small>RIT</small>
                        </span>
                      ) : (
                        <span className="history-score">{entry.score}</span>
                      )}
                      <span className={`history-band band-${entry.band.split(' ')[0].toLowerCase()}`}>{entry.band}</span>
                    </>
                  )
                  return (
                    <li key={entry.id}>
                      {savedIds.has(entry.id) ? (
                        <button
                          type="button"
                          className="history-row clickable"
                          onClick={() => onOpenResult(entry.id)}
                          aria-label={`View ${subjectName} results from ${date}`}
                        >
                          {row}
                        </button>
                      ) : (
                        <div className="history-row">{row}</div>
                      )}
                    </li>
                  )
                })}
              </ul>
              {gradeHistory.length > HISTORY_PREVIEW && (
                <button type="button" className="link-button" onClick={() => setShowAll(!showAll)}>
                  {showAll ? 'Show fewer' : `Show all ${gradeHistory.length}`}
                </button>
              )}
            </>
          )}
        </section>

        <section className="panel" aria-labelledby="resources-title">
          <h2 id="resources-title">Official practice</h2>
          <p className="panel-sub">Try the real test format with released Virginia items.</p>
          <ul className="resource-list">
            {OFFICIAL_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="how-it-works">
            <h3>How the benchmark works</h3>
            <ul>
              <li>One question at a time — no going back, just like computer-adaptive tests.</li>
              <li>No hints during the test. You’ll see every answer explained at the end.</li>
              <li>Use <strong>ⓧ</strong> to cross out choices and <strong>🔊</strong> to hear math questions.</li>
              <li>Keyboard: press A–{isMap ? 'E' : 'D'} to choose, Enter for next.</li>
              {isMap && (
                <>
                  <li>MAP mode has its own MAP-style questions, including “choose TWO” items, number lines, and tables.</li>
                  <li>MAP mode has no Back button and no timer limit, like the real test. Your RIT is an estimate from practice items, not an official NWEA score.</li>
                </>
              )}
            </ul>
          </div>
        </section>
      </div>
    </>
  )
}
