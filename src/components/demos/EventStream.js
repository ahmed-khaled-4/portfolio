import React, { useMemo, useState } from 'react';
import Scene from './Scene';

const LANES = 3;
const MIN_PODS = 2;
const MAX_PODS = 8;

const createScene = (onPods) => {
  let events = [];
  let pods = Array.from({ length: MIN_PODS }, () => ({ busy: 0, flash: 0, size: 1 }));
  let due = 0;
  let rush = 3;
  let review = 0;
  let calm = 0;
  let pulse = 0;

  const add = (offset = 0) =>
    events.push({
      lane: Math.floor(Math.random() * LANES),
      x: -0.05 - offset,
      repeat: Math.random() < 0.16,
      pod: null,
      hop: 0,
    });

  return {
    burst: () => Array.from({ length: 26 }, (_, i) => add(i * 0.02)),
    step(dt) {
      pulse += dt;
      due -= dt;
      if (due <= 0) {
        add();
        due = 0.24 + Math.random() * 0.24;
      }
      // A rush every so often, so the scaling can be seen without pressing anything.
      rush -= dt;
      if (rush <= 0) {
        for (let i = 0; i < 14; i += 1) add(i * 0.02);
        rush = 9;
      }
      for (let lane = 0; lane < LANES; lane += 1) {
        events
          .filter((e) => e.lane === lane && !e.pod)
          .sort((a, b) => b.x - a.x)
          .forEach((e, place) => {
            e.x = Math.min(e.x + dt * 0.42, 0.55 - place * 0.05);
            e.ready = place === 0 && e.x >= 0.54;
          });
      }
      pods.forEach((pod) => {
        pod.size = Math.min(1, pod.size + dt * 4);
        pod.flash = Math.max(0, pod.flash - dt * 3);
        pod.busy = Math.max(0, pod.busy - dt);
        if (pod.busy > 0) return;
        const next = events.find((e) => e.ready && !e.pod);
        if (!next) return;
        next.pod = pod;
        // A repeated message is recognised and dropped, so it costs almost nothing.
        pod.busy = next.repeat ? 0.4 : 1.1;
      });
      events.forEach((e) => {
        if (!e.pod) return;
        e.hop += dt * 3.2;
        if (e.hop >= 1 && !e.repeat) e.pod.flash = 1;
      });
      events = events.filter((e) => e.hop < 1);

      review -= dt;
      if (review <= 0) {
        review = 0.45;
        const waiting = events.filter((e) => !e.pod && e.x > 0.1).length;
        const wanted = Math.min(MAX_PODS, Math.max(MIN_PODS, Math.ceil(waiting / 2.5)));
        calm = wanted < pods.length ? calm + 1 : 0;
        if (wanted > pods.length) pods.push({ busy: 0.3, flash: 0, size: 0 });
        else if (calm > 4 && pods[pods.length - 1].busy === 0) {
          pods = pods.slice(0, -1);
          calm = 0;
        }
        onPods(pods.length);
      }
    },
    paint(ctx, w, h) {
      const top = 40;
      const lane = Math.min(((h - top) / LANES) * 0.62, 84);
      const dot = Math.min(lane * 0.26, 15);
      const laneY = (i) => top + ((h - top) * (i + 0.5)) / LANES;
      const unit = Math.min(w * 0.075, (h - top) * 0.105, 48);
      const podAt = (i) => ({
        x: w - unit * (i < 4 ? 3.5 : 1.05),
        y: top + ((h - top) * ((i % 4) + 0.5)) / 4,
      });
      const white = '#fff';
      ctx.font = '600 16px "Archivo Variable", sans-serif';
      ctx.fillStyle = white;
      ctx.fillText('Kafka', 0, 16);
      ctx.textAlign = 'right';
      ctx.fillText('Kubernetes', w, 16);
      ctx.textAlign = 'left';

      ctx.lineWidth = lane;
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      for (let i = 0; i < LANES; i += 1) {
        ctx.beginPath();
        ctx.moveTo(lane / 2, laneY(i));
        ctx.lineTo(w * 0.57 - lane / 2 + dot * 2, laneY(i));
        ctx.stroke();
      }

      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      for (let i = pods.length; i < MAX_PODS; i += 1) {
        const { x, y } = podAt(i);
        ctx.beginPath();
        ctx.roundRect(x - unit, y - unit, unit * 2, unit * 2, unit * 0.35);
        ctx.stroke();
      }
      pods.forEach((pod, i) => {
        const { x, y } = podAt(i);
        const r = unit * pod.size * (pod.busy > 0 ? 1 + 0.05 * Math.sin(pulse * 14) : 1);
        ctx.beginPath();
        ctx.roundRect(x - r, y - r, r * 2, r * 2, r * 0.35);
        ctx.fillStyle = pod.flash > 0 ? '#f0a83a' : 'rgba(255,255,255,0.86)';
        ctx.fill();
      });

      events.forEach((e) => {
        let x = e.x * w;
        let y = laneY(e.lane);
        if (e.pod) {
          const to = podAt(Math.max(0, pods.indexOf(e.pod)));
          const k = e.hop * e.hop * (3 - 2 * e.hop);
          x += (to.x - x) * k;
          y += (to.y - y) * k;
        }
        ctx.beginPath();
        ctx.arc(x, y, dot, 0, Math.PI * 2);
        if (e.repeat) {
          ctx.lineWidth = 3;
          ctx.strokeStyle = white;
          ctx.stroke();
        } else {
          ctx.fillStyle = '#f0a83a';
          ctx.fill();
        }
      });
    },
  };
};

const EventStream = ({ running }) => {
  const [pods, setPods] = useState(MIN_PODS);
  const scene = useMemo(() => createScene(setPods), []);

  return (
    <div className="demo">
      <Scene
        scene={scene}
        running={running}
        label="Events queue in Kafka and are picked up by workers, which are added as the queue grows. Repeated events are ignored."
      />
      <div className="demo-bar">
        <button type="button" className="btn btn-white" onClick={scene.burst}>
          Send a burst
        </button>
        <p>
          <strong>{pods} workers</strong> running. Hollow events are repeats, and get ignored.
        </p>
      </div>
    </div>
  );
};

export default EventStream;
