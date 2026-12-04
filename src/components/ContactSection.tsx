import { identity, resume, visibleOptionalLinks } from '../content/config'
import { currentFocus, targetRoles } from '../content/profile'
import {
  ArrowUpRight,
  CopyIcon,
  DownloadIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from './Icons'

interface ContactSectionProps {
  onCopyEmail: () => void
}

export function ContactSection({ onCopyEmail }: ContactSectionProps) {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(18rem,0.75fr)] lg:gap-14">
      <div>
        <p className="max-w-2xl font-display text-[clamp(1.7rem,3vw,2.5rem)] font-light leading-[1.3] tracking-[-0.02em] text-paper">
          Seeking an entry-level cybersecurity role. The fastest route is email.
        </p>

        <div className="mt-8 border-y border-line py-7">
          <p className="eyebrow">Email</p>
          <div className="mt-2 flex flex-col items-start gap-4">
            <a
              href={`mailto:${identity.email}`}
              className="max-w-full break-all font-display text-[clamp(1.45rem,4vw,2.8rem)] font-light leading-tight text-paper transition-colors hover:text-accent"
            >
              {identity.email}
            </a>
            <button
              type="button"
              onClick={onCopyEmail}
              className="btn btn-secondary shrink-0"
            >
              <CopyIcon width={14} height={14} />
              Copy email
            </button>
          </div>
        </div>

        <ul className="divide-y divide-line">
          <li className="flex flex-wrap items-center justify-between gap-3 py-4">
            <span className="flex items-center gap-2.5 text-sm text-muted">
              <PhoneIcon width={15} height={15} className="text-accent" />
              Phone
            </span>
            <span className="font-mono text-xs tracking-[0.04em] text-paper">{identity.phone}</span>
          </li>
          <li className="flex flex-wrap items-center justify-between gap-3 py-4">
            <span className="flex items-center gap-2.5 text-sm text-muted">
              <MapPinIcon width={15} height={15} className="text-accent" />
              Location
            </span>
            <span className="text-sm text-paper">{identity.location}</span>
          </li>
          <li className="flex flex-wrap items-center justify-between gap-3 py-4">
            <span className="flex items-center gap-2.5 text-sm text-muted">
              <LinkedInIcon width={15} height={15} className="text-accent" />
              LinkedIn
            </span>
            <a
              href={identity.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-sm text-paper transition-colors hover:text-accent"
            >
              afthab-ks
              <ArrowUpRight width={13} height={13} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        </ul>

        {visibleOptionalLinks.length > 0 ? (
          <div className="mt-6">
            <p className="eyebrow">Profiles</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {visibleOptionalLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="tag border-line-strong px-2.5 py-1.5 transition-colors hover:border-accent hover:text-accent"
                  >
                    {link.label}
                    <ArrowUpRight width={12} height={12} className="ml-1" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${identity.email}`} className="btn btn-primary">
            <MailIcon width={15} height={15} />
            Email Afthab
          </a>
          {resume.available ? (
            <a
              href={resume.href}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-secondary"
            >
              <DownloadIcon width={15} height={15} />
              {resume.label}
              <span className="sr-only">(opens Google Drive in a new tab)</span>
            </a>
          ) : null}
        </div>
      </div>

      <aside className="self-start border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <p className="eyebrow">Engagement brief</p>
          <span className="font-mono text-[0.56rem] uppercase tracking-[0.1em] text-accent">
            Open
          </span>
        </div>

        <div className="border-b border-line px-5 py-5">
          <p className="eyebrow">Target roles</p>
          <ul className="mt-3 space-y-2">
            {targetRoles.map((role) => (
              <li key={role} className="flex items-center gap-2.5 text-sm text-paper">
                <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                {role}
              </li>
            ))}
          </ul>
        </div>

        <div className="border-b border-line px-5 py-5">
          <p className="eyebrow">Current focus</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{currentFocus}</p>
        </div>

        <div className="px-5 py-5">
          <p className="eyebrow">Contact policy</p>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            No contact form and no data collection on this site. Email and social links
            only.
          </p>
        </div>
      </aside>
    </div>
  )
}
