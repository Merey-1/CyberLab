import { useState } from 'react'
import Question from '../components/Question.jsx'
import { messages, methods, statusCodes } from '../data/http.js'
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
      <section className="panel">
        <h2>HTTP Status Codes</h2>
        <dl className="ref-inline">{statusCodes.map(([code, desc]) => <div key={code}><dt><code>{code}</code></dt><dd>{desc}</dd></div>)}</dl>
      </section>
      <section className="panel">
        <h2>HTTP Methods</h2>
        <dl className="ref-inline">{methods.map(([method, desc]) => <div key={method}><dt><code>{method}</code></dt><dd>{desc}</dd></div>)}</dl>
      </section>
      {httpChecks.map((q) => <Question key={q.id} item={q} onAnswer={(ok) => ok && complete(q.id)} />)}
    </>
  )
}
