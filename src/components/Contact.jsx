import { useState } from 'react'
import { profile } from '../data/content'

const initialFormState = {
  name: '',
  email: '',
  message: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact() {
  const [formData, setFormData] = useState(initialFormState)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const validateForm = (values) => {
    const nextErrors = {}

    if (!values.name.trim()) {
      nextErrors.name = 'Name is required.'
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Email is required.'
    } else if (!emailPattern.test(values.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (!values.message.trim()) {
      nextErrors.message = 'Message is required.'
    } else if (values.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters long.'
    }

    return nextErrors
  }

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    setErrors((prev) => ({
      ...prev,
      [name]: '',
    }))

    if (status !== 'idle') {
      setStatus('idle')
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = validateForm(formData)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      return
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${formData.name}`)
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`

    setStatus('success')
    setFormData(initialFormState)
  }

  return (
    <section id="contact" className="section contact">
      <div className="section-heading">
        <span className="eyebrow">06 / Contact</span>
        <h2>Get in Touch</h2>
      </div>

      <div className="contact-layout">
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

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <h3>Send a message</h3>

          <div className="field-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? 'input-error' : ''}
              placeholder="Your name"
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'input-error' : ''}
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              className={errors.message ? 'input-error' : ''}
              placeholder="Tell me a little about your project or opportunity..."
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message && <span className="form-error">{errors.message}</span>}
          </div>

          <button type="submit" className="btn btn-primary submit-btn">
            Send Message
          </button>

          {status === 'success' && (
            <p className="form-status" role="status">
              Your email app should open with your message ready to send.
            </p>
          )}
        </form>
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
