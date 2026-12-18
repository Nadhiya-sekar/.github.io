import Section from './Section.jsx'
import Hl from './Hl.jsx'
import { experience } from '../data.js'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Where I've worked" title="Experience that ships.">
      <div className="timeline">
        {experience.map(job => (
          <article className="job reveal" key={job.company}>
            <div className="job-head">
              <div>
                <h3>{job.role}</h3>
                <p className="company">{job.company}</p>
              </div>
              <span className="period">{job.period}</span>
            </div>
            <div className={job.blocks.length > 1 ? 'job-blocks' : ''}>
              {job.blocks.map((b, i) => (
                <div className="card job-block" key={i}>
                  {b.title && (
                    <h4>{b.title}{b.period && <span className="period-sm"> · {b.period}</span>}</h4>
                  )}
                  <ul>{b.points.map(p => <li key={p}><Hl text={p} /></li>)}</ul>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
