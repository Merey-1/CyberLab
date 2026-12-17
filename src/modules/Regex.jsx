import { useState } from 'react'
import { exercises, syntax } from '../data/regex.js'
import { checkExercise, findMatches } from '../utils/regex.js'
function Highlight({ text, matches }) {
  const parts = []
  let last = 0
  matches.forEach((m) => {
    parts.push(text.slice(last, m.start), <mark key={m.start}>{m.value}</mark>)
    last = m.start + m.value.length
  })
  return <pre>{parts}{text.slice(last)}</pre>
}
export default function Regex({ done, complete }) {
  const [index, setIndex] = useState(0)
  const [pattern, setPattern] = useState('')
  const [text, setText] = useState(exercises[0].text)
  const [help, setHelp] = useState('')
  const ex = exercises[index]
  const { matches, error } = findMatches(pattern, text)
  const open = (i) => { setIndex(i); setText(exercises[i].text); setPattern(''); setHelp('') }
  const result = checkExercise(pattern, text, ex)
  const update = (nextPattern, nextText) => {
    setPattern(nextPattern)
    setText(nextText)
    const next = checkExercise(nextPattern, nextText, ex)
    if (next.here && next.original) complete(ex.id)
  }
  const feedback = !matches.length ? 'No match.'
    : `${matches.length} match(es). ` + (!result.here ? 'Not the matches this task asks for.'
      : result.original ? 'Correct.' : 'Correct on this string, but not on the original one.')
  return (
    <>
      <dl className="ref">{syntax.map(([s, d]) => <div key={s}><dt><code>{s}</code></dt><dd>{d}</dd></div>)}</dl>
      <div className="tabs" role="group" aria-label="Exercises">{exercises.map((e, i) => <button key={e.id} aria-pressed={i === index} onClick={() => open(i)}>Exercise {i + 1}{done.includes(e.id) && ' ✓'}</button>)}</div>
      <section className="panel">
        <h2>{ex.task}</h2>
        <label>Regular expression<input value={pattern} maxLength={100} spellCheck="false" aria-invalid={!!error} onChange={(e) => update(e.target.value, text)} /></label>
        <label>Test string<input value={text} maxLength={300} onChange={(e) => update(pattern, e.target.value)} /></label>
        <Highlight text={text} matches={matches} />
        <p role="status">{error || feedback}{done.includes(ex.id) && ' Exercise solved.'}</p>
        <button onClick={() => setHelp(ex.hint)}>Show hint</button> <button onClick={() => setHelp('Correct answer: ' + ex.answer)}>Show answer</button>
        <p role="status">{help}</p>
      </section>
    </>
  )
}
