import Icon from './Icon.jsx'
import Hl from './Hl.jsx'
import { profile, stats } from '../data.js'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-text reveal">
          <span className="status"><span className="dot" /> Open to new opportunities</span>
          <h1>
            Building healthcare software <span className="grad">&amp; AI-powered</span> applications.
          </h1>
          <p className="hero-sub">
            I'm <strong>{profile.name}</strong>, <Hl text="a Full Stack Developer with 2.5+ years of experience. I build EHR platforms used in hospitals and Generative AI features with Java, Spring Boot, React.js and TypeScript, and I'm always learning what's next." />
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">View my work <Icon name="arrowRight" size={16} /></a>
            <a href="#contact" className="btn btn-outline">Contact me</a>
          </div>
          <div className="socials">
            <a href={profile.github} target="_blank" rel="noopener" aria-label="GitHub"><Icon name="github" /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><Icon name="linkedin" /></a>
            <a href={profile.leetcode} target="_blank" rel="noopener" aria-label="LeetCode"><Icon name="code" /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" /></a>
          </div>
        </div>

        <div className="hero-card reveal">
          <div className="portrait">
            <img src={profile.photo} alt={profile.name} onError={e => { e.currentTarget.style.display = 'none' }} />
            <span className="portrait-fallback">{profile.initials}</span>
          </div>
          <div className="hero-card-body">
            <div>
              <p className="hc-name">{profile.name}</p>
              <p className="hc-role">{profile.role}</p>
            </div>
            <span className="chip chip-accent">AI Integration</span>
          </div>
          <div className="hc-tags">
            <span>Healthcare · EHR · FHIR</span>
            <span>React.js · TypeScript</span>
            <span>Java · Spring Boot</span>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="stats reveal">
          {stats.map(s => (
            <div className="stat" key={s.label}>
              <b>{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
