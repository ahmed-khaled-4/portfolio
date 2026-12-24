import React, { useMemo, useState } from 'react';
import Scene from './Scene';

const POINTS = 90;
const LIMIT = 0.68;

const createScene = (onAlert) => {
  const values = Array.from({ length: POINTS }, () => 0.25);
  let shift = 0;
  let load = 0;
  let clock = 0;
  let nextSpike = 2.6;
  let over = 0;
  let alerting = false;

  return {
    spike: () => {
      load = 1;
      nextSpike = 9;
    },
    step(dt) {
      clock += dt;
      nextSpike -= dt;
      if (nextSpike <= 0) {
        load = 1;
        nextSpike = 9;
      }
      load = Math.max(0, load - dt * 0.24);
      shift += dt * 16;
      while (shift >= 1) {
        shift -= 1;
        const calm = 0.24 + 0.05 * Math.sin(clock * 1.7) + 0.09 * Math.random();
        const target = calm + 0.68 * load ** 0.7;
        const last = values[POINTS - 1];
        values.push(last + (target - last) * 0.42);
        values.shift();
      }
      over = values[POINTS - 1] > LIMIT ? over + dt : 0;
      const next = over > 0.35 || (alerting && values[POINTS - 1] > LIMIT * 0.8);
      if (next !== alerting) {
        alerting = next;
        onAlert(next);
      }
    },
    paint(ctx, w, h) {
      const ink = '#fff';
      const y = (v) => h - 8 - v * (h - 24);
      const x = (i) => ((i - shift) / (POINTS - 2)) * (w - 24);
      const trace = () => {
        ctx.beginPath();
        values.forEach((v, i) => (i ? ctx.lineTo(x(i), y(v)) : ctx.moveTo(x(i), y(v))));
      };

      ctx.setLineDash([3, 9]);
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.strokeStyle = ink;
      ctx.beginPath();
      ctx.moveTo(2, y(LIMIT));
      ctx.lineTo(w, y(LIMIT));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = '600 16px "Archivo Variable", sans-serif';
      ctx.fillStyle = ink;
      ctx.fillText('Alert limit', 0, y(LIMIT) - 12);

      trace();
      ctx.lineTo(x(POINTS - 1), h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      ctx.fill();
      trace();
      ctx.lineWidth = 5;
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x(POINTS - 1), y(values[POINTS - 1]), 9, 0, Math.PI * 2);
      ctx.fillStyle = alerting ? '#f0a83a' : ink;
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.stroke();
    },
  };
};

const Monitor = ({ running }) => {
  const [alerting, setAlerting] = useState(false);
  const scene = useMemo(() => createScene(setAlerting), []);

  return (
    <div className="demo">
      <Scene scene={scene} running={running} label="Simulated response time, with a limit that triggers an alert when load spikes" />
      <div className="demo-bar">
        <button type="button" className="btn btn-white" onClick={scene.spike}>
          Spike the load
        </button>
        <p>
          <strong>{alerting ? 'Alert sent to the team' : 'Healthy'}</strong>. Simulated response time.
        </p>
      </div>
    </div>
  );
};

export default Monitor;
