export interface Writeup {
  slug: string
  title: string
  date: string
  summary: string
  tags: readonly string[]
  body: string
  readingTime: string
}

interface ParsedFile {
  data: Record<string, string | boolean | string[]>
  body: string
}

const rawFiles = import.meta.glob('./writeups/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function parseScalar(value: string): string | boolean | string[] {
  const trimmed = value.trim()

  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    return trimmed
      .slice(1, -1)
      .split(',')
      .map((item) => item.trim().replace(/^["']|["']$/g, ''))
      .filter(Boolean)
  }

  if (trimmed === 'true') return true
  if (trimmed === 'false') return false

  return trimmed.replace(/^["']|["']$/g, '')
}

function parseFile(raw: string): ParsedFile {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)

  if (!match) {
    return { data: {}, body: raw.trim() }
  }

  const data: Record<string, string | boolean | string[]> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const separator = line.indexOf(':')
    if (separator === -1) continue

    const key = line.slice(0, separator).trim()
    const value = line.slice(separator + 1).trim()
    if (key) data[key] = parseScalar(value)
  }

  return { data, body: raw.slice(match[0].length).trim() }
}

function firstParagraph(body: string) {
  const paragraph = body
    .split(/\r?\n\r?\n/)
    .map((block) => block.trim())
    .find((block) => block.length > 0 && !block.startsWith('#'))

  if (!paragraph) return ''

  return paragraph
    .replace(/[#>*_`[\]]/g, '')
    .replace(/\s+/g, ' ')
    .slice(0, 180)
}

function readingTime(body: string) {
  const words = body
    .replace(/[#>*_`[\]()]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
  return `${Math.max(1, Math.ceil(words / 220))} min read`
}

function toWriteup(path: string, raw: string): Writeup | null {
  const filename = path.split('/').pop() ?? ''
  if (filename.startsWith('_')) return null

  const slug = filename.replace(/\.md$/, '')
  const { data, body } = parseFile(raw)

  if (data.draft === true) return null

  const title = typeof data.title === 'string' && data.title ? data.title : slug
  const summary =
    typeof data.summary === 'string' && data.summary ? data.summary : firstParagraph(body)
  const date = typeof data.date === 'string' ? data.date : ''
  const tags = Array.isArray(data.tags) ? data.tags : []

  return {
    slug,
    title,
    date,
    summary,
    tags,
    body,
    readingTime: readingTime(body),
  }
}

export const writeups: readonly Writeup[] = Object.entries(rawFiles)
  .map(([path, raw]) => toWriteup(path, raw))
  .filter((writeup): writeup is Writeup => writeup !== null)
  .sort((a, b) => (a.date < b.date ? 1 : -1))

export function getWriteup(slug: string) {
  return writeups.find((writeup) => writeup.slug === slug)
}

export function formatWriteupDate(date: string) {
  if (!date) return 'Undated'

  const parsed = new Date(`${date}T00:00:00Z`)
  if (Number.isNaN(parsed.valueOf())) return date

  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed)
}
