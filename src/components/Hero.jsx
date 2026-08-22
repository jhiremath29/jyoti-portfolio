import { profile } from '../data/content'

function SignalToNetworkSVG() {
  // Left: an analog sine wave (ECE / signals). Right: a small feed-forward
  // network graph (deep learning). The path animates in first, then the
  // network nodes/edges fade in — visualizing the move from circuits to AI.
  const layer1 = [70, 150, 230]
  const layer2 = [40, 150, 260]
  const outputY = 150

  return (
    <svg viewBox="0 0 460 300" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a sine wave transforming into a neural network graph">
      {/* Analog sine wave */}
      <path
        className="signal-path"
        d="M10,150 C35,90 60,90 85,150 C110,210 135,210 160,150 C175,110 185,110 195,150"
      />

      {/* Edges from wave into first network layer */}
      {layer1.map((y, i) => (
        <line
          key={`e0-${i}`}
          className="network-edge"
          x1="195"
          y1="150"
          x2="240"
          y2={y}
          style={{ animationDelay: `${2.2 + i * 0.1}s` }}
        />
      ))}

      {/* Edges between hidden layers */}
      {layer1.map((y1, i) =>
        layer2.map((y2, j) => (
          <line
            key={`e1-${i}-${j}`}
            className="network-edge"
            x1="240"
            y1={y1}
            x2="330"
            y2={y2}
            style={{ animationDelay: `${2.5 + (i + j) * 0.05}s` }}
          />
        ))
      )}

      {/* Edges to output */}
      {layer2.map((y, i) => (
        <line
          key={`e2-${i}`}
          className="network-edge"
          x1="330"
          y1={y}
          x2="410"
          y2={outputY}
          style={{ animationDelay: `${2.9 + i * 0.1}s` }}
        />
      ))}

      {/* Nodes */}
      {layer1.map((y, i) => (
        <circle key={`n1-${i}`} className="network-node" cx="240" cy={y} r="7" style={{ animationDelay: `${2.3 + i * 0.1}s` }} />
      ))}
      {layer2.map((y, i) => (
        <circle key={`n2-${i}`} className="network-node" cx="330" cy={y} r="7" style={{ animationDelay: `${2.6 + i * 0.1}s` }} />
      ))}
      <circle className="network-node" cx="410" cy={outputY} r="8" style={{ animationDelay: '3.1s' }} />
    </svg>
  )
}

export default function Hero() {
  return (
    <section id="home" className="section hero">
      <div>
        <span className="hero-eyebrow">Portfolio — 2026</span>
        <h1>{profile.name}</h1>
        <p className="tagline">{profile.tagline}</p>
        <div className="hero-meta">
          <span>{profile.title}</span>
          <span>{profile.location}</span>
        </div>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}>
            View Projects
          </a>
          <a href={profile.resumeFile} className="btn btn-secondary" download>
            Download Resume
          </a>
        </div>
      </div>
      <div className="hero-visual">
        <SignalToNetworkSVG />
      </div>
    </section>
  )
}
