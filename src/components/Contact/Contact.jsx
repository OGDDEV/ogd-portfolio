import { useState } from 'react';
import { profile } from '../../data';
import { Arrow } from '../shared/Arrow';
import './Contact.css';

export function Contact() {
  const [prepared, setPrepared] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(form.get('subject'));
    const body = encodeURIComponent(`Name: ${form.get('name')}\nEmail: ${form.get('email')}\n\n${form.get('message')}`);

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setPrepared(true);
  }

  return (
    <section className="contact section-shell section" id="contact">
      <div className="contact-intro">
        <p className="eyebrow">06 / Contact</p>
        <h2>Have a project or idea? <em>Let's build it.</em></h2>
        <p>Share what you are working on, what is getting in the way, or what you would like to explore.</p>
        <div className="contact-links">
          <a href={`mailto:${profile.email}`}>{profile.email} <Arrow /></a>
          <a href={profile.whatsapp} target="_blank" rel="noreferrer">WhatsApp <Arrow /></a>
        </div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Name<input name="name" required /></label>
        <label>Email<input name="email" type="email" required /></label>
        <label>Subject<input name="subject" required /></label>
        <label>Message<textarea name="message" rows="5" required /></label>
        <button className="button" type="submit">Open email client <Arrow /></button>
        {prepared && <p className="form-note">Your email client should now be open with the message prepared. No message was sent by this website.</p>}
      </form>
    </section>
  );
}
