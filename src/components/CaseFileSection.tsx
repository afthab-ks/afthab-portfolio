import type { ReactNode } from 'react'

interface CaseFileSectionProps {
  id: string
  number: string
  kicker: string
  title: string
  status: string
  children: ReactNode
  last?: boolean
}

export function CaseFileSection({
  id,
  number,
  kicker,
  title,
  status,
  children,
  last = false,
}: CaseFileSectionProps) {
  const headingId = `${id}-heading`

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="case-block"
    >
      <div className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-4 sm:gap-6 md:grid-cols-[4.75rem_minmax(0,1fr)] md:gap-8">
        <div className="relative flex justify-center">
          <div
            aria-hidden="true"
            className={last ? 'absolute left-1/2 top-0 h-10 w-px bg-line md:h-12' : 'absolute inset-y-0 left-1/2 w-px bg-line'}
          />
          <span className="case-number mt-0.5">{number}</span>
        </div>

        <div className={last ? 'min-w-0 pb-8' : 'min-w-0 pb-20 md:pb-28'}>
          <header className="border-b border-line pb-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="eyebrow">
                Case {number} / {kicker}
              </p>
              <span className="stamp">{status}</span>
            </div>
            <h2
              id={headingId}
              className="mt-4 font-display text-[clamp(2.4rem,6vw,4.8rem)] font-light leading-[0.95] tracking-[-0.035em] text-paper"
            >
              {title}
            </h2>
          </header>

          <div className="pt-8 md:pt-10">{children}</div>
        </div>
      </div>
    </section>
  )
}
