import React, { useState } from 'react';
import { alsoUsed, skillGroups, usedIn } from '../data';

const Skills = () => {
  const [skill, setSkill] = useState('PostgreSQL');

  return (
    <section id="skills" className="section">
      <div className="shell">
        <h2>Skills, with receipts</h2>
        <p className="lead">Pick one to see where I’ve used it.</p>
        <div className="skills">
          <div>
            {skillGroups.map((group) => (
              <div key={group.label} className="skill-row" role="group" aria-label={group.label}>
                <h3>{group.label}</h3>
                <div>
                  {group.items.map((name) => (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={skill === name}
                      onClick={() => setSkill(name)}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <p className="meta">Also {alsoUsed.join(' and ')}.</p>
          </div>
          <div className="receipt" aria-live="polite">
            <p className="receipt-skill">{skill}</p>
            <ul>
              {usedIn(skill).map((place) => (
                <li key={place.name}>
                  <a href={place.href}>
                    <strong>{place.name}</strong>
                    <span>{place.kind}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
