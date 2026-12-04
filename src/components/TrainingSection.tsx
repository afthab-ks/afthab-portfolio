import { training } from '../content/training'
import { ArrowUpRight } from './Icons'

export function TrainingSection() {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.6fr)] lg:gap-14">
      <ol className="relative border-l border-line pl-6 sm:pl-8" aria-label="Training and education record">
        {training.map((item) => (
          <li key={`${item.kind}-${item.title}`} className="relative pb-10 last:pb-0">
            <span
              className="absolute -left-[1.72rem] top-1.5 flex h-3 w-3 items-center justify-center border border-accent bg-ink sm:-left-[2.22rem]"
              aria-hidden="true"
            >
              <span className="h-1 w-1 bg-accent" />
            </span>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-accent">
                {item.kind}
              </span>
              <span className="h-px w-5 bg-line-strong" aria-hidden="true" />
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-faint">
                {item.period}
              </span>
            </div>

            <h3 className="mt-2 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-normal leading-tight tracking-[-0.02em] text-paper">
              {item.title}
            </h3>
            <p className="mt-1 text-sm text-muted">{item.organisation}</p>

            {item.bullets.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-2.5 h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ol>

      <aside className="self-start space-y-4">
        <div className="border border-line bg-surface p-5">
          <p className="eyebrow">Currently</p>
          <p className="mt-2 font-display text-2xl leading-tight text-paper">
            Student Trainee (Ethical Hacking)
          </p>
          <p className="mt-1 text-sm text-muted">Offenso Hackers Academy</p>
          <p className="mt-3 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-accent">
            Jan 2026 — Present
          </p>
        </div>

        <div className="border border-line p-5">
          <p className="eyebrow">Education</p>
          <p className="mt-2 text-sm font-medium leading-snug text-paper">
            B.Sc. Computer Science
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted">University of Calicut</p>
          <p className="mt-2 font-mono text-[0.56rem] uppercase tracking-[0.1em] text-faint">
            2023 — March 2026
          </p>
        </div>

        <div className="border border-line p-5">
          <p className="eyebrow">Certification</p>
          <p className="mt-2 text-sm font-medium leading-snug text-paper">
            Introduction to Cybersecurity
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted">Cisco Networking Academy</p>
        </div>

        <div className="border border-line p-5">
          <p className="eyebrow">Community</p>
          <p className="mt-2 text-sm font-medium leading-snug text-paper">
            Event Horizon: The Cyber Olympics 2026
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Volunteer · cybersecurity CTF hosted by Offenso Calicut
          </p>
          <a
            href="https://linkedin.com/in/afthab-ks"
            target="_blank"
            rel="noreferrer noopener"
            className="arrow-link mt-4"
          >
            LinkedIn
            <ArrowUpRight width={13} height={13} />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </aside>
    </div>
  )
}
