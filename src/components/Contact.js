import React, { useState } from 'react';
import { profile } from '../data';

const Contact = () => {
  const [status, setStatus] = useState('');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus('Copied');
    } catch {
      setStatus('Couldn’t copy. Select the address above instead.');
    }
  };

  return (
    <footer id="contact" className="contact">
      <div className="shell">
        <h2>Hiring? Let’s talk.</h2>
        <p className="lead">I’m looking for full-stack and backend roles. I reply within 24 hours.</p>
        <a className="contact-email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="contact-row">
          <button type="button" className="btn btn-night" onClick={copy}>
            Copy email
          </button>
          <span role="status">{status}</span>
        </div>
        <ul className="contact-links">
          <li><a href={profile.phoneHref}>{profile.phone}</a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a href={profile.cv} download>Download CV</a></li>
          <li className="contact-sign">© {new Date().getFullYear()} {profile.name}, Cairo</li>
        </ul>
      </div>
    </footer>
  );
};

export default Contact;
