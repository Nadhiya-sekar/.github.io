// Shared section heading: eyebrow, title and optional intro line
export default function Section({ id, eyebrow, title, intro, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          {intro && <p className="intro">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}
