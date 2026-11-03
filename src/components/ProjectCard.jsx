import { ArrowUpRight, Github, ExternalLink } from 'lucide-react'

export default function ProjectCard({ project }) {
  return (
    <article className={`proj project-card accent-${project.accent || 'lime'} ${project.featured ? 'project-featured' : ''}`}>
      <div className="project-card-top">
        <span className="project-number">{project.number} // 06</span>
        <span className="pill pill--tag">{project.category}</span>
      </div>

      <div className="project-art" aria-hidden="true">
        <div className="art-grid-lines" />
        <div className="art-core">
          <span>{project.title.split(' ').map(w => w[0]).join('').slice(0, 3)}</span>
        </div>
        <span className="art-caption">SPEC // {project.slug || project.title.toLowerCase().replace(/\s+/g, '-')}</span>
      </div>

      <div className="project-body">
        <h3 className="project-title">
          {project.title}
          <ArrowUpRight size={20} className="project-title-icon" />
        </h3>
        <p className="project-description">{project.description}</p>

        <div className="project-details">
          {project.details.map((item) => (
            <span key={item} className="detail-tag">{item}</span>
          ))}
        </div>

        <div className="tag-list">
          {project.stack.map((item) => (
            <span key={item} className="pill pill--ghost pill--sm">{item}</span>
          ))}
        </div>

        <div className="project-actions">
          {project.link ? (
            <a href={project.link} target="_blank" rel="noreferrer" className="pill pill--ghost pill--sm">
              <Github size={14} /> VIEW REPO <ExternalLink size={12} />
            </a>
          ) : (
            <span className="link-placeholder">
              <Github size={14} /> REPO LINK READY
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
