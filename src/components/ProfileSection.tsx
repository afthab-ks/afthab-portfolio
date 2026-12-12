import { resumeAction } from '../content/config'
import {
  currentFocus,
  facts,
  languages,
  softSkills,
  summary,
  targetRoles,
} from '../content/profile'
import { ArrowRight, MailIcon } from './Icons'

export function ProfileSection() {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(17rem,0.65fr)] lg:gap-14">
      <div>
        <p className="max-w-3xl font-display text-[clamp(1.45rem,2.6vw,2.1rem)] font-light leading-[1.35] tracking-[-0.015em] text-paper">
          {summary}
        </p>

        <div className="mt-8 border-l-2 border-accent bg-surface px-5 py-4">
          <p className="eyebrow text-accent">Current focus</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{currentFocus}</p>
        </div>

        <div className="mt-10">
          <h3 className="eyebrow">Target roles</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {targetRoles.map((role) => (
              <li key={role} className="tag border-line-strong px-2.5 py-1.5">
                {role}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-9 grid gap-8 sm:grid-cols-2">
          <div>
            <h3 className="eyebrow">Working style</h3>
            <ul className="mt-3 space-y-2.5">
              {softSkills.map((skill) => (
                <li key={skill} className="flex items-center gap-2.5 text-sm text-muted">
                  <span className="h-px w-4 bg-accent" aria-hidden="true" />
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow">Languages</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {languages.map((language) => (
                <li key={language} className="tag px-2.5 py-1.5">
                  {language}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10">
          <a
            href={resumeAction.href}
            {...(resumeAction.external
              ? { target: '_blank', rel: 'noreferrer noopener' }
              : {})}
            className="arrow-link"
          >
            {resumeAction.label}
            <MailIcon width={14} height={14} />
            {resumeAction.external ? (
              <span className="sr-only">(opens Google Drive in a new tab)</span>
            ) : null}
          </a>
        </div>
      </div>

      <aside aria-label="Profile facts" className="self-start border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <p className="eyebrow">Dossier extract</p>
          <span className="font-mono text-[0.75rem] tracking-[0.09em] text-faint">04 ENTRIES</span>
        </div>

        <dl>
          {facts.map((fact) => (
            <div key={fact.code} className="border-b border-line px-5 py-5 last:border-b-0">
              <dt className="flex items-center justify-between gap-3">
                <span className="eyebrow">{fact.label}</span>
                <span className="font-mono text-[0.75rem] tracking-[0.09em] text-faint">
                  {fact.code}
                </span>
              </dt>
              <dd className="mt-2 text-sm font-medium leading-snug text-paper">{fact.value}</dd>
              <dd className="mt-1 text-xs leading-relaxed text-muted">{fact.detail}</dd>
            </div>
          ))}
        </dl>

        <div className="border-t border-line px-5 py-4">
          <a href="#training" className="arrow-link">
            View training record
            <ArrowRight width={14} height={14} />
          </a>
        </div>
      </aside>
    </div>
  )
}
