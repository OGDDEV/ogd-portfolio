import { profile } from '../../data';
import { Asset } from '../shared/Asset';
import { Button } from '../shared/Button';
import './Hero.css';

export function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy reveal">
        <p className="eyebrow">{profile.title}</p>
        <h1>{profile.hero}</h1>
        <p className="hero-support">{profile.supporting}</p>
        <div className="hero-actions">
          <Button href="#projects">View projects</Button>
          <Button href="#contact" secondary>Contact me</Button>
        </div>
        <p className="location">
          <span className="status-dot" />
          Based in {profile.location}
        </p>
      </div>
      <div className="hero-visual reveal">
        <div className="portrait-frame">
          <Asset src="/profile.png" alt={profile.name} fallback="AO" />
          <span className="portrait-label">Available for meaningful builds</span>
        </div>
      </div>
    </section>
  );
}
