import Section from './Section.jsx'
import Icon from './Icon.jsx'
import Hl from './Hl.jsx'
import { about, strengths } from '../data.js'

export default function About() {
  return (
    <Section id="about" eyebrow={about.eyebrow} title={about.title}>
      <div className="about-grid">
        <div className="about-text reveal">
          {about.paragraphs.map(p => <p key={p}><Hl text={p} /></p>)}
          <blockquote>"{about.quote}"</blockquote>
        </div>
        <div className="strengths">
          {strengths.map(s => (
            <div className="card strength reveal" key={s.title}>
              <span className="tick"><Icon name="check" size={16} /></span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
