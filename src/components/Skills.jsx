import { skills } from '../data/content'

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="section-heading">
        <span className="eyebrow">05 / Skills</span>
        <h2>Technical &amp; Professional Toolkit</h2>
      </div>
      <div className="skills-grid">
        {Object.entries(skills).map(([group, items]) => (
          <div className="skill-group" key={group}>
            <h3>{group}</h3>
            <div className="tag-row">
              {items.map((item) => (
                <span className="tag" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
