import { profile } from '../../data';
import { Asset } from '../shared/Asset';
import './Journey.css';

export function Journey() {
  return (
    <section className="section-shell journey section">
      <div className="journey-visual">
        <div className="journey-image">
          <Asset src="/dp.png" alt="Development journey workspace" fallback="Development journey" />
        </div>
      </div>
      <div className="journey-content">
        <p className="eyebrow journey-kicker"><span>05</span> / Development journey</p>
        <h2>Learning by doing, one problem at a time.</h2>
        <p>{profile.journey}</p>
        <p>Every project and every bug is another opportunity to understand more deeply, build more thoughtfully, and move closer to becoming a highly skilled software engineer.</p>
      </div>
    </section>
  );
}
