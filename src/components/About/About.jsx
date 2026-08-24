import { profile } from '../../data';
import './About.css';

export function About() {
  return (
    <section className="section-shell section" id="about">
      <div className="section-heading about-heading">
        <p className="eyebrow">01 / About</p>
        <h2>A practical mind for useful software.</h2>
      </div>
      <div className="about-grid">
        <p className="large-copy">{profile.about}</p>
        <div className="about-details">
          <p>{profile.journey}</p>
          <p>{profile.focus}</p>
          <p>{profile.goal}</p>
        </div>
      </div>
    </section>
  );
}
