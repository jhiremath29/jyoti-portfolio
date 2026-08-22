import { about } from '../data/content'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="section-heading">
        <span className="eyebrow">01 / About</span>
        <h2>Profile</h2>
      </div>
      <p>{about.summary}</p>
    </section>
  )
}
