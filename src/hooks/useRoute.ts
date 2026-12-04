import { useEffect, useState } from 'react'

export type Route =
  | { page: 'home'; section?: string }
  | { page: 'writeup'; slug: string }

function readRoute(): Route {
  const raw = window.location.hash.replace(/^#/, '')

  if (raw.startsWith('/writeups/')) {
    const slug = raw.slice('/writeups/'.length)
    if (slug) {
      try {
        return { page: 'writeup', slug: decodeURIComponent(slug) }
      } catch {
        return { page: 'writeup', slug }
      }
    }
  }

  if (!raw || raw === '/' || raw === 'top') {
    return { page: 'home' }
  }

  return { page: 'home', section: raw }
}

export function useRoute() {
  const [route, setRoute] = useState<Route>(() => readRoute())

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return route
}

export function navigateToSection(section: string) {
  const target = section === 'top' ? 'top' : section
  if (window.location.hash === `#${target}`) {
    document.getElementById(target)?.scrollIntoView({ block: 'start' })
    return
  }
  window.location.hash = target
}

export function openWriteup(slug: string) {
  window.location.hash = `/writeups/${encodeURIComponent(slug)}`
}
