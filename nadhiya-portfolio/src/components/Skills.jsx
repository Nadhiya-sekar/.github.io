import Section from './Section.jsx'
import { skills } from '../data.js'

export default function Skills() {
  return (
    <Section id="skills" eyebrow="What I work with" title="Tools of the craft."
      intro="Core engineering skills first, with AI-assisted tools as an add-on to work faster and smarter.">
      <div className="skills-grid">
        {skills.map((g, i) => (
          <div className="card skill reveal" key={g.group}>
            <div className="skill-head">
              <span className="num">0{i + 1}</span>
              <h3>{g.group}</h3>
            </div>
            <div className="chips">
              {g.items.map(s => <span className="chip" key={s}>{s}</span>)}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
