const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'internship', label: 'Internship' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

function scrollToSection(id) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export function SignalRail({ activeSection }) {
  return (
    <nav className="signal-rail" aria-label="Section navigation">
      <div className="brand">
        JYOTI<span>.</span>HIREMATH
      </div>
      <div className="rail-track">
        {SECTIONS.map((section) => (
          <button
            key={section.id}
            className={`rail-node ${activeSection === section.id ? 'active' : ''}`}
            onClick={() => scrollToSection(section.id)}
            aria-current={activeSection === section.id ? 'true' : undefined}
          >
            <span className="dot" />
            {section.label}
          </button>
        ))}
      </div>
      <div className="rail-footer">Dharwad, India</div>
    </nav>
  )
}

export function MobileNav() {
  return (
    <div className="mobile-nav">
      <div className="brand">
        JYOTI<span>.</span>HIREMATH
      </div>
      <select
        aria-label="Jump to section"
        defaultValue=""
        onChange={(e) => {
          if (e.target.value) scrollToSection(e.target.value)
        }}
      >
        <option value="" disabled>
          Menu
        </option>
        {SECTIONS.map((section) => (
          <option key={section.id} value={section.id}>
            {section.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export { SECTIONS }
