import Section from './Section.jsx'
import Icon from './Icon.jsx'
import { education, certifications } from '../data.js'

export default function Education() {
  return (
    <Section id="education" eyebrow="Education & certifications" title="Learning never stops.">
      <div className="edu-grid">
        <div className="card reveal">
          <h3 className="card-title">Education</h3>
          {education.map(e => (
            <div className="edu" key={e.school}>
              <span className="edu-years">{e.years}</span>
              <div>
                <h4>{e.school}</h4>
                <p>{e.detail}</p>
                {e.note && <p className="edu-note"><Icon name="award" size={14} /> {e.note}</p>}
              </div>
            </div>
          ))}
        </div>
        <div className="card reveal">
          <h3 className="card-title">Certifications</h3>
          {certifications.map(c => (
            <div className="cert" key={c.name}>
              <span className="cert-icon"><Icon name="award" size={18} /></span>
              <div>
                <h4>{c.name}</h4>
                <p>{c.by} · {c.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
