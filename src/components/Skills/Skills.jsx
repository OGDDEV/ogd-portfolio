import { skillGroups } from '../../data';
import './Skills.css';

export function Skills() {
  return (
    <section className="section-shell section section-lined" id="skills">
      <div className="section-heading compact">
        <p className="eyebrow">02 / Toolkit</p>
        <h2>Tools I use to turn ideas into products.</h2>
      </div>
      <div className="skill-grid">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.label}>
            <p className="eyebrow">{group.label}</p>
            <div className="skill-list">
              {group.items.map((skill) => <span key={skill}>{skill}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
