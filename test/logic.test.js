import test from 'node:test'
import assert from 'node:assert/strict'
import { checkExercise, findMatches } from '../src/utils/regex.js'
import { addDone, addScore, parseProgress } from '../src/utils/progress.js'
import { parseLogLine, summarizeLogLines } from '../src/utils/logs.js'
import { getQuestionTopic, summarizeQuizResults } from '../src/utils/quiz.js'
import { exercises } from '../src/data/regex.js'
import { logChallenges } from '../src/data/logs.js'
import { quiz } from '../src/data/questions.js'

test('reference answers solve their exercises', () => {
  for (const ex of exercises) assert.deepEqual(checkExercise(ex.answer, ex.text, ex), { here: true, original: true })
})
test('validation follows the edited string but cannot be faked', () => {
  const ex = exercises[1]
  assert.equal(checkExercise(ex.answer, 'codes 403 200', ex).here, true)
  assert.equal(checkExercise('\\d+', '401 404', ex).original, false)
  assert.equal(checkExercise(ex.answer, '', ex).here, false)
})
test('invalid and empty matches', () => {
  assert.ok(findMatches('(', 'a').error)
  assert.equal(findMatches('x*', 'abc').matches.length, 0)
})
test('repeats add nothing', () => {
  const p = addDone({ done: [], best: 5 }, 'a')
  assert.equal(addDone(p, 'a'), p)
  assert.equal(addScore(p, 3), p)
})
test('bad stored data is cleaned', () => {
  assert.deepEqual(parseProgress('{', 8), { done: [], best: 0 })
  assert.deepEqual(parseProgress('{"done":["a","a",1],"best":99}', 8), { done: ['a'], best: 8 })
})
test('log parser extracts syslog and http fields', () => {
  const sys = parseLogLine(logChallenges[0].lines[0])
  assert.equal(sys.kind, 'syslog')
  assert.equal(sys.ip, '10.0.0.8')
  const http = parseLogLine(logChallenges[1].lines[1])
  assert.equal(http.kind, 'http')
  assert.equal(http.ip, '198.51.100.7')
  assert.equal(http.method, 'GET')
  assert.equal(http.status, '500')
})
test('log summary aggregates ip and status counts', () => {
  const brute = summarizeLogLines(logChallenges[0].lines)
  assert.deepEqual(brute.ips, [
    { ip: '10.0.0.8', count: 1 },
    { ip: '203.0.113.50', count: 3 },
    { ip: '10.0.0.23', count: 1 },
  ])
  assert.equal(brute.statuses.length, 0)
  const sqli = summarizeLogLines(logChallenges[1].lines)
  assert.deepEqual(sqli.statuses, [
    { status: '200', count: 3 },
    { status: '500', count: 1 },
  ])
})
test('quiz topic derivation and summary breakdown', () => {
  assert.equal(getQuestionTopic('net-1'), 'Networking')
  assert.equal(getQuestionTopic(quiz.find((q) => q.id === 'vuln-1')), 'Access Control')
  assert.equal(getQuestionTopic({ id: 'vuln-2', prompt: 'What is SSRF?', options: ['Server-side request forgery'], answer: 0, why: 'Validate outbound URLs.' }), 'Vulnerabilities')
  assert.equal(getQuestionTopic('vuln-2'), 'Vulnerabilities')
  const summary = summarizeQuizResults(quiz, {
    'net-1': 'first',
    'net-2': 'first',
    'web-1': 'retry',
    'web-2': 'first',
    'auth-1': 'first',
    'auth-2': 'missed',
    'vuln-1': 'first',
    'pt-1': 'first',
  })
  assert.equal(summary.firstCount, 6)
  assert.equal(summary.retryCount, 1)
  assert.equal(summary.missedCount, 1)
  assert.equal(summary.totalCorrect, 7)
  assert.deepEqual(summary.reviewTopics, ['Web Security', 'Authentication'])
})


