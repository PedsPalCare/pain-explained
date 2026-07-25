import { Dispatch, SetStateAction, useEffect, useRef } from 'react'
import { navItems, PageId } from '../content/siteContent'

type Settings = { theme: 'light' | 'dark'; dyslexia: boolean; textSize: 0 | 1 | 2; reduceMotion: boolean }

function Logo() {
  return (
    <a className="logo" href="#/home" aria-label="Pain, Explained home">
      <span className="logo-mark" aria-hidden="true">
        <span /><span /><span />
      </span>
      <span><strong>Pain,</strong> Explained</span>
    </a>
  )
}

export function SiteHeader({
  page, menuOpen, setMenuOpen, settingsOpen, setSettingsOpen, settings, setSettings,
}: {
  page: PageId
  menuOpen: boolean
  setMenuOpen: Dispatch<SetStateAction<boolean>>
  settingsOpen: boolean
  setSettingsOpen: Dispatch<SetStateAction<boolean>>
  settings: Settings
  setSettings: Dispatch<SetStateAction<Settings>>
}) {
  const panelRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const settingsButtonRef = useRef<HTMLButtonElement>(null)
  const previousMenuOpen = useRef(false)
  const previousSettingsOpen = useRef(false)

  useEffect(() => {
    if (menuOpen) navRef.current?.querySelector<HTMLElement>('button')?.focus()
    else if (previousMenuOpen.current) menuButtonRef.current?.focus()
    previousMenuOpen.current = menuOpen
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMenuOpen(false)
        return
      }
      if (event.key !== 'Tab') return
      const focusable = Array.from(navRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [])
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [menuOpen, setMenuOpen])

  useEffect(() => {
    if (settingsOpen) panelRef.current?.querySelector<HTMLElement>('button')?.focus()
    else if (previousSettingsOpen.current) settingsButtonRef.current?.focus()
    previousSettingsOpen.current = settingsOpen
  }, [settingsOpen])

  useEffect(() => {
    if (!settingsOpen) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); setSettingsOpen(false) }
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [settingsOpen, setSettingsOpen])

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Logo />
          <div id="main-menu" ref={navRef} className={`main-nav ${menuOpen ? 'open' : ''}`} role="dialog" aria-modal={menuOpen ? true : undefined} aria-label="Site navigation" aria-hidden={!menuOpen}>
            <div className="mobile-nav-heading">
              <span>Explore the guide</span>
              <button type="button" className="icon-button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>×</button>
            </div>
            <nav aria-label="Main navigation">
              <ul>
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a href={`#/${item.id}`} className={page === item.id ? 'active' : ''} aria-current={page === item.id ? 'page' : undefined}>
                      <span>{item.eyebrow}</span>{item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="nav-safety"><a href="#/safety">New or suddenly worse symptoms? <span aria-hidden="true">→</span></a></div>
            </nav>
          </div>
          <div className="header-actions">
            <a className="safety-link" href="#/safety"><span aria-hidden="true">＋</span> Safety</a>
            <button ref={settingsButtonRef} type="button" className="icon-button settings-button" aria-expanded={settingsOpen} aria-controls="reading-settings" aria-haspopup="dialog" onClick={() => { setMenuOpen(false); setSettingsOpen((value) => !value) }}>
              <span className="sliders" aria-hidden="true">☷</span><span className="button-label">Display</span>
            </button>
            <button ref={menuButtonRef} type="button" className="icon-button menu-button" aria-expanded={menuOpen} aria-controls="main-menu" aria-haspopup="dialog" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => { setSettingsOpen(false); setMenuOpen(true) }}>
              <span aria-hidden="true">☰</span>
            </button>
          </div>
        </div>
      </header>
      {menuOpen && <button type="button" className="nav-scrim" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)} />}
      {settingsOpen && (
        <div id="reading-settings" ref={panelRef} className="settings-panel" role="dialog" aria-modal="false" aria-label="Reading settings">
          <div className="settings-heading">
            <div><p className="eyebrow">Make it yours</p><h2>Reading settings</h2></div>
            <button type="button" className="icon-button" aria-label="Close reading settings" onClick={() => setSettingsOpen(false)}>×</button>
          </div>
          <div className="settings-group">
            <span className="setting-label">Text size</span>
            <div className="segmented compact" role="group" aria-label="Text size">
              {([0, 1, 2] as const).map((size) => <button type="button" key={size} className={settings.textSize === size ? 'active' : ''} aria-pressed={settings.textSize === size} onClick={() => setSettings((old) => ({ ...old, textSize: size }))}>{['A', 'A+', 'A++'][size]}</button>)}
            </div>
          </div>
          <label className="switch-row"><span><strong>Dark mode</strong><small>Reduce bright backgrounds</small></span><input type="checkbox" checked={settings.theme === 'dark'} onChange={(event) => setSettings((old) => ({ ...old, theme: event.target.checked ? 'dark' : 'light' }))} /><span className="switch" aria-hidden="true" /></label>
          <label className="switch-row"><span><strong>Dyslexia-friendly type</strong><small>More spacing and distinct letter shapes</small></span><input type="checkbox" checked={settings.dyslexia} onChange={(event) => setSettings((old) => ({ ...old, dyslexia: event.target.checked }))} /><span className="switch" aria-hidden="true" /></label>
          <label className="switch-row"><span><strong>Reduce motion</strong><small>Stop nonessential animation</small></span><input type="checkbox" checked={settings.reduceMotion} onChange={(event) => setSettings((old) => ({ ...old, reduceMotion: event.target.checked }))} /><span className="switch" aria-hidden="true" /></label>
          <p className="settings-note">These choices stay on this device. No account or tracking is used.</p>
        </div>
      )}
    </>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Logo />
          <p>Evidence-based education for teens. Your pain is real. Understanding it can give you more ways to respond.</p>
        </div>
        <div className="footer-links">
          <div><strong>Learn</strong><a href="#/pain-basics">What pain is</a><a href="#/signal">Follow a signal</a><a href="#/treatment">Treatment toolbox</a></div>
          <div><strong>Use</strong><a href="#/toolkit">Build my toolkit</a><a href="#/talk">Talk about pain</a><a href="#/faq">FAQ</a></div>
          <div><strong>Trust</strong><a href="#/sources">Sources & methods</a><a href="#/safety">Safety</a><a href="#/sources?section=privacy">Privacy</a></div>
          <div><strong>Explore</strong><a href="vr/index.html">Virtual reality &amp; pain</a></div>
        </div>
      </div>
      <div className="footer-bottom">
        <p><strong>Education, not medical advice.</strong> This site cannot diagnose you or replace your healthcare team.</p>
        <p>No ads · No analytics · No app feature sends toolkit answers</p>
      </div>
    </footer>
  )
}
