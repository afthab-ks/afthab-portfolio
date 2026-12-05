import { useEffect, useState } from 'react'

const stages = [
  {
    number: '01',
    kind: 'Endpoint',
    title: 'Windows laptop',
    detail: 'Wazuh agent',
    icon: 'laptop' as const,
  },
  {
    number: '02',
    kind: 'SIEM',
    title: 'Ubuntu server',
    detail: 'Wazuh server',
    icon: 'server' as const,
  },
  {
    number: '03',
    kind: 'Triage',
    title: 'Python',
    detail: 'Alert prioritizer',
    icon: 'code' as const,
  },
  {
    number: '04',
    kind: 'AI analysis',
    title: 'Gemini',
    detail: 'Explanation + next steps',
    icon: 'spark' as const,
  },
  {
    number: '05',
    kind: 'Dashboard',
    title: 'Grafana',
    detail: 'Incident reports',
    icon: 'chart' as const,
  },
] as const

const centers = [98, 294, 490, 686, 882]

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return reduced
}

function StageIcon({ kind }: { kind: (typeof stages)[number]['icon'] }) {
  if (kind === 'laptop') {
    return (
      <g
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="-15" y="-14" width="30" height="20" rx="1" />
        <path d="M-20 10h40l-4 4h-32Z" />
        <path d="M0 6v4" />
      </g>
    )
  }

  if (kind === 'server') {
    return (
      <g
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="-15" y="-17" width="30" height="11" rx="1" />
        <rect x="-15" y="-3" width="30" height="11" rx="1" />
        <path d="M-9-11.5h.1M-9 2.5h.1M12-11.5h.1M12 2.5h.1" />
      </g>
    )
  }

  if (kind === 'code') {
    return (
      <g
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m-9-8-8 10 8 10M9-8l8 10-8 10M4-12-4 16" />
      </g>
    )
  }

  if (kind === 'spark') {
    return (
      <g
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M0-18c1.8 9.5 6 13.7 15.5 15.5C6-0.7 1.8 3.5 0 13 4.5 3.5 0.7-0.7-8.8-2.5-2.8-4.3 1.4-8.5 0-18Z" />
        <path d="M15-16v6M12-13h6" />
      </g>
    )
  }

  return (
    <g
      fill="none"
      stroke="var(--accent)"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M-16 16V2M-6 16V-8M4 16V-2M14 16V-14" />
      <path d="M-19 19h38" />
    </g>
  )
}

