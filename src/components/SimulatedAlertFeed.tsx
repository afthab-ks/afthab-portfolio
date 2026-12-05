import { useState } from 'react'
import { sampleAlerts } from '../content/projects'
import { RotateIcon, TerminalIcon } from './Icons'

export function SimulatedAlertFeed() {
  const [run, setRun] = useState(0)

  return (
    <div className="relative overflow-hidden border border-line bg-[var(--diagram-bg)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div className="flex items-center gap-2.5">
          <TerminalIcon width={15} height={15} className="text-accent" />
          <p className="eyebrow">Priority queue / sample</p>
        </div>
        <span className="stamp">Simulated</span>
      </div>

      <div className="sample-banner border-b border-line px-4 py-3">
        <p className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.09em] text-accent">
          Simulated sample data
        </p>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          Static demonstration of alert prioritisation. Not live telemetry; no real
          incident is represented.
        </p>
      </div>

      <div className="relative px-4 py-2">
        <div className="scan-line" aria-hidden="true" />
        <ol key={run} aria-label="Simulated sample alert priority queue">
          {sampleAlerts.map((alert) => (
            <li key={alert.id} className="feed-row border-b border-line py-3.5 last:border-b-0">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 font-mono text-[0.75rem] tabular-nums text-faint">
                  P{alert.priority}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[0.83rem] font-medium leading-snug text-paper">
                      {alert.title}
                    </p>
                    <span
                      className={`shrink-0 border px-1.5 py-0.5 font-mono text-[0.75rem] uppercase tracking-[0.06em] ${
                        alert.severity === 'High'
                          ? 'severity-high'
                          : 'border-line-strong text-muted'
                      }`}
                    >
                      {alert.severity}
                    </span>
                  </div>

                  <p className="mt-1 font-mono text-[0.75rem] uppercase tracking-[0.06em] text-faint">
                    {alert.source}
                  </p>

                  <div className="mt-2 flex items-center gap-2">
                    <span className="h-1 flex-1 overflow-hidden bg-line" aria-hidden="true">
                      <span className="priority-fill" data-priority={alert.priority} />
                    </span>
                    <span className="font-mono text-[0.75rem] uppercase tracking-[0.06em] text-faint">
                      rank
                    </span>
                  </div>

                  <p className="mt-1.5 text-[0.75rem] leading-relaxed text-muted">
                    {alert.rationale}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
        <span className="font-mono text-[0.75rem] uppercase tracking-[0.08em] text-faint">
          Gemini explains · analyst decides
        </span>
        <button
          type="button"
          onClick={() => setRun((value) => value + 1)}
          className="inline-flex min-h-9 items-center gap-1.5 border border-line px-2.5 py-1.5 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-muted transition-colors hover:border-accent hover:text-accent"
        >
          <RotateIcon width={12} height={12} />
          Replay sample
        </button>
      </div>
    </div>
  )
}
