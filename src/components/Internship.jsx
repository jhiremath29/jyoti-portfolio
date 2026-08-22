import { internship } from '../data/content'

export default function Internship() {
  return (
    <section id="internship" className="section internship">
      <div className="section-heading">
        <span className="eyebrow">04 / Experience</span>
        <h2>Internship</h2>
      </div>
      <div className="internship-card">
        <h3>{internship.role}</h3>
        <div className="company">
          {internship.company} — {internship.duration}
        </div>
        <p>{internship.description}</p>
      </div>
    </section>
  )
}
