import { profile } from '../data/content'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="section-heading">
        <span className="eyebrow">06 / Contact</span>
        <h2>Get in Touch</h2>
      </div>
      <div className="contact-grid">
        <div className="contact-card">
          <span className="eyebrow">Email</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <div className="contact-card">
          <span className="eyebrow">Location</span>
          <span className="value">{profile.location}</span>
        </div>
        <div className="contact-card">
          <span className="eyebrow">LinkedIn</span>
          {profile.linkedin ? (
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              View Profile
            </a>
          ) : (
            <span className="pending-text">Link coming soon</span>
          )}
        </div>
        <div className="contact-card">
          <span className="eyebrow">GitHub</span>
          {profile.github ? (
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              View Profile
            </a>
          ) : (
            <span className="pending-text">Link coming soon</span>
          )}
        </div>
      </div>
      <div className="hero-actions" style={{ marginBottom: '1.5rem' }}>
        <a href={profile.resumeFile} className="btn btn-primary" download>
          Download Resume
        </a>
      </div>
      <p className="contact-note">
        Phone number is available on request or via the downloadable resume above.
      </p>
    </section>
  )
}
