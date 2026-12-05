import { identity } from '../content/config'
import { CommandIcon, GridIcon } from './Icons'
import { ThemeToggle } from './ThemeToggle'

const navItems = [
  { id: 'profile', number: '01', label: 'Profile' },
  { id: 'skills', number: '02', label: 'Skills' },
  { id: 'projects', number: '03', label: 'Projects' },
  { id: 'training', number: '04', label: 'Training' },
  { id: 'writeups', number: '05', label: 'Write-ups' },
  { id: 'contact', number: '06', label: 'Contact' },
] as const

interface HeaderProps {
  onOpenPalette: () => void
}

export function Header({ onOpenPalette }: HeaderProps) {
  return (
    <header className="site-header sticky top-0 z-40 border-b border-line">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="group flex items-baseline gap-2.5">
          <span className="font-mono text-[0.75rem] font-semibold tracking-[0.14em] text-paper">
            AKS
          </span>
          <span className="sr-only">— {identity.name}, back to top</span>
          <span className="hidden font-mono text-[0.75rem] uppercase tracking-[0.12em] text-faint sm:inline">
            Incident Case File
          </span>
          <span
            className="mb-0.5 h-1.5 w-1.5 rounded-full bg-accent transition-transform group-hover:scale-125"
            aria-hidden="true"
          />
        </a>

        <nav aria-label="Case file sections" className="hidden lg:block">
          <ul className="flex items-center gap-5">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="group inline-flex items-baseline gap-1.5 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-muted transition-colors hover:text-accent"
                >
                  <span className="text-faint transition-colors group-hover:text-accent">
                    {item.number}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="group inline-flex h-11 items-center gap-2 border border-line px-3 text-muted transition-colors hover:border-accent hover:text-accent"
            aria-haspopup="dialog"
            aria-keyshortcuts="Control+K Meta+K"
          >
            <GridIcon width={15} height={15} className="sm:hidden" />
            <CommandIcon width={15} height={15} className="hidden sm:block" />
            <span className="font-mono text-[0.75rem] uppercase tracking-[0.09em]">
              <span className="sm:hidden">Index</span>
              <span className="hidden sm:inline">Command</span>
            </span>
            <kbd className="hidden border border-line px-1.5 py-0.5 font-mono text-[0.75rem] tracking-normal text-faint sm:inline">
              Ctrl K
            </kbd>
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
