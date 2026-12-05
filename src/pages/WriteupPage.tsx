import { useEffect, useMemo } from 'react'
import DOMPurify from 'dompurify'
import { marked } from 'marked'
import { formatWriteupDate, getWriteup } from '../content/writeups'
import { ArrowRight, FileTextIcon } from '../components/Icons'

interface WriteupPageProps {
  slug: string
}

export default function WriteupPage({ slug }: WriteupPageProps) {
  const writeup = getWriteup(slug)

  const html = useMemo(() => {
    if (!writeup) return ''
    const rendered = marked.parse(writeup.body, { async: false }) as string
    return DOMPurify.sanitize(rendered, {
      FORBID_TAGS: ['style', 'iframe', 'form', 'object', 'embed', 'script'],
      FORBID_ATTR: ['style'],
    })
  }, [writeup])

  useEffect(() => {
    if (!writeup) return
    const previousTitle = document.title
    document.title = `${writeup.title} — Afthab K S`
    return () => {
      document.title = previousTitle
    }
  }, [writeup])

  if (!writeup) {
    return (
      <div className="wrap py-20 md:py-28">
        <p className="eyebrow">Case note / not found</p>
        <h1 className="mt-4 font-display text-5xl font-light tracking-[-0.03em] text-paper">
          This note is not in the file.
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
          The write-up may have moved, or it has not been published. Return to the case
          index to continue.
        </p>
        <a href="#writeups" className="btn btn-primary mt-8">
          Back to write-ups
          <ArrowRight width={15} height={15} />
        </a>
      </div>
    )
  }

  return (
    <article className="wrap py-14 md:py-20">
      <a href="#writeups" className="arrow-link">
        <ArrowRight width={13} height={13} className="rotate-180" />
        Back to case file
      </a>

      <header className="mt-8 border-b border-line pb-8 md:pb-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[0.75rem] uppercase tracking-[0.09em] text-accent">
            Field note
          </span>
          <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
          <span className="font-mono text-[0.75rem] uppercase tracking-[0.08em] text-faint">
            {formatWriteupDate(writeup.date)} · {writeup.readingTime}
          </span>
        </div>

        <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.6rem,7vw,5.6rem)] font-light leading-[0.95] tracking-[-0.04em] text-paper">
          {writeup.title}
        </h1>

        {writeup.summary ? (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">{writeup.summary}</p>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center gap-1.5">
          {writeup.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_14rem]">
        <div
          className="writeup-prose max-w-3xl"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        <aside className="self-start border border-line bg-surface p-4">
          <div className="flex items-center gap-2 border-b border-line pb-3">
            <FileTextIcon width={14} height={14} className="text-accent" />
            <span className="eyebrow">Note metadata</span>
          </div>
          <dl className="mt-3 space-y-3 text-xs">
            <div>
              <dt className="eyebrow">Published</dt>
              <dd className="mt-1 text-muted">{formatWriteupDate(writeup.date)}</dd>
            </div>
            <div>
              <dt className="eyebrow">Reading time</dt>
              <dd className="mt-1 text-muted">{writeup.readingTime}</dd>
            </div>
            <div>
              <dt className="eyebrow">Scope</dt>
              <dd className="mt-1 text-muted">Personal lab and training notes only.</dd>
            </div>
          </dl>
        </aside>
      </div>
    </article>
  )
}
