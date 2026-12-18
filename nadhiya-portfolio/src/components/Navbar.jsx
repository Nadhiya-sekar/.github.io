import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import { profile } from '../data.js'

const links = [
  { id: 'about', label: 'About' },
  { id: 'learning', label: 'Journey' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
]

export default function Navbar() {
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  // Highlight the menu item for the section on screen
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)
      let current = ''
      for (const l of [...links, { id: 'contact' }]) {
        const el = document.getElementById(l.id)
        if (el && el.getBoundingClientRect().top <= 140) current = l.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav-in">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">{profile.initials}</span>
          <span className="brand-name">{profile.name}</span>
        </a>

        <nav className={`nav-pill ${open ? 'open' : ''}`} aria-label="Main">
          {links.map(l => (
            <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'active' : ''} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className="mobile-only" onClick={() => setOpen(false)}>Contact</a>
        </nav>

        <div className="nav-actions">
          <a href="#contact" className="btn btn-outline btn-sm hide-sm">Let's talk <Icon name="arrowUpRight" size={14} /></a>
          <a href={profile.resume} download={profile.resumeFileName} className="btn btn-primary btn-sm">
            <Icon name="download" size={15} /> <span className="hide-xs">Download </span>Resume
          </a>
          <button className="menu-btn" onClick={() => setOpen(o => !o)} aria-label="Toggle menu">
            <Icon name={open ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>
    </header>
  )
}
