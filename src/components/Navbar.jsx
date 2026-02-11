import { useState, useEffect } from 'react'
import './Navbar.css'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#themes', label: 'Themes' },
  { href: '#dates', label: 'Dates' },
  { href: '#sponsors', label: 'Sponsors' },
  { href: '#collaborate', label: 'Collaborate' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function handleLinkClick(e, href) {
    e.preventDefault()
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.pageYOffset - 64,
        behavior: 'smooth',
      })
    }
  }

  return (
    <>
      <nav className={`nav${scrolled ? ' is-scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="#" className="logo">
            <span className="d">D</span>
            <span className="es">ES</span>
            &nbsp;
            <span className="ed">ED</span>
            <span className="num">26</span>
          </a>

          <div className="nav-menu">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={(e) => handleLinkClick(e, link.href)}>
                {link.label}
              </a>
            ))}
            <a href="#contact" className="btn-nav" onClick={(e) => handleLinkClick(e, '#contact')}>
              Contact
            </a>
          </div>

          <button
            className="hamburger"
            aria-label="Menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu${menuOpen ? ' is-open' : ''}`}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={(e) => handleLinkClick(e, link.href)}>
            {link.label}
          </a>
        ))}
        <a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')}>Contact</a>
      </div>
    </>
  )
}
