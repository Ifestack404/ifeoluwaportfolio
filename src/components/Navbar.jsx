import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { brand, navLinks } from '../data/site'

export default function Navbar() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [logoRun, setLogoRun] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || 'dark',
  )

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('ife-theme', next)
    } catch {
      // storage unavailable; theme still applies for this visit
    }
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link
          to="/"
          className="navbar__brand"
          aria-label={`${brand.name} — home`}
          onMouseEnter={() => setLogoRun((value) => value + 1)}
        >
          <span className="navbar__logo" aria-hidden="true">I</span>
          <span className="navbar__brand-text">
            <strong className="navbar__wordmark" key={logoRun} aria-hidden="true">
              {brand.name.split('').map((letter, i) => (
                <span
                  key={`${letter}-${i}`}
                  className={`navbar__letter${i > 3 ? ' navbar__letter--accent' : ''}`}
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </span>
              ))}
            </strong>
            <small>{brand.tagline}</small>
          </span>
        </Link>

        <nav
          className={`navbar__nav ${menuOpen ? 'navbar__nav--open' : ''}`}
          aria-label="Main navigation"
        >
          <ul>
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.end}
                  className={({ isActive }) => (isActive ? 'is-active' : '')}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="navbar__theme"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        <Link to="/contact" className="btn btn--primary navbar__cta">
          Start a Project
        </Link>

        <button
          type="button"
          className="navbar__toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
