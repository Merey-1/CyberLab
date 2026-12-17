import { useState } from 'react'
import { logChallenges } from '../data/logs.js'
function Challenge({ item, solved, onSolve }) {
  const [picked, setPicked] = useState([])
  const [result, setResult] = useState('')
  const toggle = (i) => { setResult(''); setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i])) }
  const check = () => {
    const hits = picked.filter((i) => item.bad.includes(i)).length
    if (hits === item.bad.length && picked.length === hits) { onSolve(item.id); setResult('Correct. ' + item.why) }
    else setResult(`${hits} of ${item.bad.length} suspicious lines found, ${picked.length - hits} false alarm(s). Adjust and check again.`)
  }
  return (
    <section className="panel">
      <h2>{item.title}{solved && ' ✓'}</h2>
      <p>{item.task}</p>
      {item.lines.map((line, i) => <button key={line} className="log" aria-pressed={picked.includes(i)} onClick={() => toggle(i)}>{line}</button>)}
      <button disabled={!picked.length} onClick={check}>Check selection</button>
      <p role="status">{result}</p>
    </section>
  )
}
export default function Logs({ done, complete }) {
  return logChallenges.map((c) => <Challenge key={c.id} item={c} solved={done.includes(c.id)} onSolve={complete} />)
}
