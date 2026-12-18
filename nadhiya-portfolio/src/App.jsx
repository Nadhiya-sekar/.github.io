import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Learning from './components/Learning.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Beyond from './components/Beyond.jsx'
import Education from './components/Education.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  // Fade sections in as they scroll into view
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return }
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.1 })
    els.forEach(e => io.observe(e))
    return () => io.disconnect()
  }, [])

  // Every link that starts with "#" scrolls to its section (works on any host)
  useEffect(() => {
    const onClick = e => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href').slice(1)
      const el = id === 'top' ? document.body : document.getElementById(id)
      if (!el) return
      e.preventDefault()
      const y = id === 'top' ? 0 : el.getBoundingClientRect().top + window.scrollY - 72
      window.scrollTo({ top: y, behavior: 'smooth' })
      history.replaceState(null, '', `#${id}`)
    }
    document.addEventListener('click', onClick)
    // Opening a link like /#projects goes straight to that section
    if (location.hash) setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView(), 100)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <>
      <div className="bg-glow" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Learning />
        <Skills />
        <Experience />
        <Projects />
        <Beyond />
        <Education />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container footer-in">
          <span>© {new Date().getFullYear()} Nadhiya Sekar</span>
          <span>Built with React.js</span>
        </div>
      </footer>
    </>
  )
}
