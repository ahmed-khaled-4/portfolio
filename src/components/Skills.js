import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { alsoUsed, places, skillGroups, usedIn } from '../data';
import { canAnimate } from '../scroll';

const everySkill = skillGroups.flatMap((group) => group.items);

const Skills = () => {
  const board = useRef(null);
  const chosen = useRef(null);
  const [skill, setSkill] = useState('PostgreSQL');
  const [touring, setTouring] = useState(true);
  const [inView, setInView] = useState(false);
  const [beams, setBeams] = useState([]);
  const lit = usedIn(skill).map((p) => p.name);

  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    seen.observe(board.current);
    return () => seen.disconnect();
  }, []);

  // Until someone takes over, the board shows itself off.
  useEffect(() => {
    if (!touring || !inView || !canAnimate()) return undefined;
    const timer = setInterval(() => {
      setSkill((now) => everySkill[(everySkill.indexOf(now) + 5) % everySkill.length]);
    }, 2200);
    return () => clearInterval(timer);
  }, [inView, touring]);

  const pick = (name) => {
    setTouring(false);
    setSkill(name);
  };

  // One cable runs under the chosen skill's row, then fans out to each place.
  const drawBeams = useCallback(() => {
    const el = board.current;
    const frame = el.getBoundingClientRect();
    const from = chosen.current.getBoundingClientRect();
    const rows = [...el.querySelectorAll('.board-skills button')].map((b) => b.getBoundingClientRect().right);
    const x1 = from.left + from.width / 2 - frame.left;
    const y1 = from.bottom - frame.top - 1.5;
    const turn = Math.max(...rows) - frame.left;
    setBeams(
      [...el.querySelectorAll('.place.is-lit')].map((place) => {
        const to = place.getBoundingClientRect();
        const x2 = to.left - frame.left - 10;
        const y2 = to.top + to.height / 2 - frame.top;
        const bend = (x2 - turn) * 0.55;
        return `M${x1} ${y1}H${turn}C${turn + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}`;
      })
    );
  }, []);

  useLayoutEffect(drawBeams, [drawBeams, skill]);
  useEffect(() => {
    const resize = new ResizeObserver(drawBeams);
    resize.observe(board.current);
    document.fonts?.ready.then(() => board.current && drawBeams());
    return () => resize.disconnect();
  }, [drawBeams]);

  return (
    <section id="skills" className="skills" tabIndex={-1}>
      <div className="skills-head">
        <h2>Skills</h2>
        <p>Pick one to see where I’ve used it.</p>
      </div>
      <div className="board" ref={board}>
        <svg className="board-beams" aria-hidden="true">
          {beams.map((d, i) => (
            <path key={`${skill}-${i}`} d={d} pathLength="1" style={{ animationDelay: `${i * 0.05}s` }} />
          ))}
        </svg>
        <div className="board-skills" onPointerEnter={() => setTouring(false)} onFocus={() => setTouring(false)}>
          {skillGroups.map((group) => (
            <div key={group.label} role="group" aria-label={group.label}>
              <h3>{group.label}</h3>
              <div>
                {group.items.map((name) => (
                  <button
                    key={name}
                    type="button"
                    ref={skill === name ? chosen : undefined}
                    aria-pressed={skill === name}
                    onClick={() => pick(name)}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <p>Also {alsoUsed}.</p>
        </div>
        <ul className="board-places" aria-label={`Used ${skill} in`}>
          {places.map((place) => (
            <li key={place.name} className={`place ${lit.includes(place.name) ? 'is-lit' : ''}`}>
              <a href={place.href}>
                {place.name}
                {lit.includes(place.name) && <span className="sr-only"> (used {skill})</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Skills;
