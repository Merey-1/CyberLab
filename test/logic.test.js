import test from 'node:test'
import assert from 'node:assert/strict'
import { checkExercise, findMatches } from '../src/utils/regex.js'
import { addDone, addScore, parseProgress } from '../src/utils/progress.js'
import { exercises } from '../src/data/regex.js'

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
