import { profile } from '../../data';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer section-shell">
      <div className="footer-intro">
        <p className="eyebrow">07 / Start a conversation</p>
        <h2>Let&apos;s build something useful.</h2>
        <p>Have an idea, a product challenge, or an opportunity to work together? I&apos;d be glad to hear from you.</p>
        <a className="footer-email" href={`mailto:${profile.email}`}>
          {profile.email}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="footer-links">
        <div className="footer-column">
          <p className="eyebrow">Explore</p>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="footer-column">
          <p className="eyebrow">Connect</p>
          {profile.socials.map((social) => (
            <a href={social.href} target="_blank" rel="noreferrer" key={social.label}>
              {social.label}
            </a>
          ))}
          <a href={profile.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
        <div className="footer-column footer-details">
          <p className="eyebrow">Currently</p>
          <p><span className="status-dot" />Available for meaningful builds</p>
          <p>{profile.location}</p>
          <p>{profile.title}</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {profile.brand}</span>
        <span>{profile.name}</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
