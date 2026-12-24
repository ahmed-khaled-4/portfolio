import React, { useRef } from 'react';
import { HiDownload, HiMail } from 'react-icons/hi';
import { SiGithub, SiLinkedin } from 'react-icons/si';
import { profile } from '../data';

const beams = [0, 1, 2, 3, 4];

const Hero = () => {
  const ref = useRef(null);

  // The stage lights lean towards the pointer.
  const follow = (e) => {
    if (e.pointerType !== 'mouse') return;
    const lean = (e.clientY / window.innerHeight - 0.5) * 8;
    ref.current.style.setProperty('--lean', `${lean.toFixed(2)}deg`);
  };

  return (
    <section id="home" className="hero" ref={ref} onPointerMove={follow}>
      <picture>
        <source
          type="image/webp"
          srcSet="/ahmed-graduation-560.webp 560w, /ahmed-graduation.webp 854w"
          sizes="(min-width: 900px) 50vw, 100vw"
        />
        <img
          className="hero-photo"
          src="/ahmed-graduation.jpg"
          width="854"
          height="1280"
          alt="Ahmed Khaled on stage in a graduation cap and gown, smiling and holding his diploma"
        />
      </picture>
      <div className="beams" aria-hidden="true">
        {beams.map((i) => (
          <span key={i} style={{ '--i': i }} />
        ))}
      </div>

      <div className="shell hero-copy">
        <h1>
          Ahmed <br />
          Khaled
        </h1>
        <p className="hero-role">
          Full-stack software engineer in Cairo. I build multi-tenant backends in .NET, Spring Boot
          and Node.js, and the React interfaces on top of them.
        </p>
        <p className="hero-status">Open to full-stack roles, remote or hybrid</p>
        <div className="hero-actions">
          <a href={`mailto:${profile.email}`} className="btn btn-gold">
            <HiMail size={18} aria-hidden="true" />
            Email me
          </a>
          <a href={profile.cv} download className="btn btn-line">
            <HiDownload size={18} aria-hidden="true" />
            Download CV
          </a>
          <a href={profile.github} className="icon-link" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
            <SiGithub size={22} />
          </a>
          <a href={profile.linkedin} className="icon-link" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
            <SiLinkedin size={22} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
