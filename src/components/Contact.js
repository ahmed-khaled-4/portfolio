import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import LightField from './LightField';
import { profile } from '../data';
import { gsap, MOTION_OK } from '../scroll';

const cairoTime = () =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit' }).format(new Date());

const Contact = () => {
  const root = useRef(null);
  const [status, setStatus] = useState('');
  const [time, setTime] = useState(cairoTime);

  useEffect(() => {
    const timer = setInterval(() => setTime(cairoTime()), 10000);
    return () => clearInterval(timer);
  }, []);

  // The stage screen opens up to fill the page.
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        '.contact-screen',
        { clipPath: 'inset(12% 14% 12% 14% round 40px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top 95%', end: 'top 25%', scrub: true },
        }
      );
      gsap.from('h2 span', {
        yPercent: 110,
        duration: 1.3,
        stagger: 0.12,
        ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 55%' },
      });
    });
    return () => mm.revert();
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus('Copied');
    } catch {
      setStatus('Couldn’t copy. Select the address above instead.');
    }
  };

  return (
    <footer id="contact" className="contact" ref={root} tabIndex={-1}>
      <div className="contact-screen">
        <LightField />
        <div className="contact-body">
          <h2>
            <b>
              <span>Hiring?</span>
            </b>
            <b>
              <span>Let’s talk.</span>
            </b>
          </h2>
          <div className="contact-main">
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="actions">
              <button type="button" className="btn btn-gold" onClick={copy}>
                Copy email
              </button>
              <span role="status">{status}</span>
            </div>
            <p>It’s {time} in Cairo. I reply within 24 hours.</p>
          </div>
          <ul className="contact-links">
            <li><a href={profile.phoneHref}>{profile.phone}</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href={profile.cv} download>Download CV</a></li>
            <li className="contact-sign">© {new Date().getFullYear()} {profile.name}</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
