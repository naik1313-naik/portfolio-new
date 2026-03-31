export default function ProjectModal({ project, onClose }) {
  if (!project) {
    return null
  }

  return (
    <div className="project-modal" onClick={onClose}>
      <article className="project-modal__card" onClick={(event) => event.stopPropagation()}>
        <button className="project-modal__close" onClick={onClose}>
          Close
        </button>
        <p className="project-modal__kicker">Featured Project</p>
        <h2>{project.title}</h2>
        <h3>{project.subtitle}</h3>
        <div className="project-modal__tags">
          {project.tags?.map((tag) => (
            <span key={tag} className="project-modal__tag">
              {tag}
            </span>
          ))}
        </div>
        <p>{project.description}</p>
      </article>
    </div>
  )
}
