const SYSLOG_RE = /^([A-Z][a-z]{2}\s+\d+\s+\d{2}:\d{2}:\d{2})\s+(.+?)\s+(\d{1,3}(?:\.\d{1,3}){3})$/
const HTTP_RE = /^(\d{1,3}(?:\.\d{1,3}){3})\s+"([A-Z]+)\s+(\S+)\s+(HTTP\/\d\.\d)"\s+(\d{3})$/

export function parseLogLine(line) {
  const http = line.match(HTTP_RE)
  if (http) {
    const [, ip, method, path, proto, status] = http
    return { kind: 'http', ip, method, path, proto, status, raw: line }
  }
  const sys = line.match(SYSLOG_RE)
  if (sys) {
    const [, timestamp, message, ip] = sys
    return { kind: 'syslog', timestamp, message, ip, raw: line }
  }
  return { kind: 'plain', raw: line }
}

export function summarizeLogLines(lines) {
  const parsed = lines.map(parseLogLine)
  const ipCounts = new Map()
  const statusCounts = new Map()
  for (const entry of parsed) {
    if (entry.ip) ipCounts.set(entry.ip, (ipCounts.get(entry.ip) || 0) + 1)
    if (entry.status) statusCounts.set(entry.status, (statusCounts.get(entry.status) || 0) + 1)
  }
  const ips = [...ipCounts.entries()].map(([ip, count]) => ({ ip, count }))
  const statuses = [...statusCounts.entries()].map(([status, count]) => ({ status, count }))
  const maxIpCount = ips.reduce((max, item) => Math.max(max, item.count), 1)
  return { parsed, ips, statuses, maxIpCount }
}
