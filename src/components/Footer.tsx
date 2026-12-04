import { identity, siteMeta } from '../content/config'

const footerLinks = [
  { href: '#profile', label: 'Profile' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#training', label: 'Training' },
  { href: '#writeups', label: 'Write-ups' },
  { href: '#contact', label: 'Contact' },
] as const

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap py-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-paper">
              {identity.name}
            </p>
            <p className="mt-1.5 font-mono text-[0.56rem] uppercase tracking-[0.1em] text-faint">
              Incident case file / {siteMeta.caseId} / 2026
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-mono text-[0.56rem] uppercase tracking-[0.09em] text-muted transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.54rem] uppercase tracking-[0.08em] text-faint">
            © 2026 Afthab K S. Facts as supplied. No fictional metrics.
          </p>
          <a
            href="#top"
            className="font-mono text-[0.54rem] uppercase tracking-[0.08em] text-faint transition-colors hover:text-accent"
          >
            Return to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
