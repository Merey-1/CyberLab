import { useEffect, useState } from 'react'
import { addDone, addScore, empty, parseProgress } from '../utils/progress.js'
import { quiz } from '../data/questions.js'
const KEY = 'cyberlab-progress'
function load() {
  try {
    return parseProgress(localStorage.getItem(KEY), quiz.length)
  } catch {
    return empty()
  }
}
export function useProgress() {
  const [progress, setProgress] = useState(load)
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(progress)) } catch { /* storage unavailable */ }
  }, [progress])
  useEffect(() => {
    // Keep open tabs in step, so a stale tab cannot undo a reset.
    const sync = (e) => { if (e.key === KEY || e.key === null) setProgress(load()) }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  return {
    ...progress,
    complete: (id) => setProgress((p) => addDone(p, id)),
    saveScore: (score) => setProgress((p) => addScore(p, score)),
    reset: () => setProgress(empty()),
  }
}
