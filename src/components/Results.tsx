import type { Strand } from '../data/types'
import type { BenchmarkResult } from '../lib/benchmark'

type Props = {
  result: BenchmarkResult
  onPractice: (strand: Strand) => void
  onRetake: () => void
  onHome: () => void
}

const BAND_COPY: Record<BenchmarkResult['band'], string> = {
  'Above benchmark': 'Excellent work! You handled the hardest questions with confidence.',
  'At benchmark': 'Nice job! You are right where you should be. Keep practicing to stretch even further.',
  'Approaching benchmark': 'You are getting close! A little practice on the skills below will help a lot.',
  'Below benchmark': 'Everyone starts somewhere. Practicing one skill at a time will help you grow.',
}

function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  return minutes > 0 ? `${minutes} min ${seconds % 60} sec` : `${seconds} sec`
}

function ordinal(n: number) {
  const suffix = n % 100 >= 11 && n % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[n % 10] ?? 'th'
  return `${n}${suffix}`
}

export function Results({ result, onPractice, onRetake, onHome }: Props) {
  const weakest = [...result.strands].filter((s) => s.total > 0).sort((a, b) => a.correct / a.total - b.correct / b.total)[0]
  const bandClass = result.band.split(' ')[0].toLowerCase()
  const map = result.map

  return (
    <section className="results" aria-labelledby="results-title">
      <div className="results-hero">
        <div className={`score-ring band-${bandClass}`} style={{ ['--score' as string]: result.score }} aria-hidden="true">
          <span>{map ? map.rit : result.score}</span>
        </div>
        <div>
          <p className="eyebrow">
            GRADE {result.grade} {result.subject.toUpperCase()} {map ? `MAP GROWTH PRACTICE (${map.length.toUpperCase()})` : 'BENCHMARK'} · PRACTICE RESULTS
          </p>
          <h1 id="results-title" className={`band-title band-${bandClass}`}>{map ? `${map.achievement} achievement` : result.band}</h1>
          {map ? (
            <p className="results-copy">
              Estimated RIT <strong>{map.rit}</strong> (range {map.low}–{map.high}), about the <strong>{ordinal(map.percentile)} percentile</strong> compared
              with grade {result.grade} students in winter (average RIT {map.normMean}). {BAND_COPY[result.band]}
            </p>
          ) : (
            <p className="results-copy">{BAND_COPY[result.band]}</p>
          )}
          <div className="results-stats">
            <span><strong>{result.correct}</strong> of {result.total} correct</span>
            <span><strong>{formatDuration(result.seconds)}</strong> total time</span>
          </div>
        </div>
      </div>

      <div className="results-grid">
        <div className="panel">
          <h2>Skills report</h2>
          <p className="panel-sub">How you did in each {map ? 'MAP Growth goal area' : 'Virginia SOL reporting category'}</p>
          <ul className="strand-list">
            {result.strands.map((strand) => (
              <li key={strand.id}>
                <div className="strand-top">
                  <span>{strand.name}</span>
                  <span className={`level level-${strand.level.split(' ')[0].toLowerCase()}`}>{strand.total === 0 ? '—' : strand.level}</span>
                </div>
                <div className="strand-bar">
                  <span style={{ width: `${strand.total === 0 ? 0 : (strand.correct / strand.total) * 100}%` }} />
                </div>
                <div className="strand-bottom">
                  <span>{strand.correct}/{strand.total} correct</span>
                  <button type="button" className="link-button" onClick={() => onPractice(strand.strand)}>
                    Practice this →
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="results-actions">
            {weakest && (
              <button type="button" className="primary-button" onClick={() => onPractice(weakest.strand)}>
                Practice {weakest.name} <span aria-hidden="true">→</span>
              </button>
            )}
            <button type="button" className="ghost-button" onClick={onRetake}>Take another test</button>
            <button type="button" className="ghost-button" onClick={onHome}>Home</button>
          </div>
        </div>

        <div className="panel">
          <h2>Review your answers</h2>
          <p className="panel-sub">Tap a question to see the answer and why.</p>
          <ol className="review-list">
            {result.responses.map((response, index) => (
              <li key={response.question.id + index}>
                <details>
                  <summary>
                    <span className={`review-mark ${response.correct ? 'right' : 'wrong'}`} aria-label={response.correct ? 'Correct' : 'Incorrect'}>
                      {response.correct ? '✓' : '✕'}
                    </span>
                    <span className="review-number">{index + 1}.</span>
                    <span className="review-prompt">{response.question.prompt}</span>
                    <span className="review-level" title="Question difficulty">{'●'.repeat(response.question.difficulty)}{'○'.repeat(3 - response.question.difficulty)}</span>
                  </summary>
                  <div className="review-detail">
                    {response.question.passage && <p className="review-passage">From “{response.question.passage.title}”</p>}
                    <p><span>Your answer:</span> {response.selected}</p>
                    {!response.correct && <p><span>Correct answer:</span> {response.question.answer}</p>}
                    <p className="review-explain">{response.question.explanation}</p>
                  </div>
                </details>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <p className="disclaimer">
        {map
          ? 'This RIT is a practice estimate based on which questions you answered correctly and how hard they were, compared with NWEA 2025 winter norms. Practice questions are not calibrated by NWEA, so it is not an official MAP Growth score.'
          : 'This score is a practice estimate based on how many questions you answered and how hard they were. It is not an official FCPS, MAP, i-Ready, or SOL score.'}
      </p>
    </section>
  )
}
