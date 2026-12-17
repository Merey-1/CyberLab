import { useState } from 'react'
import Question from '../components/Question.jsx'
import { messages, reference } from '../data/http.js'
import { httpChecks } from '../data/questions.js'
export default function Http({ complete }) {
  const [note, setNote] = useState('')
  return (
    <>
      <p>Select a request or response line to see what it does.</p>
      {Object.entries(messages).map(([name, lines]) => (
        <section className="panel" key={name}><h2>Example {name.toLowerCase()}</h2>
          {lines.map(([line, info]) => <button key={line} className="log" aria-pressed={note === info} onClick={() => setNote(info)}>{line}</button>)}
          <p role="status">{lines.some(([, info]) => info === note) && note}</p>
        </section>
      ))}
      <dl className="ref">{Object.entries(reference).map(([k, v]) => <div key={k}><dt><code>{k}</code></dt><dd>{v}</dd></div>)}</dl>
      {httpChecks.map((q) => <Question key={q.id} item={q} onAnswer={(ok) => ok && complete(q.id)} />)}
    </>
  )
}
