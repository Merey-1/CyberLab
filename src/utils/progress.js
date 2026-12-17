export const empty = () => ({ done: [], best: 0 })
// Stored data can be missing, corrupt or edited by hand.
export function parseProgress(raw, maxScore) {
  try {
    const saved = JSON.parse(raw)
    const done = Array.isArray(saved?.done) ? [...new Set(saved.done.filter((id) => typeof id === 'string'))] : []
    const best = Math.min(maxScore, Math.max(0, Math.trunc(Number(saved?.best)) || 0))
    return { done, best }
  } catch {
    return empty()
  }
}
export const addDone = (p, id) => (p.done.includes(id) ? p : { ...p, done: [...p.done, id] })
export const addScore = (p, score) => (score > p.best ? { ...p, best: score } : p)
