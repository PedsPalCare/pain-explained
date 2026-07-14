import { useEffect, useMemo, useRef, useState } from 'react'
import { navItems, PageId } from './content/siteContent'
import { SiteFooter, SiteHeader } from './components/SiteChrome'
import { HomePage, PainBasicsPage, SignalPage, TypesPage, PersistentPage, TreatmentPage, ToolkitPage, TalkPage, SafetyPage, FaqPage, SourcesPage } from './components/Pages'

type Settings = {
  theme: 'light' | 'dark'
  dyslexia: boolean
  textSize: 0 | 1 | 2
  reduceMotion: boolean
}

const defaultSettings: Settings = { theme: 'light', dyslexia: false, textSize: 0, reduceMotion: false }

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
}

function currentPage(): PageId {
  const slug = window.location.hash.replace(/^#\//, '').split('?')[0]
  return navItems.some((item) => item.id === slug) ? slug as PageId : 'home'
}

function App() {
  const [page, setPage] = useState<PageId>(currentPage)
  const [menuOpen, setMenuOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [settings, setSettings] = useState<Settings>(() => {
    try {
      const saved = window.localStorage.getItem('pain-explained-settings')
      return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings
    } catch { return defaultSettings }
  })
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onHash = () => {
      setPage(currentPage())
      setMenuOpen(false)
      window.scrollTo({ top: 0, behavior: settings.reduceMotion || prefersReducedMotion() ? 'auto' : 'smooth' })
      window.setTimeout(() => mainRef.current?.focus(), 30)
    }
    window.addEventListener('hashchange', onHash)
    if (!window.location.hash) window.history.replaceState(null, '', '#/home')
    return () => window.removeEventListener('hashchange', onHash)
  }, [settings.reduceMotion])

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = settings.theme
    root.dataset.dyslexia = String(settings.dyslexia)
    root.dataset.textSize = String(settings.textSize)
    root.dataset.reduceMotion = String(settings.reduceMotion)
    try { window.localStorage.setItem('pain-explained-settings', JSON.stringify(settings)) } catch { /* preferences still work in memory */ }
  }, [settings])

  useEffect(() => {
    const label = navItems.find((item) => item.id === page)?.label ?? 'Home'
    document.title = `${label} — Pain, Explained`
  }, [page])

  const content = useMemo(() => {
    switch (page) {
      case 'pain-basics': return <PainBasicsPage />
      case 'signal': return <SignalPage />
      case 'types': return <TypesPage />
      case 'persistent': return <PersistentPage />
      case 'treatment': return <TreatmentPage />
      case 'toolkit': return <ToolkitPage />
      case 'talk': return <TalkPage />
      case 'safety': return <SafetyPage />
      case 'faq': return <FaqPage />
      case 'sources': return <SourcesPage />
      default: return <HomePage />
    }
  }, [page])

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">Skip to main content</a>
      <div className="review-banner" role="status">
        <span className="review-dot" aria-hidden="true" />
        Draft—awaiting clinical review
      </div>
      <SiteHeader
        page={page}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        settingsOpen={settingsOpen}
        setSettingsOpen={setSettingsOpen}
        settings={settings}
        setSettings={setSettings}
      />
      <main id="main" ref={mainRef} tabIndex={-1} className={`page page-${page}`}>
        {content}
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
