import { projects } from '../content/projects'
import { CheckIcon } from './Icons'
import { SimulatedAlertFeed } from './SimulatedAlertFeed'
import { SocArchitecture } from './SocArchitecture'

export function ProjectsSection() {
  const miniSoc = projects[0]
  const parkEase = projects[1]

  return (
    <div className="space-y-12 md:space-y-16">
      <article className="border border-line bg-surface" aria-labelledby="project-mini-soc">
        <header className="border-b border-line p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="eyebrow">Project / {miniSoc.number} · Security monitoring lab</p>
              <h3
                id="project-mini-soc"
                className="mt-2 font-display text-[clamp(2.2rem,5vw,3.8rem)] font-light leading-none tracking-[-0.03em] text-paper"
              >
                {miniSoc.title}
              </h3>
              <p className="mt-2 text-base text-muted">{miniSoc.subtitle}</p>
            </div>
            <span className="stamp">Lab build</span>
          </div>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">{miniSoc.summary}</p>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Mini SOC technology stack">
            {miniSoc.stack.map((item) => (
              <li key={item} className="tag">
                {item}
              </li>
            ))}
          </ul>
        </header>

        <div className="p-4 sm:p-6">
          <SocArchitecture />

          <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(19rem,0.85fr)]">
            <div>
              <div className="flex items-center gap-3 border-b border-line pb-3">
                <span className="font-mono text-[0.75rem] uppercase tracking-[0.09em] text-accent">
                  Method
                </span>
                <span className="h-px flex-1 bg-line" aria-hidden="true" />
              </div>
              <ul className="mt-4 space-y-4">
                {miniSoc.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <CheckIcon width={15} height={15} className="mt-0.5 shrink-0 text-accent" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border border-line bg-[var(--diagram-bg)] p-4">
                <p className="eyebrow text-accent">Human-in-the-loop</p>
                <p className="mt-2 font-display text-xl leading-snug text-paper">{miniSoc.note}</p>
              </div>
            </div>

            <div>
              <SimulatedAlertFeed />
            </div>
          </div>
        </div>
      </article>

      <article className="border border-line" aria-labelledby="project-parkease">
        <header className="border-b border-line p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="eyebrow">Project / {parkEase.number} · Full-stack platform</p>
              <h3
                id="project-parkease"
                className="mt-2 font-display text-[clamp(2.2rem,5vw,3.8rem)] font-light leading-none tracking-[-0.03em] text-paper"
              >
                {parkEase.title}
              </h3>
              <p className="mt-2 text-base text-muted">{parkEase.subtitle}</p>
            </div>
            <span className="stamp">Project</span>
          </div>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">{parkEase.summary}</p>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="ParkEase technology stack">
            {parkEase.stack.map((item) => (
              <li key={item} className="tag">
                {item}
              </li>
            ))}
          </ul>
        </header>

        <div className="grid md:grid-cols-2">
          <div className="border-b border-line p-5 sm:p-6 md:border-b-0 md:border-r">
            <p className="eyebrow">Capability notes</p>
            <ul className="mt-4 space-y-3">
              {parkEase.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-2 h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
                  {bullet}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid-paper p-5 sm:p-6">
            <p className="eyebrow">Role model</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {['Admin', 'User', 'Parking Owner', 'Service Center'].map((role, index) => (
                <div key={role} className="border border-line bg-surface p-3">
                  <span className="font-mono text-[0.75rem] text-faint">
                    R{String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-1 text-sm font-medium text-paper">{role}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted">
              Role-based access control across four roles, with GPS slot search, OpenCV
              number-plate detection, automated fee calculation and online payments.
            </p>
          </div>
        </div>
      </article>
    </div>
  )
}
