import { useMemo, useState } from 'react'
import { logChallenges } from '../data/logs.js'
import { getStatusCategory } from '../data/http.js'
import { summarizeLogLines } from '../utils/logs.js'

function LogTokens({ entry }) {
  if (entry.kind === 'http') {
    const statusClass = getStatusCategory(entry.status).key
    return (
      <>
        <span className="log-tok-ip">{entry.ip}</span>{' '}
        <span className="log-tok-punct">&quot;</span>
        <span className="log-tok-method">{entry.method}</span>{' '}
        <span className="log-tok-path">{entry.path}</span>{' '}
        <span className="log-tok-proto">{entry.proto}</span>
        <span className="log-tok-punct">&quot;</span>{' '}
        <span className={`log-tok-status status-${statusClass}`}>{entry.status}</span>
      </>
    )
  }
  if (entry.kind === 'syslog') {
    return (
      <>
        <span className="log-tok-time">{entry.timestamp}</span>{' '}
        <span>{entry.message}</span>{' '}
        <span className="log-tok-ip">{entry.ip}</span>
      </>
    )
  }
  return entry.raw
}

function Challenge({ item, solved, onSolve }) {
  const [picked, setPicked] = useState([])
  const [result, setResult] = useState('')
  const [ipFilter, setIpFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const summary = useMemo(() => summarizeLogLines(item.lines), [item.lines])

  const visible = summary.parsed
    .map((entry, index) => ({ entry, index }))
    .filter(({ entry }) => (
      (ipFilter === 'all' || entry.ip === ipFilter) &&
      (statusFilter === 'all' || entry.status === statusFilter)
    ))

  const hiddenPicked = picked.filter((i) => !visible.some((v) => v.index === i)).length

  const toggle = (i) => {
    setResult('')
    setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]))
  }

  const check = () => {
    const hits = picked.filter((i) => item.bad.includes(i)).length
    if (hits === item.bad.length && picked.length === hits) {
      onSolve(item.id)
      setResult('Correct. ' + item.why)
    } else {
      setResult(`${hits} of ${item.bad.length} suspicious lines found, ${picked.length - hits} false alarm(s). Adjust and check again.`)
    }
  }

  const resetFilters = () => {
    setIpFilter('all')
    setStatusFilter('all')
  }

  return (
    <section className="panel">
      <h2>{item.title}{solved && ' ✓'}</h2>
      <p>{item.task}</p>

      <div className="log-summary" aria-label="Log activity summary">
        <div className="log-summary-head">
          <span>{item.lines.length} entries</span>
          <span>{summary.ips.length} source IPs</span>
          {summary.statuses.length > 0 && <span>{summary.statuses.length} status codes</span>}
        </div>
        <div className="log-bars">
          {summary.ips.map(({ ip, count }) => (
            <div className="log-bar-row" key={ip}>
              <code className="log-bar-label">{ip}</code>
              <div className="log-bar-track" aria-hidden="true">
                <div className="log-bar-fill" style={{ width: `${(count / summary.maxIpCount) * 100}%` }} />
              </div>
              <span className="log-bar-count">{count}</span>
            </div>
          ))}
        </div>
        {summary.statuses.length > 0 && (
          <div className="log-status-counts">
            {summary.statuses.map(({ status, count }) => {
              const statusClass = getStatusCategory(status).key
              return (
                <span key={status} className={`log-status-pill status-${statusClass}`}>
                  <code>{status}</code> ×{count}
                </span>
              )
            })}
          </div>
        )}
      </div>

      <div className="log-filters">
        <div className="tabs" role="group" aria-label={`Filter ${item.title} by IP address`}>
          <button type="button" aria-pressed={ipFilter === 'all'} onClick={() => setIpFilter('all')}>All IPs</button>
          {summary.ips.map(({ ip }) => (
            <button type="button" key={ip} aria-pressed={ipFilter === ip} onClick={() => setIpFilter(ip)}>{ip}</button>
          ))}
        </div>
        {summary.statuses.length > 0 && (
          <div className="tabs" role="group" aria-label={`Filter ${item.title} by HTTP status code`}>
            <button type="button" aria-pressed={statusFilter === 'all'} onClick={() => setStatusFilter('all')}>All statuses</button>
            {summary.statuses.map(({ status }) => (
              <button type="button" key={status} aria-pressed={statusFilter === status} onClick={() => setStatusFilter(status)}>{status}</button>
            ))}
          </div>
        )}
      </div>

      <div className="log-list">
        {visible.length > 0 ? (
          visible.map(({ entry, index }) => (
            <button
              type="button"
              key={`${index}-${entry.raw}`}
              className="log"
              aria-pressed={picked.includes(index)}
              onClick={() => toggle(index)}
            >
              <LogTokens entry={entry} />
            </button>
          ))
        ) : (
          <p className="log-empty">
            No log lines match the current filter.{' '}
            <button type="button" onClick={resetFilters}>Reset filters</button>
          </p>
        )}
      </div>

      <div className="log-actions">
        <button type="button" disabled={!picked.length} onClick={check}>Check selection</button>
        {picked.length > 0 && (
          <span className="log-selection-meta">
            {picked.length} selected{hiddenPicked > 0 ? ` (${hiddenPicked} hidden by filter)` : ''}
          </span>
        )}
      </div>
      <p role="status">{result}</p>
    </section>
  )
}

export default function Logs({ done, complete }) {
  return logChallenges.map((c) => <Challenge key={c.id} item={c} solved={done.includes(c.id)} onSolve={complete} />)
}

