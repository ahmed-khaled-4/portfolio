import React, { useLayoutEffect, useRef } from 'react';
import { HiDownload, HiMail } from 'react-icons/hi';
import { SiGithub, SiLinkedin } from 'react-icons/si';
import LightField from './LightField';
import { profile } from '../data';
import { gsap, MOTION_OK } from '../scroll';

const REST = 66;
const isCovered = () => window.scrollY > window.innerHeight;

// The name is set in a variable font. Letters widen as the pointer nears them,
// and a slow wave runs through them when nobody is moving.
const animateLetters = (letters) => {
  const widths = letters.map(() => REST);
  let pointer = null;

  const onMove = (e) => {
    if (e.pointerType === 'mouse') pointer = { x: e.clientX, y: e.clientY };
  };
  const onLeave = () => {
    pointer = null;
  };
  const tick = (time) => {
    if (isCovered()) return;
    const boxes = pointer && letters.map((el) => el.getBoundingClientRect());
    letters.forEach((el, i) => {
      let target = REST + 5 * Math.sin(time * 1.3 - i * 0.55);
      if (boxes) {
        const { left, width, top, height } = boxes[i];
        const distance = Math.hypot(pointer.x - left - width / 2, (pointer.y - top - height / 2) * 0.6);
        target += 40 * Math.exp(-((distance / (width * 1.5)) ** 2));
      }
      widths[i] += (target - widths[i]) * 0.1;
      el.style.setProperty('--wdth', widths[i].toFixed(1));
    });
  };

  window.addEventListener('pointermove', onMove, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);
  gsap.ticker.add(tick);
  return () => {
    window.removeEventListener('pointermove', onMove);
    document.documentElement.removeEventListener('pointerleave', onLeave);
    gsap.ticker.remove(tick);
  };
};

const Word = ({ children, className }) => (
  <span className={`word ${className}`}>
    {[...children].map((letter, i) => (
      <span key={i} className="letter">
        <span>{letter}</span>
      </span>
    ))}
  </span>
);

const Hero = () => {
  const root = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add(MOTION_OK, () => {
      const $ = gsap.utils.selector(root);

      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .from($('.letter > span'), { yPercent: 115, duration: 1.3, stagger: 0.045 }, 0.15)
        .from($('.hero-person img'), { yPercent: 14, autoAlpha: 0, duration: 1.5 }, 0.3)
        .from($('.hero-side > *'), { y: 28, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.75);

      // Leaving the hero, the name parts and the figure comes forward.
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root.current.parentElement, start: 'top top', end: () => `+=${window.innerHeight}`, scrub: true },
        })
        .to($('.word-first'), { xPercent: -28 }, 0)
        .to($('.word-last'), { xPercent: 28 }, 0)
        .to($('.hero-person'), { scale: 1.16, yPercent: 4 }, 0)
        .to($('.hero-side'), { autoAlpha: 0, y: -40, duration: 0.3 }, 0);

      const sway = gsap.quickTo($('.hero-person img'), 'x', { duration: 1.2, ease: 'power3' });
      const onMove = (e) => e.pointerType === 'mouse' && sway((0.5 - e.clientX / window.innerWidth) * 26);
      window.addEventListener('pointermove', onMove, { passive: true });
      const stopLetters = animateLetters($('.letter'));
      return () => {
        window.removeEventListener('pointermove', onMove);
        stopLetters();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="home" className="hero" ref={root}>
      <LightField isHidden={isCovered} />

      <h1 aria-label={profile.name}>
        <Word className="word-first">Ahmed</Word>
        <Word className="word-last">Khaled</Word>
      </h1>

      <div className="hero-person">
        <img
          src="/ahmed-1320.webp"
          srcSet="/ahmed-660.webp 660w, /ahmed-1320.webp 1320w"
          sizes="(min-width: 900px) 60vh, 105vw"
          width="1320"
          height="2160"
          alt="Ahmed Khaled in a graduation cap and gown, smiling and holding his diploma"
        />
      </div>

      <div className="hero-side hero-intro">
        <p>
          Full-stack software engineer in Cairo. I’ve built web and mobile apps for five clients, from
          the database to the interface.
        </p>
        <div className="actions">
          <a href={`mailto:${profile.email}`} className="btn btn-gold">
            <HiMail size={19} aria-hidden="true" />
            Email me
          </a>
          <a href={profile.cv} download className="btn btn-glass">
            <HiDownload size={19} aria-hidden="true" />
            Download CV
          </a>
        </div>
      </div>

      <div className="hero-side hero-now">
        <p>Open to full-stack roles, remote or hybrid</p>
        <div className="actions">
          <a href={profile.github} className="icon-link" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
            <SiGithub size={24} />
          </a>
          <a href={profile.linkedin} className="icon-link" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
            <SiLinkedin size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
