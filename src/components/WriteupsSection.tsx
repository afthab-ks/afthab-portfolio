import { formatWriteupDate, writeups } from '../content/writeups'
import { ArrowRight, FileTextIcon } from './Icons'

export function WriteupsSection() {
  return (
    <div>
      {writeups.length === 0 ? (
        <div className="relative overflow-hidden border border-line bg-surface">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-center">
            <div>
              <span className="stamp">Pending</span>
              <h3 className="mt-5 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.4rem)] font-light leading-[1.03] tracking-[-0.03em] text-paper">
                First write-ups coming soon.
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                Field notes from web application testing, OWASP Top 10 labs and hands-on
                exercises will be published here as they are documented. No sample or
                fictional write-ups are used to fill the space.
              </p>
              <a href="#training" className="arrow-link mt-6">
                Review current training
                <ArrowRight width={14} height={14} />
              </a>
            </div>

            <div className="relative" aria-hidden="true">
              <div className="border border-line bg-ink p-4">
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <span className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-faint">
                    Note / pending
                  </span>
                  <FileTextIcon width={16} height={16} className="text-faint" />
                </div>
                <div className="mt-4 space-y-2.5">
                  <span className="block h-2 w-4/5 bg-line" />
                  <span className="block h-2 w-full bg-line" />
                  <span className="block h-2 w-11/12 bg-line" />
                  <span className="mt-5 block h-2 w-2/3 bg-line" />
                  <span className="block h-2 w-full bg-line" />
                  <span className="block h-2 w-3/4 bg-line" />
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-line pt-3">
                  <span className="font-mono text-[0.52rem] uppercase tracking-[0.1em] text-faint">
                    AKS-2026
                  </span>
                  <span className="font-mono text-[0.52rem] uppercase tracking-[0.1em] text-accent">
                    Awaiting
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {writeups.map((writeup, index) => (
            <li key={writeup.slug}>
              <a
                href={`#/writeups/${writeup.slug}`}
                className="group flex h-full flex-col border border-line bg-surface p-5 transition-colors hover:border-accent sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-faint">
                    Note {String(index + 1).padStart(2, '0')} / {formatWriteupDate(writeup.date)}
                  </span>
                  <ArrowRight
                    width={15}
                    height={15}
                    className="text-faint transition-transform group-hover:translate-x-1 group-hover:text-accent"
                  />
                </div>

                <h3 className="mt-4 font-display text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-paper">
                  {writeup.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{writeup.summary}</p>

                <div className="mt-5 flex flex-wrap items-center gap-1.5">
                  {writeup.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                  <span className="ml-auto font-mono text-[0.55rem] uppercase tracking-[0.1em] text-faint">
                    {writeup.readingTime}
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
