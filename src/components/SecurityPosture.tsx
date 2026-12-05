import { ArrowUpRight, ShieldIcon } from './Icons'

const postureItems = [
  {
    label: 'No trackers',
    detail:
      'No analytics, advertising pixels or third-party measurement scripts.',
  },
  {
    label: 'No third-party requests',
    detail:
      'No external scripts, runtime CDN requests or third-party asset hosts. Everything loads from this origin.',
  },
  {
    label: 'Static files',
    detail:
      'Built as static files. No backend, database, authentication layer or contact form.',
  },
  {
    label: 'Self-hosted fonts',
    detail:
      'Newsreader and Instrument Sans are served from this site, not from a font CDN.',
  },
] as const

export function SecurityPosture() {
  return (
    <section aria-labelledby="security-posture-title" className="border-t border-line">
      <div className="wrap py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-14">
          <div>
            <div className="flex items-center gap-2.5">
              <ShieldIcon width={18} height={18} className="text-accent" />
              <p className="eyebrow text-accent">Security posture</p>
            </div>
            <h2
              id="security-posture-title"
              className="mt-3 font-display text-3xl font-light leading-tight tracking-[-0.02em] text-paper"
            >
              The site is part of the work.
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              A short, verifiable note on how this portfolio is built and served.
            </p>
          </div>

          <div>
            <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {postureItems.map((item, index) => (
                <li key={item.label} className="border-t border-line pt-3">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-[0.75rem] text-faint">
                      SP-{String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-sm font-medium text-paper">{item.label}</h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{item.detail}</p>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4">
              <a
                href={`${import.meta.env.BASE_URL}.well-known/security.txt`}
                className="arrow-link"
              >
                security.txt
                <ArrowUpRight width={13} height={13} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
