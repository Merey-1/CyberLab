const TOPICS = {
  net: 'Networking',
  web: 'Web Security',
  auth: 'Authentication',
  pt: 'Penetration Testing',
}

const ACCESS_CONTROL_RE = /\b(access control|ownership|authorization|permission)\b/i

export function getQuestionTopic(itemOrId) {
  const isObj = typeof itemOrId === 'object' && itemOrId !== null
  const id = isObj ? itemOrId.id : itemOrId
  const prefix = String(id).split('-')[0]

  if (prefix === 'vuln') {
    if (isObj) {
      const text = [itemOrId.prompt, ...(itemOrId.options ?? []), itemOrId.why].filter(Boolean).join(' ')
      return ACCESS_CONTROL_RE.test(text) ? 'Access Control' : 'Vulnerabilities'
    }
    return 'Vulnerabilities'
  }

  return TOPICS[prefix] ?? 'General'
}

export function summarizeQuizResults(questions, outcomes) {
  let firstCount = 0
  let retryCount = 0
  let missedCount = 0
  const byTopic = new Map()

  for (const item of questions) {
    const topic = getQuestionTopic(item)
    if (!byTopic.has(topic)) {
      byTopic.set(topic, { topic, total: 0, first: 0, retry: 0, correct: 0, missed: 0 })
    }
    const bucket = byTopic.get(topic)
    bucket.total += 1

    const outcome = outcomes[item.id]
    if (outcome === 'first') {
      firstCount += 1
      bucket.first += 1
      bucket.correct += 1
    } else if (outcome === 'retry') {
      retryCount += 1
      bucket.retry += 1
      bucket.correct += 1
    } else {
      missedCount += 1
      bucket.missed += 1
    }
  }

  const topics = [...byTopic.values()].map((t) => ({
    ...t,
    needsPractice: t.retry > 0 || t.missed > 0,
  }))
  const reviewTopics = topics.filter((t) => t.needsPractice).map((t) => t.topic)

  return {
    total: questions.length,
    firstCount,
    retryCount,
    missedCount,
    totalCorrect: firstCount + retryCount,
    topics,
    reviewTopics,
  }
}
