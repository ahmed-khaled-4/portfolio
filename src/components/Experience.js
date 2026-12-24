import React, { useLayoutEffect, useRef } from 'react';
import { education, jobs } from '../data';
import { gsap, MOTION_OK } from '../scroll';

const Words = ({ children }) =>
  children.split(' ').map((word, i) => (
    <React.Fragment key={i}>
      <span className="lit-word">{word}</span>{' '}
    </React.Fragment>
  ));

const Experience = () => {
  const root = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add(MOTION_OK, () => {
      const $ = gsap.utils.selector(root);

      gsap.from($('.beamline-fill'), {
        scaleY: 0,
        ease: 'none',
        scrollTrigger: { trigger: $('.jobs')[0], start: 'top 60%', end: 'bottom 60%', scrub: true },
      });
      gsap.from($('h2 span'), {
        yPercent: 110,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: $('h2')[0], start: 'top 88%' },
      });
      $('.job').forEach((job) => {
        const within = gsap.utils.selector(job);
        gsap.fromTo(
          within('.lit-word'),
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.12,
            ease: 'none',
            scrollTrigger: { trigger: job, start: 'top 74%', end: 'top 34%', scrub: true },
          }
        );
        if (!within('.job-points').length) return;
        gsap.from(within('.job-points li'), {
          y: 36,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: within('.job-points')[0], start: 'top 82%' },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="experience" className="experience" ref={root} tabIndex={-1}>
      <h2>
        <span>Experience</span>
      </h2>
      <ol className="jobs">
        <li className="beamline" aria-hidden="true">
          <span className="beamline-fill" />
        </li>
        {jobs.map((job) => (
          <li key={job.company} className="job">
            <div className="job-who">
              <h3>
                {job.url ? (
                  <a href={job.url} target="_blank" rel="noopener noreferrer">
                    {job.company}
                  </a>
                ) : (
                  job.company
                )}
              </h3>
              <p>{job.role}</p>
              <p>{job.period}</p>
            </div>
            <div>
              <p className="job-headline">
                <Words>{job.headline}</Words>
              </p>
              <ul className="job-points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
        <li className="job">
          <div className="job-who">
            <h3>{education.school}</h3>
            <p>{education.period}</p>
          </div>
          <p className="job-headline">
            <Words>{`${education.degree}.`}</Words>
          </p>
        </li>
      </ol>
    </section>
  );
};

export default Experience;
