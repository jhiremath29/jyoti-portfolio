import { useEffect, useState } from 'react'
import { SignalRail, MobileNav, SECTIONS } from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Projects from './components/Projects'
import Internship from './components/Internship'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    )

    SECTIONS.forEach((section) => {
      const el = document.getElementById(section.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="app-shell">
      <SignalRail activeSection={activeSection} />
      <div className="main-content">
        <MobileNav />
        <Hero />
        <About />
        <Education />
        <Projects />
        <Internship />
        <Skills />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}
