import { useEffect, useRef, useState } from 'react'
import { useProgress } from './hooks/useProgress.js'
import Regex from './modules/Regex.jsx'
import Logs from './modules/Logs.jsx'
import Http from './modules/Http.jsx'
import SecurityQuiz from './modules/SecurityQuiz.jsx'
import { exercises } from './data/regex.js'
import { logChallenges } from './data/logs.js'
import { httpChecks, quiz } from './data/questions.js'
const modules = [
  { name: 'Regex playground', about: 'Write patterns and watch them match.', View: Regex, items: exercises },
  { name: 'Log analysis', about: 'Spot attacks in server logs.', View: Logs, items: logChallenges },
  { name: 'HTTP basics', about: 'Take requests and responses apart.', View: Http, items: httpChecks },
  { name: 'Security quiz', about: 'Test the core concepts.', View: SecurityQuiz, items: quiz },
]
const total = modules.reduce((n, m) => n + m.items.length, 0)
export default function App() {
  const progress = useProgress()
  const [active, setActive] = useState(null)
  const title = useRef(null)
  const shown = useRef(active)
  useEffect(() => {
    if (shown.current === active) return
    shown.current = active
    window.scrollTo(0, 0)
    title.current.focus()
  }, [active])
  const count = (m) => m.items.filter((i) => progress.done.includes(i.id)).length
  const solved = modules.reduce((n, m) => n + count(m), 0)
  const finished = modules.filter((m) => count(m) === m.items.length).length
  return (
    <div className="shell">
      <nav aria-label="Modules">
        <strong>&gt;_ CyberLab</strong>
        {[null, ...modules].map((m) => <button key={m?.name ?? 'home'} aria-current={active === m ? 'page' : undefined} onClick={() => setActive(m)}>{m?.name ?? 'Dashboard'}</button>)}
      </nav>
      <main>
        <h1 ref={title} tabIndex={-1}>{active?.name ?? 'Welcome to the lab'}</h1>
        {active ? <active.View {...progress} /> : (
          <>
            <p>Practise security basics on safe, fictional data.</p>
            <section className="panel">
              <h2>{Math.round((solved / total) * 100)}% complete</h2>
              <progress value={solved} max={total} aria-label="Overall progress" />
              <p>{solved} of {total} challenges solved. {finished} of {modules.length} modules completed. Best quiz score: {progress.best}/{quiz.length}.</p>
              <button onClick={() => window.confirm('Erase all saved progress?') && progress.reset()}>Reset progress</button>
            </section>
            <div className="cards">{modules.map((m) => (
              <button key={m.name} className="panel" onClick={() => setActive(m)}>
                <span className="title">{m.name}</span><span>{m.about}</span><progress value={count(m)} max={m.items.length} aria-label={m.name} /><span>{count(m)} of {m.items.length} solved</span>
              </button>
            ))}</div>
          </>
        )}
      </main>
    </div>
  )
}
