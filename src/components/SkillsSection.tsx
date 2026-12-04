import { useId, useState } from 'react'
import { allSkills, allTools, programming } from '../content/profile'
import { skillLegend, skillNodes, type SkillNode } from '../content/skills'
import { CheckIcon } from './Icons'

const hub = { x: 400, y: 252 }

function SkillDetail({ node }: { node: SkillNode }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="eyebrow">Node selected</p>
        <span className="flex items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          Mapped
        </span>
      </div>

      <h3 className="mt-3 font-display text-3xl font-light leading-none tracking-[-0.02em] text-paper">
        {node.label}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{node.focus}</p>

      <div className="mt-5">
        <p className="eyebrow">Tools in this area</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {node.tools.map((tool) => (
            <li key={tool} className="tag">
              {tool}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 border-t border-line pt-4">
        <p className="eyebrow">Lab evidence</p>
        <ul className="mt-2.5 space-y-2.5">
          {node.evidence.map((item) => (
            <li key={item} className="flex gap-2.5 text-xs leading-relaxed text-muted">
              <CheckIcon width={13} height={13} className="mt-0.5 shrink-0 text-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
        {node.related.map((item, index) => (
          <span
            key={item}
            className="font-mono text-[0.58rem] uppercase tracking-[0.08em] text-faint"
          >
            {item}
            {index < node.related.length - 1 ? (
              <span className="ml-1.5 text-line-strong" aria-hidden="true">
                /
              </span>
            ) : null}
          </span>
        ))}
      </div>
    </div>
  )
}

export function SkillsSection() {
  const [activeId, setActiveId] = useState<SkillNode['id']>('web')
  const headingId = useId()
  const activeNode = skillNodes.find((node) => node.id === activeId) ?? skillNodes[0]

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <p className="max-w-xl text-sm leading-relaxed text-muted">
          Five connected areas, built through labs, coursework and the Mini SOC project.
          Select a node to inspect the tooling and evidence behind it.
        </p>
        <p className="hidden font-mono text-[0.58rem] uppercase tracking-[0.1em] text-faint md:block">
          Fig. 02 / interactive index
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)]">
        <div className="relative border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <span className="eyebrow">Attack surface map</span>
            <span className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-faint">
              {skillLegend.desktop}
            </span>
          </div>

          <svg
            viewBox="0 0 800 510"
            role="group"
            aria-labelledby={headingId}
            className="hidden h-auto w-full md:block"
          >
            <title id={headingId}>
              Attack surface map: five skill areas connected to a central analyst node
            </title>

            <defs>
              <pattern id="skill-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--line)" strokeWidth="0.7" />
              </pattern>
            </defs>

            <rect width="800" height="510" fill="url(#skill-grid)" opacity="0.42" />
            <rect x="0.5" y="0.5" width="799" height="509" fill="none" stroke="var(--line)" />

            <g aria-hidden="true">
              <circle
                cx={hub.x}
                cy={hub.y}
                r="58"
                fill="none"
                stroke="var(--line-strong)"
                strokeWidth="1"
              />
              <circle
                cx={hub.x}
                cy={hub.y}
                r="110"
                fill="none"
                stroke="var(--line)"
                strokeDasharray="2 8"
              />
              <circle
                cx={hub.x}
                cy={hub.y}
                r="172"
                fill="none"
                stroke="var(--line)"
                strokeDasharray="1 10"
              />
              <circle
                cx={hub.x}
                cy={hub.y}
                r="228"
                fill="none"
                stroke="var(--line)"
                strokeDasharray="1 12"
                opacity="0.7"
              />
              <path d={`M ${hub.x} 24 V 486`} stroke="var(--line)" strokeDasharray="2 10" />
              <path d={`M 24 ${hub.y} H 776`} stroke="var(--line)" strokeDasharray="2 10" />

              {skillNodes.map((node) => (
                <line
                  key={node.id}
                  x1={hub.x}
                  y1={hub.y}
                  x2={node.x}
                  y2={node.y}
                  className="skill-edge"
                />
              ))}
            </g>

            <g aria-hidden="true">
              <circle cx={hub.x} cy={hub.y} r="52" fill="var(--surface)" stroke="var(--line-strong)" />
              <text
                x={hub.x}
                y={hub.y - 6}
                textAnchor="middle"
                fill="var(--faint)"
                fontFamily="ui-monospace, monospace"
                fontSize="8.5"
                letterSpacing="2"
              >
                ATTACK
              </text>
              <text
                x={hub.x}
                y={hub.y + 7}
                textAnchor="middle"
                fill="var(--faint)"
                fontFamily="ui-monospace, monospace"
                fontSize="8.5"
                letterSpacing="2"
              >
                SURFACE
              </text>
              <text
                x={hub.x}
                y={hub.y + 21}
                textAnchor="middle"
                fill="var(--accent)"
                fontFamily="ui-monospace, monospace"
                fontSize="7.5"
                letterSpacing="1.5"
              >
                05 NODES
              </text>
            </g>

            {skillNodes.map((node, index) => {
              const isActive = activeId === node.id
              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x} ${node.y})`}
                  className="skill-node"
                  data-active={isActive ? 'true' : undefined}
                  onMouseEnter={() => setActiveId(node.id)}
                  onClick={() => setActiveId(node.id)}
                >
                  <title>{node.label}</title>
                  <circle
                    className="node-focus-ring"
                    r="55"
                    fill="none"
                    stroke="transparent"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  />
                  <circle className="node-halo" r="45" aria-hidden="true" />
                  <circle className="node-core" r="28" aria-hidden="true" />
                  <text className="node-code" y="3.5" textAnchor="middle" aria-hidden="true">
                    {node.code}
                  </text>
                  <text className="node-label" y="64" textAnchor="middle" aria-hidden="true">
                    <tspan x="0">{node.shortLabel[0]}</tspan>
                    <tspan x="0" dy="15">
                      {node.shortLabel[1]}
                    </tspan>
                  </text>
                  <text
                    className="node-index"
                    x="-56"
                    y="-42"
                    textAnchor="middle"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </text>
                  <circle
                    className="node-hit"
                    r="52"
                    fill="transparent"
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.label}: show tools and lab evidence`}
                    aria-pressed={isActive}
                    aria-controls="skill-detail"
                    onFocus={() => setActiveId(node.id)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        setActiveId(node.id)
                      }
                    }}
                  />
                </g>
              )
            })}
          </svg>

          <div className="border-t border-line p-4 md:hidden">
            <p className="text-sm leading-relaxed text-muted">{skillLegend.mobile}</p>
          </div>

          <div className="hidden items-center justify-between border-t border-line px-4 py-3 md:flex">
            <span className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-faint">
              Hover / focus / tab
            </span>
            <span className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-faint">
              LAB-ONLY EVIDENCE
            </span>
          </div>
        </div>

        <div
          id="skill-detail"
          className="hidden border border-line bg-surface p-5 md:block"
          aria-live="polite"
        >
          <div key={activeNode.id} className="skill-detail-enter">
            <SkillDetail node={activeNode} />
          </div>
        </div>
      </div>

      <div className="mt-8 border border-line">
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <p className="eyebrow">Plain-text attack surface index</p>
          <span className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-faint">
            Screen reader / mobile
          </span>
        </div>
        <dl className="divide-y divide-line md:sr-only">
          {skillNodes.map((node, index) => (
            <div key={node.id} className="grid gap-3 p-5 sm:grid-cols-[10rem_minmax(0,1fr)]">
              <dt>
                <span className="font-mono text-[0.58rem] text-faint">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="mt-1 block font-display text-xl font-medium text-paper">
                  {node.label}
                </span>
                <span className="mt-2 flex flex-wrap gap-1.5">
                  {node.tools.map((tool) => (
                    <span key={tool} className="tag">
                      {tool}
                    </span>
                  ))}
                </span>
              </dt>
              <dd className="text-sm leading-relaxed text-muted">
                <p>{node.focus}</p>
                <ul className="mt-2.5 space-y-2">
                  {node.evidence.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <h3 className="eyebrow">Complete skill index</h3>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {allSkills.map((skill) => (
              <li key={skill} className="tag">
                {skill}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow">Tool index</h3>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {allTools.map((tool) => (
              <li key={tool} className="tag">
                {tool}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow">Programming foundation</h3>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {programming.map((language) => (
              <li key={language} className="tag">
                {language}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
