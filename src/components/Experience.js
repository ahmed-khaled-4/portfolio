import React from 'react';
import { education, jobs } from '../data';

const Experience = () => (
  <section id="experience" className="section section-raised">
    <div className="shell">
      <h2>Experience</h2>
      <ol className="jobs">
        {jobs.map((job) => (
          <li key={job.company}>
            <div>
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
              <p className="meta">{job.period}</p>
            </div>
            <div>
              {job.award && <p className="award">{job.award}</p>}
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
        <li>
          <div>
            <h3>{education.school}</h3>
            <p className="meta">{education.period}</p>
          </div>
          <p className="degree">{education.degree}</p>
        </li>
      </ol>
    </div>
  </section>
);

export default Experience;
