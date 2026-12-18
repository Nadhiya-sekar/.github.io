import { useState } from 'react'
import Section from './Section.jsx'
import Hl from './Hl.jsx'
import { projects } from '../data.js'

const filters = ['All', 'Professional', 'Academic']

export default function Projects() {
  const [f, setF] = useState('All')
  const list = projects.filter(p => f === 'All' || p.tag.includes(f) || (f === 'Academic' && p.tag.includes('Internship')))

  return (
    <Section id="projects" eyebrow="Selected work" title="Projects & products."
      intro="Professional and academic work across healthcare, Generative AI, and data.">
      <div className="filters reveal">
        {filters.map(x => (
          <button key={x} className={f === x ? 'on' : ''} onClick={() => setF(x)}>{x}</button>
        ))}
      </div>
      <div className={`bento ${f === 'All' ? 'bento--all' : ''}`}>
        {list.map(p => {
          const n = String(projects.indexOf(p) + 1).padStart(2, '0')
          return (
            <article key={p.title} className={`card project ${p.featured ? 'project--featured' : ''} ${p === list[list.length - 1] && list.length === projects.length ? 'project--wide' : ''}`}>
              <div className="project-visual">
                <span className="project-num">{n}</span>
                <span className="project-tag">{p.tag}</span>
                <span className="mono">{p.mono}</span>
              </div>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p><Hl text={p.desc} /></p>
                {p.highlights && (
                  <ul className="project-highlights">{p.highlights.map(h => <li key={h}><Hl text={h} /></li>)}</ul>
                )}
                <div className="stack">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
              </div>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
