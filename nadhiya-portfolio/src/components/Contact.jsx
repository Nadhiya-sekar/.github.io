import Icon from './Icon.jsx'
import { profile } from '../data.js'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact reveal">
          <p className="eyebrow">Contact</p>
          <h2>Looking for a Full Stack Developer?</h2>
          <p className="intro">
            I'm open to opportunities in full stack development, healthcare technology and AI-integrated applications.
            If you're hiring or want to collaborate, I'd love to hear from you.
          </p>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}><Icon name="mail" /> {profile.email}</a>
            <a href={profile.phoneLink}><Icon name="phone" /> {profile.phone}</a>
            <a href={profile.linkedin} target="_blank" rel="noopener"><Icon name="linkedin" /> LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noopener"><Icon name="github" /> GitHub</a>
          </div>
          <div className="hero-cta center">
            <a className="btn btn-primary" href={`mailto:${profile.email}?subject=Opportunity%20for%20Nadhiya`}>Say hello <Icon name="arrowUpRight" size={14} /></a>
            <a className="btn btn-outline" href={profile.resume} download={profile.resumeFileName}><Icon name="download" size={15} /> Download Resume</a>
          </div>
        </div>
      </div>
    </section>
  )
}
