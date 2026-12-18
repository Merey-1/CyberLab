import { useRef, useState } from 'react'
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
  const patternRef = useRef(null)
  const cursorRef = useRef(null)

  const ex = exercises[index]
  const { matches, error } = findMatches(pattern, text)
  const result = checkExercise(pattern, text, ex)

  const open = (i) => {
    setIndex(i)
    setText(exercises[i].text)
    setPattern('')
    setHelp('')
    cursorRef.current = null
  }

  const update = (nextPattern, nextText) => {
    setPattern(nextPattern)
    setText(nextText)
    const next = checkExercise(nextPattern, nextText, ex)
    if (next.here && next.original) complete(ex.id)
  }

  const syncCursor = (el) => {
    if (!el) return
    cursorRef.current = { start: el.selectionStart ?? pattern.length, end: el.selectionEnd ?? pattern.length }
  }

  const insertToken = (token) => {
    const start = cursorRef.current?.start ?? pattern.length
    const end = cursorRef.current?.end ?? pattern.length
    const before = pattern.slice(0, start)
    const after = pattern.slice(end)
    const room = 100 - (before.length + after.length)
    if (room <= 0) return
    const inserted = token.slice(0, room)
    const nextPattern = before + inserted + after
    const nextPos = before.length + inserted.length
    cursorRef.current = { start: nextPos, end: nextPos }
    update(nextPattern, text)
    requestAnimationFrame(() => {
      patternRef.current?.focus()
      patternRef.current?.setSelectionRange(nextPos, nextPos)
    })
  }

  const statusBadge = !pattern
    ? { key: 'empty', label: 'Empty input' }
    : error
      ? { key: 'error', label: 'Syntax error' }
      : result.here && result.original
        ? { key: 'solved', label: 'Solved' }
        : matches.length > 0
          ? { key: 'matched', label: 'Matches found' }
          : { key: 'nomatch', label: 'No match' }

  const feedback = !matches.length ? 'No match.'
    : `${matches.length} match(es). ` + (!result.here ? 'Not the matches this task asks for.'
      : result.original ? 'Correct.' : 'Correct on this string, but not on the original one.')

  return (
    <>
      <dl className="ref" aria-label="Regex quick reference (click a token to insert)">
        {syntax.map(([s, d]) => (
          <div key={s}>
            <dt className="ref-tokens">
              {s.split(' ').map((token) => (
                <button
                  type="button"
                  key={token}
                  className="ref-token-btn"
                  aria-label={`Insert ${token} (${d})`}
                  title={`Insert ${token}`}
                  onClick={() => insertToken(token)}
                >
                  <code>{token}</code>
                </button>
              ))}
            </dt>
            <dd>{d}</dd>
          </div>
        ))}
      </dl>

      <div className="tabs" role="group" aria-label="Exercises">
        {exercises.map((e, i) => (
          <button type="button" key={e.id} aria-pressed={i === index} onClick={() => open(i)}>
            Exercise {i + 1}{done.includes(e.id) && ' ✓'}
          </button>
        ))}
      </div>

      <section className="panel">
        <div className="regex-head">
          <h2>{ex.task}</h2>
          <span className={`regex-status regex-status-${statusBadge.key}`} aria-live="polite">
            {statusBadge.label}
          </span>
        </div>

        <label>
          Regular expression
          <input
            ref={patternRef}
            value={pattern}
            maxLength={100}
            spellCheck="false"
            aria-invalid={!!error}
            onChange={(e) => {
              syncCursor(e.target)
              update(e.target.value, text)
            }}
            onClick={(e) => syncCursor(e.target)}
            onKeyUp={(e) => syncCursor(e.target)}
            onSelect={(e) => syncCursor(e.target)}
          />
        </label>

        <label>
          Test string
          <input value={text} maxLength={300} onChange={(e) => update(pattern, e.target.value)} />
        </label>

        <Highlight text={text} matches={matches} />

        <div className="match-inspector" aria-label="Match inspector">
          <div className="match-inspector-head">
            <span>Match Inspector</span>
            <span>{matches.length} {matches.length === 1 ? 'match' : 'matches'}</span>
          </div>
          {matches.length > 0 ? (
            <ul className="match-list">
              {matches.map((m, i) => {
                const end = m.start + m.value.length
                return (
                  <li key={`${m.start}-${end}`} className="match-chip">
                    <span className="match-idx">#{i + 1}</span>
                    <code>{m.value}</code>
                    <span className="match-pos">{m.start}–{end}</span>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="match-empty">
              {!pattern ? 'Enter a pattern or click a token above to inspect matches.' : 'No matched substrings for the current pattern.'}
            </p>
          )}
        </div>

        <p role="status">{error || feedback}{done.includes(ex.id) && ' Exercise solved.'}</p>
        <button type="button" onClick={() => setHelp(ex.hint)}>Show hint</button>{' '}
        <button type="button" onClick={() => setHelp('Correct answer: ' + ex.answer)}>Show answer</button>
        <p role="status">{help}</p>
      </section>
    </>
  )
}

