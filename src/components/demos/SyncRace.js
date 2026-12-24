import React, { useEffect, useRef, useState } from 'react';
import useTick from './useTick';

const BEFORE = 35;
const AFTER = 1.5;

// Both syncs run in real time, so you wait out the difference.
const SyncRace = ({ running }) => {
  const elapsed = useRef(0);
  const [time, setTime] = useState(0);

  useEffect(() => {
    if (running) elapsed.current = 0;
  }, [running]);

  useTick(running, (dt) => {
    elapsed.current += dt;
    if (elapsed.current > BEFORE + 4) elapsed.current = 0;
    setTime(elapsed.current);
  });

  const shown = running ? time : BEFORE;
  const lane = (name, total, doneText) => {
    const done = shown >= total;
    return (
      <div className={`lane ${done ? 'lane-done' : ''}`}>
        <p className="lane-name">{name}</p>
        <p className="lane-time" aria-hidden="true">
          {done ? doneText : `${shown.toFixed(1)}s`}
        </p>
        <div className="lane-track">
          <span style={{ transform: `scaleX(${Math.min(shown / total, 1)})` }} />
        </div>
      </div>
    );
  };

  return (
    <div className="race" role="group" aria-label="Fixture sync: 35 seconds before, 1 to 2 seconds after">
      {lane('Fixture sync, after my fix', AFTER, '1–2s')}
      {lane('Before', BEFORE, '35s')}
      <button type="button" className="btn btn-white" onClick={() => { elapsed.current = 0; }}>
        Race them again
      </button>
    </div>
  );
};

export default SyncRace;
