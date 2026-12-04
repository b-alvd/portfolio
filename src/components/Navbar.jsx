import { useState, useEffect, useRef } from 'react'
import { SunIcon, MoonIcon } from './Icons'
import './Navbar.css'

const links = [
  { href: '#about', label: 'À propos' },
  { href: '#projects', label: 'Projets' },
  { href: '#offers', label: 'Offres' },
  { href: '#stack', label: 'Stack' },
  { href: '#experience', label: 'Parcours' },
]

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'light' ? '#fafafa' : '#09090b')
  }, [theme])

  // Suit le thème système tant que l'utilisateur n'a rien choisi
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: light)')
    const onChange = (e) => {
      let stored = null
      try { stored = localStorage.getItem('theme') } catch {}
      if (!stored) setTheme(e.matches ? 'light' : 'dark')
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try { localStorage.setItem('theme', next) } catch {}
  }

  return [theme, toggle]
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  const [theme, toggleTheme] = useTheme()
  const progressRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)

      const max = document.documentElement.scrollHeight - window.innerHeight
      progressRef.current?.style.setProperty('transform', `scaleX(${max > 0 ? window.scrollY / max : 0})`)

      const ids = [...links.map(l => l.href.slice(1)), 'contact']
      let current = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 160) current = '#' + id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setMenuOpen(false)

  return (
    <header className={`navbar ${scrolled || menuOpen ? 'navbar--scrolled' : ''}`}>
      <nav className="navbar__inner">
        <a href="#hero" className="navbar__logo" onClick={close} aria-label="Retour en haut">
          <img src="/logo.webp" alt="Basile" className="navbar__logo-img logo-img" />
        </a>

        <ul className="navbar__links">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a href={href} className={`navbar__link ${active === href ? 'navbar__link--active' : ''}`}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar__actions">
          <button
            className="navbar__theme"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre'}
            title={theme === 'dark' ? 'Thème clair' : 'Thème sombre'}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <a href="#contact" className="btn btn--primary navbar__cta">Me contacter</a>
          <button
            className={`navbar__burger ${menuOpen ? 'navbar__burger--open' : ''}`}
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            <span /><span />
          </button>
        </div>
      </nav>

      <div className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}>
        <ul>
          {[...links, { href: '#contact', label: 'Contact' }].map(({ href, label }) => (
            <li key={href}>
              <a href={href} onClick={close} className={`navbar__mobile-link ${active === href ? 'active' : ''}`}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <span className="navbar__progress" ref={progressRef} aria-hidden="true" />
    </header>
  )
}
