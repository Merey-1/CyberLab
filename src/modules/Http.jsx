import { useState } from 'react'
import Question from '../components/Question.jsx'
import { getStatusCategory, messageParts, methods, statusCategories, statusCodes } from '../data/http.js'
import { httpChecks } from '../data/questions.js'

const flowInfo = {
  Request: 'Client sends an HTTP request (method, path, headers, and form body) to the server.',
  Response: 'Server returns an HTTP response (status code, headers, and optional body) to the client.',
}

export default function Http({ complete }) {
  const [selected, setSelected] = useState({ direction: 'Request', line: '', part: '', note: '' })
  const [statusFilter, setStatusFilter] = useState('all')

  const selectLine = (direction, part, line, note) => {
    setSelected({ direction, part, line, note })
  }

  const selectDirection = (direction) => {
    setSelected((prev) => (prev.direction === direction && prev.line ? prev : { direction, line: '', part: '', note: '' }))
  }

  const visibleCodes = statusFilter === 'all'
    ? statusCodes
    : statusCodes.filter(([code]) => getStatusCategory(code).key === statusFilter)

  return (
    <>
      <p>Select a flow direction or any request or response line to see how HTTP messages work.</p>

      <section className="panel" aria-label="Client and server HTTP flow">
        <h2>Client–Server Flow</h2>
        <div className="http-flow">
          <div className="http-node">
            <span className="http-node-label">Client</span>
            <code>Browser</code>
          </div>

          <div className="http-arrows" role="group" aria-label="Message direction">
            <button
              type="button"
              className={'http-flow-btn' + (selected.direction === 'Request' ? ' is-active' : '')}
              aria-pressed={selected.direction === 'Request'}
              onClick={() => selectDirection('Request')}
            >
              <span>Request: <code>POST /login</code></span>
              <svg viewBox="0 0 120 16" width="120" height="16" aria-hidden="true">
                <line x1="2" y1="8" x2="112" y2="8" stroke="currentColor" strokeWidth="2" />
                <polyline points="105,3 114,8 105,13" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>

            <button
              type="button"
              className={'http-flow-btn' + (selected.direction === 'Response' ? ' is-active' : '')}
              aria-pressed={selected.direction === 'Response'}
              onClick={() => selectDirection('Response')}
            >
              <svg viewBox="0 0 120 16" width="120" height="16" aria-hidden="true">
                <line x1="8" y1="8" x2="118" y2="8" stroke="currentColor" strokeWidth="2" />
                <polyline points="15,3 6,8 15,13" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span>Response: <code>301 Redirect</code></span>
            </button>
          </div>

          <div className="http-node">
            <span className="http-node-label">Server</span>
            <code>shop.example</code>
          </div>
        </div>
        <p className="http-flow-status" role="status">
          <strong>{selected.direction}{selected.part ? ` (${selected.part})` : ''}:</strong>{' '}
          {selected.note || flowInfo[selected.direction]}
        </p>
      </section>

      {Object.entries(messageParts).map(([name, parts]) => (
        <section className={'panel' + (selected.direction === name ? ' http-panel-active' : '')} key={name}>
          <h2>Example {name.toLowerCase()}</h2>
          <div className="http-anatomy">
            {parts.map((part) => (
              <div className="http-part" key={part.label}>
                <h3 className="http-part-label">{part.label}</h3>
                {part.lines.length > 0 ? (
                  part.lines.map(([line, info]) => (
                    <button
                      type="button"
                      key={line}
                      className="log"
                      aria-pressed={selected.line === line}
                      onClick={() => selectLine(name, part.label, line, info)}
                    >
                      {line}
                    </button>
                  ))
                ) : (
                  <p className="http-empty-part">{part.emptyNote}</p>
                )}
              </div>
            ))}
          </div>
          <p role="status">{selected.direction === name && selected.note}</p>
        </section>
      ))}

      <section className="panel">
        <h2>HTTP Status Codes</h2>
        <div className="tabs http-filter-tabs" role="group" aria-label="Filter HTTP status categories">
          <button type="button" aria-pressed={statusFilter === 'all'} onClick={() => setStatusFilter('all')}>All</button>
          {statusCategories.map((cat) => (
            <button
              type="button"
              key={cat.key}
              className={`status-filter-${cat.key}`}
              aria-pressed={statusFilter === cat.key}
              onClick={() => setStatusFilter(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <dl className="ref-inline">
          {visibleCodes.map(([code, desc]) => {
            const cat = getStatusCategory(code)
            return (
              <div key={code} className={`status-card status-${cat.key}`}>
                <dt>
                  <code className={`status-badge status-${cat.key}`}>{code}</code>
                </dt>
                <dd>
                  <span className="status-desc">{desc}</span>
                  <span className={`status-cat status-${cat.key}`}>{cat.label}</span>
                </dd>
              </div>
            )
          })}
        </dl>
      </section>

      <section className="panel">
        <h2>HTTP Methods</h2>
        <dl className="ref-inline">{methods.map(([method, desc]) => <div key={method}><dt><code>{method}</code></dt><dd>{desc}</dd></div>)}</dl>
      </section>

      {httpChecks.map((q) => <Question key={q.id} item={q} onAnswer={(ok) => ok && complete(q.id)} />)}
    </>
  )
}

