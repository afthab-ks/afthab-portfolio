import { useSyncExternalStore } from 'react'

export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'aks-theme'
const listeners = new Set<() => void>()

function readTheme(): Theme {
  if (typeof document === 'undefined') return 'dark'
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

function readStoredTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    return null
  }
}

let currentTheme: Theme = readTheme()

function emit() {
  listeners.forEach((listener) => listener())
}

function applyTheme(theme: Theme, persist: boolean) {
  currentTheme = theme
  document.documentElement.dataset.theme = theme

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // Storage can be unavailable in private or hardened browser contexts.
    }
  }

  emit()
}

export function toggleTheme() {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true)
}

export function useTheme() {
  const theme = useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => currentTheme,
    () => 'dark' as Theme,
  )

  return { theme, toggleTheme }
}

if (typeof window !== 'undefined') {
  const media = window.matchMedia('(prefers-color-scheme: light)')
  media.addEventListener('change', (event) => {
    if (!readStoredTheme()) {
      applyTheme(event.matches ? 'light' : 'dark', false)
    }
  })
}
