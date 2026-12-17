import { useState } from 'react'
import Question from '../components/Question.jsx'
import { quiz } from '../data/questions.js'
export default function SecurityQuiz({ best, complete, saveScore }) {
  const [step, setStep] = useState(0)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [attempted, setAttempted] = useState(false)
  if (step === quiz.length) return (
    <section className="panel">
      <h2 tabIndex={-1} ref={(el) => el?.focus()}>You scored {score} of {quiz.length}</h2>
      <p>Best score: {best}. The score counts first attempts. Any question you get right, even on a retry, counts toward progress.</p>
      <button onClick={() => { setStep(0); setScore(0) }}>Restart quiz</button>
    </section>
  )
  const item = quiz[step]
  const answer = (ok) => {
    // Only the first attempt at a question counts toward the score.
    const points = score + (!attempted && ok ? 1 : 0)
    setScore(points)
    setAttempted(true)
    setAnswered(true)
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
      <p>Question {step + 1} of {quiz.length}. Score: {score}</p>
      <Question key={item.id} item={item} onAnswer={answer} onRetry={() => setAnswered(false)} autoFocus={step > 0} />
      {answered && <button onClick={next}>{step === quiz.length - 1 ? 'See results' : 'Next question'}</button>}
    </>
  )
}
