import { useMemo, useState } from 'react'
import Question from '../components/Question.jsx'
import { quiz } from '../data/questions.js'
import { getQuestionTopic, summarizeQuizResults } from '../utils/quiz.js'

const RING_R = 46
const RING_C = 2 * Math.PI * RING_R

export default function SecurityQuiz({ best, complete, saveScore }) {
  const [step, setStep] = useState(0)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [attempted, setAttempted] = useState(false)
  const [outcomes, setOutcomes] = useState({})

  const summary = useMemo(() => summarizeQuizResults(quiz, outcomes), [outcomes])

  if (step === quiz.length) {
    const pct = Math.round((score / quiz.length) * 100)
    const dashOffset = RING_C * (1 - score / quiz.length)

    return (
      <section className="panel">
        <h2 tabIndex={-1} ref={(el) => el?.focus()}>You scored {score} of {quiz.length}</h2>

        <div className="quiz-results-top">
          <div className="quiz-ring" aria-hidden="true">
            <svg viewBox="0 0 120 120" width="120" height="120">
              <circle className="quiz-ring-track" cx="60" cy="60" r={RING_R} />
              {score > 0 && (
                <circle
                  className="quiz-ring-fill"
                  cx="60"
                  cy="60"
                  r={RING_R}
                  strokeDasharray={RING_C}
                  strokeDashoffset={dashOffset}
                />
              )}
            </svg>
            <span className="quiz-ring-label">{pct}%</span>
          </div>

          <div className="quiz-stats">
            <p className="quiz-stat-line">
              <strong>First-attempt score:</strong> {score} of {quiz.length} (Best score: {best})
            </p>
            <p className="quiz-stat-line">
              <strong>Total correct answers:</strong> {summary.totalCorrect} of {quiz.length}
            </p>
            <div className="quiz-outcome-pills">
              <span className="quiz-pill quiz-pill-first">First attempt: {summary.firstCount}</span>
              <span className="quiz-pill quiz-pill-retry">After retry: {summary.retryCount}</span>
              {summary.missedCount > 0 && (
                <span className="quiz-pill quiz-pill-missed">Missed: {summary.missedCount}</span>
              )}
            </div>
          </div>
        </div>

        <div className="quiz-topics" aria-label="Results by cybersecurity topic">
          <h3>Performance by Topic</h3>
          <div className="quiz-topic-list">
            {summary.topics.map((t) => (
              <div className="quiz-topic-row" key={t.topic}>
                <div className="quiz-topic-head">
                  <span className="quiz-topic-name">{t.topic}</span>
                  <span className={'quiz-topic-badge ' + (t.needsPractice ? 'is-review' : 'is-strong')}>
                    {t.needsPractice ? 'Needs practice' : 'Strong'}
                  </span>
                </div>
                <div className="quiz-topic-bar" aria-hidden="true">
                  <div
                    className="quiz-topic-bar-first"
                    style={{ width: `${(t.first / t.total) * 100}%` }}
                  />
                  <div
                    className="quiz-topic-bar-retry"
                    style={{ width: `${(t.retry / t.total) * 100}%` }}
                  />
                </div>
                <div className="quiz-topic-meta">
                  <span>{t.first}/{t.total} first attempt</span>
                  <span>{t.correct}/{t.total} total correct</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="quiz-practice-note" role="status">
          {summary.reviewTopics.length > 0
            ? `Suggested topics to review: ${summary.reviewTopics.join(', ')}.`
            : 'All topics were answered correctly on the first attempt.'}
        </p>

        <p>The score counts first attempts. Any question you get right, even on a retry, counts toward progress.</p>
        <button
          type="button"
          onClick={() => {
            setStep(0)
            setScore(0)
            setAnswered(false)
            setAttempted(false)
            setOutcomes({})
          }}
        >
          Restart quiz
        </button>
      </section>
    )
  }

  const item = quiz[step]
  const topic = getQuestionTopic(item)
  const completedCount = step + (answered ? 1 : 0)

  const answer = (ok) => {
    // Only the first attempt at a question counts toward the score.
    const points = score + (!attempted && ok ? 1 : 0)
    setScore(points)
    setAttempted(true)
    setAnswered(true)
    setOutcomes((prev) => ({
      ...prev,
      [item.id]: ok ? (!attempted ? 'first' : 'retry') : 'missed',
    }))
    if (ok) complete(item.id)
    if (step === quiz.length - 1) saveScore(points)
  }

  const next = () => {
    setStep(step + 1)
    setAnswered(false)
    setAttempted(false)
  }

  return (
    <>
      <div className="quiz-hud">
        <div className="quiz-hud-row">
          <span>Question {step + 1} of {quiz.length} · <strong>{topic}</strong></span>
          <span>Score: {score}</span>
        </div>
        <progress value={completedCount} max={quiz.length} aria-label="Quiz progress" />
        <ol className="quiz-steps" aria-label="Quiz question tracker">
          {quiz.map((q, i) => {
            const state = outcomes[q.id]
            const isCurrent = i === step
            const statusClass = state
              ? `is-${state}`
              : isCurrent
                ? 'is-current'
                : 'is-upcoming'
            const stateText = state === 'first'
              ? 'solved on first attempt'
              : state === 'retry'
                ? 'solved after retry'
                : state === 'missed'
                  ? 'incorrect'
                  : isCurrent
                    ? 'current question'
                    : 'remaining'
            return (
              <li
                key={q.id}
                className={`quiz-step ${statusClass}${isCurrent ? ' is-active' : ''}`}
                aria-current={isCurrent ? 'step' : undefined}
                title={`Question ${i + 1}: ${stateText}`}
              >
                <span aria-hidden="true">
                  {state === 'first' ? `${i + 1}✓` : state === 'retry' ? `${i + 1}↻` : state === 'missed' ? `${i + 1}✗` : i + 1}
                </span>
                <span className="sr-only">Question {i + 1}: {stateText}</span>
              </li>
            )
          })}
        </ol>
        <div className="quiz-legend" aria-hidden="true">
          <span className="quiz-legend-item is-first">✓ First attempt</span>
          <span className="quiz-legend-item is-retry">↻ After retry</span>
          <span className="quiz-legend-item is-current">Current</span>
        </div>
      </div>

      <Question key={item.id} item={item} onAnswer={answer} onRetry={() => setAnswered(false)} autoFocus={step > 0} />
      {answered && (
        <button type="button" onClick={next}>
          {step === quiz.length - 1 ? 'See results' : 'Next question'}
        </button>
      )}
    </>
  )
}

