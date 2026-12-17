export function findMatches(pattern, text) {
  if (!pattern) return { matches: [], error: '' }
  try {
    const matches = [...text.matchAll(new RegExp(pattern, 'g'))].map((m) => ({ start: m.index, value: m[0] })).filter((m) => m.value)
    return { matches, error: '' }
  } catch (e) {
    return { matches: [], error: e.message }
  }
}
export const isSolved = (matches, expected) =>
  matches.length === expected.length && matches.every((m, i) => m.value === expected[i])

// "here": agrees with the reference answer on the current test string.
// "original": also finds what the task asks for, so editing the string cannot fake completion.
export function checkExercise(pattern, text, exercise) {
  const { matches } = findMatches(pattern, text)
  const wanted = findMatches(exercise.answer, text).matches
  const here = wanted.length > 0 && matches.length === wanted.length &&
    matches.every((m, i) => m.start === wanted[i].start && m.value === wanted[i].value)
  return { here, original: isSolved(findMatches(pattern, exercise.text).matches, exercise.expected) }
}
