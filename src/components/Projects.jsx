import { projects } from '../data/content'

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="section-heading">
        <span className="eyebrow">03 / Projects</span>
        <h2>Selected Work</h2>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article
            className={`project-card ${project.status === 'in-progress' ? 'pending' : ''}`}
            key={project.id}
          >
            <div className="project-card-top">
              <span className="eyebrow">{project.category}</span>
              <span className={`status-stamp ${project.status}`}>
                {project.status === 'in-progress' ? 'In Progress' : 'Complete'}
              </span>
            </div>
            <h3>{project.title}</h3>
            <p className="description">{project.description}</p>
            {project.detailsNote && <p className="details-note">{project.detailsNote}</p>}
            <div className="tag-row">
              {project.stack.map((tech) => (
                <span className="tag" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
            <div className="repo-status">
              {project.repoStatus === 'PENDING'
                ? 'Repository: coming soon'
                : project.repoStatus}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
