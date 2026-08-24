import { Button } from '../shared/Button';
import { Asset } from '../shared/Asset';

export function ProjectCard({ project }) {
  return (
    <article className={`project-card ${project.featured ? 'featured' : ''}`}>
      <div className="project-details">
        <div className="project-topline">
          <span>{project.number}</span>
          <span className="project-status">{project.status}</span>
        </div>
        <h3>{project.name}</h3>
        <p className="project-type">{project.type}</p>
        <p>{project.about}</p>
        <p className="project-demonstrates">
          <strong>What it demonstrates</strong>
          {project.demonstrates}
        </p>
        <div className="project-reflection">
          <p className="eyebrow">Project reflection</p>
          <p>{project.reflection}</p>
        </div>
        <div className="tag-list">
          {project.technologies.length
            ? project.technologies.map((technology) => <span key={technology}>{technology}</span>)
            : <span>Technology details pending</span>}
        </div>
        <div className="project-links">
          {project.liveUrl && <Button href={project.liveUrl}>Live project</Button>}
          {project.githubUrl && <Button href={project.githubUrl} secondary>GitHub</Button>}
        </div>
      </div>
      <a
        className="project-media"
        href={project.liveUrl || undefined}
        target={project.liveUrl ? '_blank' : undefined}
        rel={project.liveUrl ? 'noreferrer' : undefined}
        aria-label={`View ${project.name}`}
      >
        <Asset src={project.image} alt={`${project.name} project`} fallback={project.name} />
        {project.featured && <span className="featured-label">Featured project</span>}
      </a>
    </article>
  );
}
