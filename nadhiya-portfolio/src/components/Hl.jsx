// Highlights known skills and key terms inside a sentence.
import { skills, highlightTerms } from '../data.js'

const terms = [...new Set([...skills.flatMap(g => g.items), ...highlightTerms])]
  .filter(t => t.length > 1)
  .sort((a, b) => b.length - a.length) // longest first, so "JavaScript" wins over "Java"
const escape = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const re = new RegExp(`(?<![\\w.])(${terms.map(escape).join('|')})(?![\\w])`, 'gi')

export default function Hl({ text }) {
  const parts = text.split(re)
  return parts.map((p, i) => (i % 2 === 1 ? <mark className="hl" key={i}>{p}</mark> : p))
}
