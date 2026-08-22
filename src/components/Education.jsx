import { education } from '../data/content'

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="section-heading">
        <span className="eyebrow">02 / Education</span>
        <h2>Academic Background</h2>
      </div>
      <div className="timeline">
        {education.map((item) => (
          <div className="timeline-item" key={item.institution}>
            <h3>{item.degree}</h3>
            <div className="institution">{item.institution}</div>
            <div className="meta">
              {item.period && <span>{item.period}</span>}
              <span>{item.score}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