export function SocArchitecture() {
  const reduceMotion = usePrefersReducedMotion()
  const transitions = centers.slice(0, -1).map((x, index) => {
    const x1 = x + 74
    const x2 = centers[index + 1] - 74
    return {
      id: `stage-${index}`,
      x1,
      x2,
      path: `M ${x1} 148 H ${x2}`,
      begin: `${index * 0.4}s`,
    }
  })

  return (
    <figure aria-labelledby="soc-architecture-title" className="border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
        <figcaption id="soc-architecture-title" className="eyebrow">
          Fig. 03 / Mini SOC pipeline
        </figcaption>
        <span className="font-mono text-[0.75rem] uppercase tracking-[0.09em] text-faint">
          Five stages + local visibility
        </span>
      </div>

      <div
        className="overflow-x-auto"
        tabIndex={0}
        role="group"
        aria-label="Mini SOC architecture diagram, horizontally scrollable on narrow screens"
      >
        <svg
          viewBox="0 0 980 400"
          role="img"
          aria-labelledby="soc-arch-title soc-arch-desc"
          className="min-w-[48rem]"
        >
          <title id="soc-arch-title">Mini SOC five-stage architecture</title>
          <desc id="soc-arch-desc">
            A Windows laptop with a Wazuh agent sends security events to a Wazuh server on
            Ubuntu. A Python alert prioritizer queues and ranks alerts, which are sent to
            Gemini for explanations and investigation steps. A Grafana dashboard shows the
            incident reports. NetAlertX in Docker provides local network visibility.
          </desc>

          <defs>
            <pattern id="soc-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="var(--line)" strokeWidth="0.6" />
            </pattern>
            <marker
              id="soc-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--line-strong)" />
            </marker>
          </defs>

          <rect width="980" height="400" fill="url(#soc-grid)" opacity="0.45" />

          <g aria-hidden="true">
            <text
              x="32"
              y="34"
              fill="var(--faint)"
              fontFamily="ui-monospace, monospace"
              fontSize="12"
              letterSpacing="1"
            >
              INGEST → PRIORITISE → EXPLAIN → REVIEW
            </text>
            <text
              x="948"
              y="34"
              textAnchor="end"
              fill="var(--faint)"
              fontFamily="ui-monospace, monospace"
              fontSize="12"
              letterSpacing="1"
            >
              AKS-2026 / LAB
            </text>
            <path d="M32 46h916" stroke="var(--line)" strokeDasharray="2 6" />
          </g>

          {transitions.map((transition) => (
            <line
              key={transition.id}
              x1={transition.x1}
              y1="148"
              x2={transition.x2}
              y2="148"
              stroke="var(--line-strong)"
              strokeWidth="1"
              markerEnd="url(#soc-arrow)"
            />
          ))}

          {!reduceMotion
            ? transitions.map((transition) => (
                <circle key={`${transition.id}-packet`} r="2.8" className="architecture-packet">
                  <animateMotion
                    dur="2.6s"
                    begin={transition.begin}
                    repeatCount="indefinite"
                    path={transition.path}
                  />
                </circle>
              ))
            : null}

          {stages.map((stage, index) => {
            const cx = centers[index]
            return (
              <g key={stage.number}>
                <rect
                  x={cx - 74}
                  y="100"
                  width="148"
                  height="96"
                  rx="1"
                  fill="var(--bg)"
                  stroke={index === 2 ? 'var(--accent)' : 'var(--line-strong)'}
                  strokeWidth={index === 2 ? '1.4' : '1'}
                />
                <text
                  x={cx - 63}
                  y="118"
                  fill="var(--faint)"
                  fontFamily="ui-monospace, monospace"
                  fontSize="12"
                  letterSpacing="1"
                >
                  {stage.number} / {stage.kind.toUpperCase()}
                </text>
                <g transform={`translate(${cx} 145)`}>
                  <StageIcon kind={stage.icon} />
                </g>
                <text
                  x={cx}
                  y="174"
                  textAnchor="middle"
                  fill="var(--text)"
                  fontFamily="'Instrument Sans Variable', sans-serif"
                  fontSize="12.5"
                  fontWeight="600"
                >
                  {stage.title}
                </text>
                <text
                  x={cx}
                  y="187"
                  textAnchor="middle"
                  fill="var(--muted)"
                  fontFamily="'Instrument Sans Variable', sans-serif"
                  fontSize="11"
                >
                  {stage.detail}
                </text>
              </g>
            )
          })}

          <path
            d="M 715 300 C 760 274 796 238 846 207"
            fill="none"
            stroke="var(--line-strong)"
            strokeWidth="1"
            strokeDasharray="3 5"
            markerEnd="url(#soc-arrow)"
          />

          <g>
            <rect
              x="612"
              y="300"
              width="208"
              height="70"
              rx="1"
              fill="var(--bg)"
              stroke="var(--line-strong)"
            />
            <text
              x="626"
              y="319"
              fill="var(--faint)"
              fontFamily="ui-monospace, monospace"
              fontSize="12"
              letterSpacing="1"
            >
              SIDE SIGNAL / DOCKER
            </text>
            <g transform="translate(642 345)">
              <circle cx="-10" cy="-2" r="3" fill="none" stroke="var(--accent)" />
              <circle cx="6" cy="-8" r="3" fill="none" stroke="var(--accent)" />
              <circle cx="8" cy="7" r="3" fill="none" stroke="var(--accent)" />
              <path d="M-7-2 3-7M9-5 8 4" stroke="var(--accent)" strokeWidth="1" fill="none" />
            </g>
            <text
              x="662"
              y="342"
              fill="var(--text)"
              fontFamily="'Instrument Sans Variable', sans-serif"
              fontSize="12"
              fontWeight="600"
            >
              NetAlertX
            </text>
            <text
              x="662"
              y="356"
              fill="var(--muted)"
              fontFamily="'Instrument Sans Variable', sans-serif"
              fontSize="12"
            >
              Local network visibility
            </text>
          </g>

          <g>
            <path d="M 54 318v-48" stroke="var(--accent)" strokeWidth="1" />
            <path d="M 54 270h12" stroke="var(--accent)" strokeWidth="1" />
            <text
              x="78"
              y="300"
              fill="var(--accent)"
              fontFamily="ui-monospace, monospace"
              fontSize="12"
              letterSpacing="0.8"
            >
              ANALYST VERDICT
            </text>
            <text
              x="78"
              y="318"
              fill="var(--muted)"
              fontFamily="'Instrument Sans Variable', sans-serif"
              fontSize="12"
            >
              AI explains. The analyst decides.
            </text>
            <text
              x="78"
              y="334"
              fill="var(--faint)"
              fontFamily="'Instrument Sans Variable', sans-serif"
              fontSize="11"
            >
              Gemini does not mark an alert malicious.
            </text>
          </g>

          <text
            x="810"
            y="272"
            fill="var(--faint)"
            fontFamily="ui-monospace, monospace"
            fontSize="12"
            letterSpacing="0.8"
          >
            DEVICE CONTEXT
          </text>
        </svg>
      </div>

      <div className="border-t border-line px-4 py-2.5">
        <p className="font-mono text-[0.75rem] uppercase tracking-[0.08em] text-faint md:hidden">
          Scroll diagram horizontally
        </p>
        <p className="hidden font-mono text-[0.75rem] uppercase tracking-[0.08em] text-faint md:block">
          Arrows show event flow; dashed branch adds local network visibility.
        </p>
      </div>

      <ol className="grid divide-y divide-line border-t border-line text-sm md:grid-cols-5 md:divide-x md:divide-y-0">
        {stages.map((stage) => (
          <li key={stage.number} className="p-4">
            <span className="font-mono text-[0.75rem] uppercase tracking-[0.09em] text-accent">
              {stage.number} / {stage.kind}
            </span>
            <span className="mt-1.5 block font-medium text-paper">{stage.title}</span>
            <span className="mt-0.5 block text-xs leading-relaxed text-muted">{stage.detail}</span>
          </li>
        ))}
      </ol>
    </figure>
  )
}
