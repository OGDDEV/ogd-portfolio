import { projects } from '../../data';
import { ProjectCard } from './ProjectCard';
import './Projects.css';

export function Projects() {
  return (
    <section className="section-shell section" id="projects">
      <div className="section-heading projects-heading">
        <div>
          <p className="eyebrow">03 / Selected work</p>
          <h2>Built while learning. <em>Built to matter.</em></h2>
        </div>
        <p>Each project is a step toward building more complete, practical software.</p>
      </div>
      <div className="projects-list">
        {projects.map((project) => <ProjectCard project={project} key={project.id} />)}
      </div>
    </section>
  );
}
