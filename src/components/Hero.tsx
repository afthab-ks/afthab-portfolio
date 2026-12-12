import {
  identity,
  resumeAction,
  siteMeta,
  visibleOptionalLinks,
} from '../content/config'
import { targetRoles } from '../content/profile'
import { ArrowDown, ArrowRight, ArrowUpRight, MailIcon, MapPinIcon } from './Icons'

const indexItems = [
  { id: 'profile', number: '01', label: 'Profile' },
  { id: 'skills', number: '02', label: 'Attack Surface' },
  { id: 'projects', number: '03', label: 'Projects' },
  { id: 'training', number: '04', label: 'Training' },
  { id: 'writeups', number: '05', label: 'Write-ups' },
  { id: 'contact', number: '06', label: 'Contact' },
] as const

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="hero-ghost" aria-hidden="true">
        CASE
      </div>

      <div className="wrap relative z-10 pb-16 pt-12 sm:pt-16 md:pb-24 md:pt-20">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <p className="eyebrow">Incident case file / {siteMeta.caseId}</p>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-soft-pulse rounded-full bg-accent" aria-hidden="true" />
            <p className="font-mono text-[0.75rem] uppercase tracking-[0.11em] text-accent">
              Open to entry-level roles
            </p>
          </div>
        </div>

        <div className="grid gap-10 pt-12 md:pt-16 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16">
          <div className="min-w-0">
            <p className="eyebrow reveal-2 introduce mb-5">
              Subject / Computer Science graduate · March 2026
            </p>

            <h1
              id="hero-title"
              className="max-w-5xl font-display text-[clamp(4.1rem,14.5vw,11.5rem)] font-light leading-[0.82] tracking-[-0.055em] text-paper"
            >
              <span className="redacted reveal-1">Afthab K S</span>
            </h1>

            <p className="mt-8 max-w-3xl font-mono text-[0.75rem] uppercase leading-relaxed tracking-[0.09em] text-muted sm:text-[0.8rem]">
              <span className="sr-only">{identity.headline}</span>
              <span aria-hidden="true">
                <span className="redacted reveal-2">Entry-Level Cybersecurity</span>
                <span className="mx-2 text-faint">|</span>
                <span className="redacted reveal-3">SOC Analyst</span>
                <span className="mx-2 text-faint">|</span>
                <span className="redacted reveal-4">Jr. Penetration Tester</span>
              </span>
            </p>

            <p className="introduce mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Computer Science graduate with hands-on training in VAPT, web application
              security, security monitoring and log analysis. Seeking an entry-level
              cybersecurity role.
            </p>

            <div className="introduce mt-8 flex flex-wrap items-center gap-3">
              <a href="#profile" className="btn btn-primary">
                Open the case files
                <ArrowDown width={15} height={15} />
              </a>
              <a href="#contact" className="btn btn-secondary">
                Contact
                <ArrowRight width={15} height={15} />
              </a>
              <a
                href={resumeAction.href}
                {...(resumeAction.external
                  ? { target: '_blank', rel: 'noreferrer noopener' }
                  : {})}
                className="btn btn-ghost"
              >
                {resumeAction.label}
                <MailIcon width={15} height={15} />
                {resumeAction.external ? (
                  <span className="sr-only">(opens Google Drive in a new tab)</span>
                ) : null}
              </a>
            </div>

            <div className="introduce mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-2">
                <MapPinIcon width={15} height={15} className="text-accent" />
                {identity.location}
              </span>
              {visibleOptionalLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
                >
                  {link.label}
                  <ArrowUpRight width={13} height={13} />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ))}
            </div>
          </div>

          <aside
            className="meta-card self-start border border-line p-5 shadow-lift sm:p-6"
            aria-label="Case file metadata"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
              <div>
                <p className="eyebrow">File metadata</p>
                <p className="mt-1 font-mono text-[0.75rem] tracking-[0.08em] text-paper">
                  {siteMeta.caseId} / 2026
                </p>
              </div>
              <span className="stamp case-stamp">Open</span>
            </div>

            <dl className="mt-4 divide-y divide-line text-sm">
              <div className="grid grid-cols-[4.7rem_minmax(0,1fr)] gap-3 py-2.5">
                <dt className="eyebrow pt-0.5">Subject</dt>
                <dd className="text-paper">{identity.name}</dd>
              </div>
              <div className="grid grid-cols-[4.7rem_minmax(0,1fr)] gap-3 py-2.5">
                <dt className="eyebrow pt-0.5">Base</dt>
                <dd className="text-paper">Palakkad, Kerala, India</dd>
              </div>
              <div className="grid grid-cols-[4.7rem_minmax(0,1fr)] gap-3 py-2.5">
                <dt className="eyebrow pt-0.5">Focus</dt>
                <dd className="text-paper">Web pentesting &amp; security monitoring</dd>
              </div>
              <div className="grid grid-cols-[4.7rem_minmax(0,1fr)] gap-3 py-2.5">
                <dt className="eyebrow pt-0.5">Status</dt>
                <dd className="text-accent">Seeking entry-level role</dd>
              </div>
            </dl>

            <div className="mt-5 border-t border-line pt-4">
              <p className="eyebrow mb-2.5">Target roles</p>
              <ul className="flex flex-wrap gap-1.5">
                {targetRoles.map((role) => (
                  <li key={role} className="tag">
                    {role}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-end justify-between gap-4 border-t border-line pt-4">
              <div>
                <p className="eyebrow">Current focus</p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  Studying the OWASP Top 10 and going deeper into web pentesting.
                </p>
              </div>
              <svg
                width="54"
                height="40"
                viewBox="0 0 54 40"
                aria-hidden="true"
                className="shrink-0 text-faint"
              >
                <g fill="currentColor">
                  <rect x="0" width="2" height="40" />
                  <rect x="5" width="1" height="40" />
                  <rect x="9" width="3" height="40" />
                  <rect x="15" width="1" height="40" />
                  <rect x="20" width="2" height="40" />
                  <rect x="25" width="1" height="40" />
                  <rect x="29" width="4" height="40" />
                  <rect x="36" width="1" height="40" />
                  <rect x="40" width="2" height="40" />
                  <rect x="45" width="1" height="40" />
                  <rect x="49" width="3" height="40" />
                </g>
              </svg>
            </div>
          </aside>
        </div>

        <nav aria-label="Case file index" className="introduce mt-14 border-t border-line pt-5 md:mt-20">
          <ol className="grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3 lg:grid-cols-6">
            {indexItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="index-link group w-full justify-between border-b border-transparent py-2 text-xs"
                >
                  <span className="flex items-baseline gap-2">
                    <span className="font-mono text-[0.75rem] text-faint">{item.number}</span>
                    <span className="font-mono text-[0.75rem] uppercase tracking-[0.06em]">
                      {item.label}
                    </span>
                  </span>
                  <ArrowRight
                    width={12}
                    height={12}
                    className="opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  )
}
