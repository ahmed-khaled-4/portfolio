import React from 'react';
import { HiArrowRight } from 'react-icons/hi';
import SaleTrace from './SaleTrace';
import { profile, projects, smallerProjects } from '../data';

// Keeps names like "JUnit 5" from splitting across lines.
const listSkills = (skills) => skills.map((s) => s.replace(/ /g, '\u00a0')).join(', ');

const ProjectText = ({ project }) => (
  <div className="project-text">
    <h3>{project.title}</h3>
    <p className="meta">{project.period}</p>
    <p>{project.summary}</p>
    <p className="tech">{listSkills(project.skills)}</p>
    {(project.live || project.code) && (
      <a className="text-link" href={project.live || project.code} target="_blank" rel="noopener noreferrer">
        {project.live ? 'Open the live site' : 'View the code'}
        <span className="sr-only"> for {project.title}</span>
        <HiArrowRight aria-hidden="true" />
      </a>
    )}
  </div>
);

const nodes = (x0) =>
  Array.from({ length: 100 }, (_, i) => {
    const live = i % 7 === 3;
    return (
      <circle
        key={i}
        cx={x0 + (i % 10) * 16}
        cy={20 + Math.floor(i / 10) * 20}
        r="3.5"
        className={live ? 'node node-live' : 'node'}
        style={live ? { animationDelay: `${(i * 0.37) % 4}s` } : undefined}
      />
    );
  });

const NodeMap = () => (
  <figure className="visual">
    <svg
      viewBox="0 0 480 250"
      role="img"
      aria-label="100 MQTT nodes and 100 CoAP nodes, connected through 10 Node-RED gateways"
    >
      <g className="mqtt">{nodes(12)}</g>
      <g className="coap">{nodes(324)}</g>
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} className="gateway">
          <path d={`M168 ${20 + i * 20}H312`} />
          <rect x="228" y={14 + i * 20} width="24" height="12" rx="2" />
        </g>
      ))}
      <text x="84" y="240">100 MQTT</text>
      <text x="240" y="240">10 gateways</text>
      <text x="396" y="240">100 CoAP</text>
    </svg>
  </figure>
);

const AgentReview = () => (
  <figure className="visual review">
    <pre>
      <code>
        {'def retry(fn, times):\n'}
        <mark>{'    """Call fn until it succeeds,\n    at most `times` attempts."""\n'}</mark>
        {'    for _ in range(times):\n        ...'}
      </code>
    </pre>
    <ol>
      <li>Generator writes the comment</li>
      <li>Validator checks it against the code</li>
      <li>Security filter clears it</li>
    </ol>
    <figcaption>An example, to show the idea</figcaption>
  </figure>
);

const SpeedUp = () => (
  <figure className="visual speedup">
    <figcaption>Syncing match fixtures</figcaption>
    <dl>
      <div>
        <dt>Before</dt>
        <dd>
          <span className="bar" />
          35s
        </dd>
      </div>
      <div className="after">
        <dt>After</dt>
        <dd>
          <span className="bar" />
          1–2s
        </dd>
      </div>
    </dl>
    <p>Each request used to run 1 + 2N database queries. With Redis caching, it now runs 2.</p>
  </figure>
);

const RepoRow = ({ project }) => (
  <>
    <strong>{project.title}</strong>
    <span>{project.summary}</span>
    <span className="tech">{listSkills(project.skills)}</span>
    {project.url && <HiArrowRight aria-hidden="true" />}
  </>
);

const Work = () => (
  <section id="work" className="section">
    <div className="shell">
      <h2>Systems I’ve built</h2>

      <article id="project-cashier" className="project project-lead">
        <ProjectText project={projects.cashier} />
        <SaleTrace />
      </article>

      <article id="project-predicore" className="project project-split project-flip">
        <SpeedUp />
        <ProjectText project={projects.predicore} />
      </article>

      <div className="project project-pair">
        <article id="project-workhub">
          <ProjectText project={projects.workhub} />
        </article>
        <article id="project-qassem">
          <ProjectText project={projects.qassem} />
        </article>
      </div>

      <article id="project-iot" className="project project-split">
        <NodeMap />
        <ProjectText project={projects.iot} />
      </article>

      <article id="project-ai" className="project project-split project-flip">
        <AgentReview />
        <ProjectText project={projects.ai} />
      </article>

      <div id="smaller-projects" className="project">
        <h3>Smaller projects</h3>
        <ul className="repos">
          {smallerProjects.map((project) => (
            <li key={project.title}>
              {project.url ? (
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  <RepoRow project={project} />
                </a>
              ) : (
                <div>
                  <RepoRow project={project} />
                </div>
              )}
            </li>
          ))}
        </ul>
        <a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">
          Everything on GitHub
          <HiArrowRight aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
);

export default Work;
