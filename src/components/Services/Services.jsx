import { services } from '../../data';
import { Arrow } from '../shared/Arrow';
import './Services.css';

export function Services() {
  return (
    <section className="section-shell section section-lined" id="services">
      <div className="section-heading compact">
        <p className="eyebrow">04 / Services</p>
        <h2>From first interface to full product.</h2>
      </div>
      <div className="service-list">
        {services.map((service) => (
          <div className="service-row" key={service.number}>
            <span className="service-number">{service.number}</span>
            <h3>{service.name}</h3>
            <p>{service.description}</p>
            <Arrow />
          </div>
        ))}
      </div>
    </section>
  );
}
