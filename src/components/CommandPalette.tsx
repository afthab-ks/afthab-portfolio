import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { identity, resumeAction } from '../content/config'
import type { Theme } from '../hooks/useTheme'
import {
  CommandIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
  XIcon,
} from './Icons'

interface CommandPaletteProps {
  open: boolean
  theme: Theme
  onClose: () => void
  onNavigate: (section: string) => void
  onCopyEmail: () => void
  onToggleTheme: () => void
}

interface CommandItem {
  id: string
  label: string
  hint: string
  code: string
  keywords: string
  run: () => void
}

const sectionCommands = [
  { id: 'profile', label: 'Go to Profile', hint: 'Case 01', code: '01' },
  { id: 'skills', label: 'Go to Attack Surface', hint: 'Case 02', code: '02' },
  { id: 'projects', label: 'Go to Projects', hint: 'Case 03', code: '03' },
  { id: 'training', label: 'Go to Training', hint: 'Case 04', code: '04' },
  { id: 'writeups', label: 'Go to Write-ups', hint: 'Case 05', code: '05' },
  { id: 'contact', label: 'Go to Contact', hint: 'Case 06', code: '06' },
] as const

export function CommandPalette({
  open,
  theme,
  onClose,
  onNavigate,
  onCopyEmail,
  onToggleTheme,
}: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const listId = useId()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  const commands: CommandItem[] = [
    ...sectionCommands.map((command) => ({
      id: command.id,
      label: command.label,
      hint: command.hint,
      code: command.code,
      keywords: `${command.id} ${command.label} ${command.hint}`,
      run: () => onNavigate(command.id),
    })),
    {
      id: 'copy-email',
      label: 'Copy email address',
      hint: identity.email,
      code: 'EML',
      keywords: `email copy contact ${identity.email}`,
      run: onCopyEmail,
    },
    {
      id: 'toggle-theme',
      label: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
      hint: 'Appearance',
      code: 'UI',
      keywords: 'theme light dark appearance colour color',
      run: onToggleTheme,
    },
    {
      id: 'resume',
      label: resumeAction.label,
      hint: resumeAction.external
        ? 'Google Drive · opens in a new tab'
        : `Email ${identity.email}`,
      code: 'CV',
      keywords: `resume cv request view email pdf google drive ${identity.email}`,
      run: () => {
        const link = document.createElement('a')
        link.href = resumeAction.href
        if (resumeAction.external) {
          link.target = '_blank'
          link.rel = 'noreferrer noopener'
        }
        link.click()
      },
    },
  ]

  const normalizedQuery = query.trim().toLowerCase()
  const filtered = commands.filter((command) =>
    command.keywords.toLowerCase().includes(normalizedQuery),
  )

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
      window.requestAnimationFrame(() => {
        inputRef.current?.focus()
      })
    }

    if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  function invoke(command: CommandItem) {
    onClose()
    command.run()
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((index) => (filtered.length === 0 ? 0 : (index + 1) % filtered.length))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((index) =>
        filtered.length === 0 ? 0 : (index - 1 + filtered.length) % filtered.length,
      )
    } else if (event.key === 'Enter' && filtered[active]) {
      event.preventDefault()
      invoke(filtered[active])
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="command-dialog m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 text-paper"
      aria-labelledby="command-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClose={() => {
        setQuery('')
        setActive(0)
      }}
      onKeyDown={handleKeyDown}
    >
      <div
        className="flex min-h-full items-end justify-center p-3 sm:items-center sm:p-6"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      >
        <div
          className="w-full max-w-xl border border-line bg-surface shadow-lift"
          role="document"
        >
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <div className="flex items-center gap-2">
              <CommandIcon width={14} height={14} className="text-accent" />
              <h2
                id="command-title"
                className="font-mono text-[0.75rem] uppercase tracking-[0.09em] text-paper"
              >
                Command index
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center text-muted transition-colors hover:text-accent"
              aria-label="Close command index"
            >
              <XIcon width={15} height={15} />
            </button>
          </div>

          <div className="flex items-center gap-3 border-b border-line px-4">
            <SearchIcon width={16} height={16} className="shrink-0 text-faint" />
            <label htmlFor="command-search" className="sr-only">
              Search commands
            </label>
            <input
              ref={inputRef}
              id="command-search"
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setActive(0)
              }}
              placeholder="Jump to a case file or run a command…"
              className="h-14 w-full bg-transparent text-sm text-paper outline-none placeholder:text-faint"
              autoComplete="off"
              spellCheck={false}
              aria-controls={listId}
            />
          </div>

          <ul id={listId} className="max-h-[min(22rem,50vh)] overflow-y-auto p-2" aria-label="Commands">
            {filtered.length === 0 ? (
              <li className="px-3 py-8 text-center text-sm text-muted">
                No command matches “{query}”.
              </li>
            ) : (
              filtered.map((command, index) => (
                <li key={command.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(index)}
                    onClick={() => invoke(command)}
                    className={`flex w-full items-center gap-3 px-3 py-3 text-left transition-colors ${
                      index === active ? 'bg-raised text-paper' : 'text-muted hover:bg-raised'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-9 shrink-0 items-center justify-center border font-mono text-[0.75rem] tracking-[0.05em] ${
                        index === active
                          ? 'border-accent text-accent'
                          : 'border-line-strong text-faint'
                      }`}
                    >
                      {command.code}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm">{command.label}</span>
                      <span className="mt-0.5 block truncate text-[0.75rem] text-faint">
                        {command.hint}
                      </span>
                    </span>
                    {index === active ? (
                      <span className="font-mono text-[0.75rem] uppercase tracking-[0.08em] text-accent">
                        Enter
                      </span>
                    ) : null}
                  </button>
                </li>
              ))
            )}
          </ul>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[0.75rem] uppercase tracking-[0.06em] text-faint">
              <span>
                <kbd className="border border-line px-1 py-0.5">↑↓</kbd> Navigate
              </span>
              <span>
                <kbd className="border border-line px-1 py-0.5">↵</kbd> Select
              </span>
              <span>
                <kbd className="border border-line px-1 py-0.5">Esc</kbd> Close
              </span>
            </div>
            <span className="flex items-center gap-1.5 font-mono text-[0.75rem] uppercase tracking-[0.06em] text-faint">
              {theme === 'dark' ? <MoonIcon width={12} height={12} /> : <SunIcon width={12} height={12} />}
              {theme}
            </span>
          </div>
        </div>
      </div>
    </dialog>
  )
}
