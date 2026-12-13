import { choicesNeeded, type Question } from '../data/types'
import { QuestionVisual } from './QuestionVisual'

type Props = {
  question: Question
  /** Selected choices; single-answer items hold at most one. */
  selected: readonly string[]
  onSelect: (option: string) => void
  eliminated?: ReadonlySet<string>
  onToggleEliminate?: (option: string) => void
  reveal?: boolean
}

const COUNT_WORDS = ['', 'ONE', 'TWO', 'THREE']

export function QuestionCard({ question, selected, onSelect, eliminated, onToggleEliminate, reveal = false }: Props) {
  const needed = choicesNeeded(question)
  const multi = needed > 1
  const correctChoices = question.answers ?? [question.answer]
  return (
    <div className={`question-card ${question.passage ? 'with-passage' : ''}`}>
      {question.passage && (
        <article className="passage" aria-label={`Passage: ${question.passage.title}`}>
          <p className="passage-genre">{question.passage.genre}</p>
          <h3>{question.passage.title}</h3>
          {question.passage.paragraphs.map((paragraph, i) =>
            paragraph.startsWith('## ') ? <h4 key={i}>{paragraph.slice(3)}</h4> : <p key={i}>{paragraph}</p>,
          )}
        </article>
      )}
      <div className="question-body">
        {question.visual && (
          <div className="visual-frame">
            <QuestionVisual visual={question.visual} />
          </div>
        )}
        <h2 className="question-prompt">{question.prompt}</h2>
        {multi && (
          <p className="choose-hint">
            Choose <strong>{COUNT_WORDS[needed] ?? needed}</strong> answers. ({selected.length} of {needed} chosen)
          </p>
        )}
        <div className="answer-list" role={multi ? 'group' : 'radiogroup'} aria-label="Answer choices">
          {question.options.map((option, index) => {
            const isSelected = selected.includes(option)
            const isEliminated = eliminated?.has(option) ?? false
            const isCorrect = reveal && correctChoices.includes(option)
            const isWrong = reveal && isSelected && !correctChoices.includes(option)
            const classes = ['answer-option', isSelected && 'chosen', isEliminated && 'eliminated', isCorrect && 'correct', isWrong && 'incorrect']
            return (
              <div className="answer-row" key={option}>
                <button
                  type="button"
                  role={multi ? 'checkbox' : 'radio'}
                  aria-checked={isSelected}
                  className={[...classes, multi && 'multi'].filter(Boolean).join(' ')}
                  disabled={reveal}
                  onClick={() => onSelect(option)}
                >
                  <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                  <span className="option-text">{option}</span>
                  {isCorrect && <span className="answer-mark" aria-label="Correct answer">✓</span>}
                  {isWrong && <span className="answer-mark" aria-label="Your answer">✕</span>}
                </button>
                {onToggleEliminate && !reveal && (
                  <button
                    type="button"
                    className={`eliminate-button ${isEliminated ? 'active' : ''}`}
                    aria-pressed={isEliminated}
                    aria-label={`${isEliminated ? 'Restore' : 'Cross out'} choice ${String.fromCharCode(65 + index)}`}
                    title={isEliminated ? 'Restore this choice' : 'Cross out this choice'}
                    onClick={() => onToggleEliminate(option)}
                  >
                    {isEliminated ? '↺' : 'ⓧ'}
                  </button>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
