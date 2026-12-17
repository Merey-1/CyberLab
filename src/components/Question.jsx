import { useEffect, useRef, useState } from 'react'
export default function Question({ item, onAnswer, onRetry, autoFocus }) {
  const [picked, setPicked] = useState(null)
  const answered = picked !== null
  const correct = picked === item.answer
  const heading = useRef(null)
  const first = useRef(null)
  useEffect(() => { if (autoFocus) heading.current.focus() }, [autoFocus])
  const choose = (i) => {
    if (answered) return
    setPicked(i)
    onAnswer(i === item.answer)
  }
  const retry = () => {
    setPicked(null)
    onRetry?.()
    first.current.focus()
  }
  return (
    <section className="panel">
      <h2 ref={heading} tabIndex={-1}>{item.prompt}</h2>
      {item.options.map((o, i) => (
        <button key={o} ref={i === 0 ? first : null} aria-disabled={answered} onClick={() => choose(i)}
          className={'choice ' + (answered && correct && i === picked ? 'good' : picked === i ? 'bad' : '')}>
          {o}{picked === i && (correct ? ' ✓' : ' ✗')}
        </button>
      ))}
      <p role="status">{answered && (correct ? 'Correct. ' + item.why : 'Not quite. ' + item.why)}</p>
      {answered && !correct && <button onClick={retry}>Try again</button>}
    </section>
  )
}
