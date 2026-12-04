import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { CaseFileSection } from './components/CaseFileSection'
import { CommandPalette } from './components/CommandPalette'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { CheckIcon, XIcon } from './components/Icons'
import { ProfileSection } from './components/ProfileSection'
import { ProjectsSection } from './components/ProjectsSection'
import { SecurityPosture } from './components/SecurityPosture'
import { SkillsSection } from './components/SkillsSection'
import { TrainingSection } from './components/TrainingSection'
import { WriteupsSection } from './components/WriteupsSection'
import { identity, siteMeta } from './content/config'
import { useRoute, navigateToSection } from './hooks/useRoute'
import { useTheme } from './hooks/useTheme'
import { copyText } from './lib/copy'

const WriteupPage = lazy(() => import('./pages/WriteupPage'))

interface Notice {
  id: number
  text: string
}

function App() {
  const route = useRoute()
  const { theme, toggleTheme } = useTheme()
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [notice, setNotice] = useState<Notice | null>(null)

  const notify = useCallback((text: string) => {
    setNotice({ id: Date.now(), text })
  }, [])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(null), 3800)
    return () => window.clearTimeout(timer)
  }, [notice])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (route.page === 'writeup') {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }

    document.title = siteMeta.title

    if (route.section) {
      const section = document.getElementById(route.section)
      if (section) {
        window.requestAnimationFrame(() => {
          section.scrollIntoView({ block: 'start' })
        })
      }
    }
  }, [route])

  const copyEmail = useCallback(async () => {
    const copied = await copyText(identity.email)
    notify(
      copied
        ? 'Email copied to clipboard.'
        : `Copy failed. The email is ${identity.email}`,
    )
  }, [notify])

  const handleNavigate = useCallback((section: string) => {
    navigateToSection(section)
  }, [])

  return (
    <div className="min-h-screen bg-ink">
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      <Header onOpenPalette={() => setPaletteOpen(true)} />

      <main id="main" tabIndex={-1}>
        {route.page === 'home' ? (
          <>
            <Hero />

            <div className="wrap">
              <CaseFileSection
                id="profile"
                number="01"
                kicker="Subject record"
                title="Profile"
                status="Current"
              >
                <ProfileSection />
              </CaseFileSection>

              <CaseFileSection
                id="skills"
                number="02"
                kicker="Capability map"
                title="Attack Surface"
                status="Mapped"
              >
                <SkillsSection />
              </CaseFileSection>

              <CaseFileSection
                id="projects"
                number="03"
                kicker="Build evidence"
                title="Projects"
                status="Lab build"
              >
                <ProjectsSection />
              </CaseFileSection>

              <CaseFileSection
                id="training"
                number="04"
                kicker="Training record"
                title="Training"
                status="Ongoing"
              >
                <TrainingSection />
              </CaseFileSection>

              <CaseFileSection
                id="writeups"
                number="05"
                kicker="Field notes"
                title="Write-ups"
                status="Pending"
              >
                <WriteupsSection />
              </CaseFileSection>

              <CaseFileSection
                id="contact"
                number="06"
                kicker="Open channel"
                title="Contact"
                status="Open"
                last
              >
                <ContactSection onCopyEmail={copyEmail} />
              </CaseFileSection>
            </div>
          </>
        ) : (
          <Suspense
            fallback={
              <div className="wrap min-h-[60vh] py-20" role="status" aria-live="polite">
                <p className="eyebrow">Opening field note…</p>
              </div>
            }
          >
            <WriteupPage slug={route.slug} />
          </Suspense>
        )}
      </main>

      <SecurityPosture />
      <Footer />

      <CommandPalette
        open={paletteOpen}
        theme={theme}
        onClose={() => setPaletteOpen(false)}
        onNavigate={handleNavigate}
        onCopyEmail={copyEmail}
        onToggleTheme={toggleTheme}
      />

      {notice ? (
        <div
          key={notice.id}
          role="status"
          aria-live="polite"
          className="toast fixed bottom-4 left-1/2 z-[110] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-3 border border-line-strong bg-surface px-4 py-3 text-sm text-paper shadow-lift"
        >
          <CheckIcon width={15} height={15} className="shrink-0 text-accent" />
          <span className="min-w-0 flex-1">{notice.text}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="flex h-7 w-7 shrink-0 items-center justify-center text-muted transition-colors hover:text-accent"
            aria-label="Dismiss notification"
          >
            <XIcon width={14} height={14} />
          </button>
        </div>
      ) : null}
    </div>
  )
}

export default App
