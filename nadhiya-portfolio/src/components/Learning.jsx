import Section from './Section.jsx'
import Icon from './Icon.jsx'
import Hl from './Hl.jsx'
import { learning } from '../data.js'

const columns = [
  { key: 'done', label: 'What I have done', sub: 'Shipped & completed', icon: 'check' },
  { key: 'now', label: 'What I am working on', sub: 'In progress now', icon: 'rocket' },
  { key: 'next', label: 'What I am exploring', sub: 'Learning next', icon: 'compass' },
]

export default function Learning() {
  return (
    <Section
      id="learning"
      eyebrow="Always learning"
      title="Done. Doing. Next."
      intro="New technology fascinates me. Here's a clear view of what I've delivered, what I'm building right now, and what I'm learning next."
    >
      <div className="learn-grid">
        {columns.map((c, i) => (
          <div className={`card learn learn--${c.key} reveal`} key={c.key}>
            <div className="learn-head">
              <span className="learn-icon"><Icon name={c.icon} size={18} /></span>
              <div>
                <p className="learn-step">0{i + 1} · {c.sub}</p>
                <h3>{c.label}</h3>
              </div>
            </div>
            <ul>
              {learning[c.key].map(item => <li key={item}><Hl text={item} /></li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
