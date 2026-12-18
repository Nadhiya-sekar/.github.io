import Section from './Section.jsx'
import Icon from './Icon.jsx'
import { beyond, profile } from '../data.js'

const icons = ['compass', 'cap', 'users', 'search']

export default function Beyond() {
  return (
    <Section id="beyond" eyebrow="Beyond the code" title="Curious by default."
      intro="My journey beyond work: technical workshops, exploring new technologies, and applying them in projects.">
      <div className="beyond-grid">
        {beyond.map((b, i) => (
          <div className="card beyond reveal" key={b.title}>
            <span className="beyond-icon"><Icon name={icons[i]} size={20} /></span>
            <h3>{b.title}</h3>
            <p>{b.text}</p>
          </div>
        ))}
      </div>
      <div className="card leet reveal">
        <div>
          <p className="eyebrow">Problem solving</p>
          <h3>Sharpening my skills on LeetCode</h3>
          <p>I practise data structures and algorithms regularly to stay sharp at breaking down and solving problems.</p>
        </div>
        <a className="btn btn-outline" href={profile.leetcode} target="_blank" rel="noopener">
          View LeetCode <Icon name="arrowUpRight" size={14} />
        </a>
      </div>
    </Section>
  )
}
