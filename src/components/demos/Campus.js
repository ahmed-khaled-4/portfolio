import React, { useMemo } from 'react';
import { CREAM, INK, ORANGE } from './colors';
import Scene from './Scene';

const RINGS = [0.68, 0.78, 0.88, 0.98];

const createScene = () => {
  const nodes = Array.from({ length: 200 }, (_, i) => {
    const coap = i >= 100;
    const k = i % 100;
    const spread = ((Math.floor(k / 4) + 0.5 + (k % 4) * 0.25) / 25.75) * Math.PI * 0.94 + Math.PI * 0.03;
    return { angle: (coap ? -Math.PI / 2 : Math.PI / 2) + spread, ring: RINGS[k % 4], color: coap ? CREAM : ORANGE, glow: 0 };
  });
  const gateways = Array.from({ length: 10 }, (_, i) => ({ angle: ((i + 0.5) / 10) * Math.PI * 2 - Math.PI / 2, glow: 0 }));
  let pulses = [];
  let due = 0;
  let core = 0;
  let clock = 0;
  let size = { w: 1, h: 1, r: 1 };

  const spot = (angle, ring) => ({
    x: size.w / 2 + Math.cos(angle) * ring * size.r,
    y: size.h / 2 + Math.sin(angle) * ring * size.r,
  });
  const turn = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
  const send = (node) => {
    if (pulses.length > 70) return;
    node.glow = 1;
    const gateway = gateways.reduce((best, g) => (turn(g.angle, node.angle) < turn(best.angle, node.angle) ? g : best));
    pulses.push({ node, gateway, t: 0 });
  };

  return {
    step(dt, pointer) {
      clock += dt;
      due -= dt;
      if (due <= 0) {
        send(nodes[Math.floor(Math.random() * nodes.length)]);
        due = 0.09;
      }
      if (pointer) {
        nodes.forEach((node) => {
          const { x, y } = spot(node.angle, node.ring);
          if (node.glow < 0.15 && Math.hypot(pointer.x - x, pointer.y - y) < 44) send(node);
        });
      }
      nodes.forEach((n) => (n.glow = Math.max(0, n.glow - dt * 1.3)));
      gateways.forEach((g) => (g.glow = Math.max(0, g.glow - dt * 2)));
      core = Math.max(0, core - dt * 1.6);
      pulses.forEach((p) => {
        const before = p.t;
        p.t += dt * 1.1;
        if (before < 1 && p.t >= 1) p.gateway.glow = 1;
        if (p.t >= 2) core = Math.min(1, core + 0.35);
      });
      pulses = pulses.filter((p) => p.t < 2);
    },
    paint(ctx, w, h) {
      size = { w, h, r: Math.min(w, h) / 2 - 6 };
      const dot = ({ x, y }, r, color, alpha = 1) => {
        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      };
      const scale = Math.max(0.55, Math.min(1, size.r / 260));

      ctx.strokeStyle = `${CREAM}38`;
      ctx.lineWidth = 1.5;
      gateways.forEach((g) => {
        const from = spot(g.angle, 0.44);
        ctx.beginPath();
        ctx.moveTo(w / 2, h / 2);
        ctx.lineTo(from.x, from.y);
        ctx.stroke();
      });
      nodes.forEach((n) => {
        const wave = 0.012 * Math.sin(clock * 1.4 + n.angle * 5 + n.ring * 9);
        const at = spot(n.angle, n.ring + wave);
        if (n.glow > 0) dot(at, (6 + 10 * n.glow) * scale, n.color, 0.28 * n.glow);
        dot(at, (4 + 3.5 * n.glow) * scale, n.color, 0.7 + 0.3 * n.glow);
      });
      pulses.forEach((p) => {
        const a = p.t < 1 ? spot(p.node.angle, p.node.ring) : spot(p.gateway.angle, 0.44);
        const b = p.t < 1 ? spot(p.gateway.angle, 0.44) : { x: w / 2, y: h / 2 };
        const k = p.t % 1;
        dot({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k }, 3.5 * scale, CREAM);
      });
      gateways.forEach((g) => {
        dot(spot(g.angle, 0.44), (11 + 4 * g.glow) * scale, CREAM);
        dot(spot(g.angle, 0.44), 6.5 * scale, g.glow > 0.2 ? ORANGE : INK);
      });
      dot({ x: w / 2, y: h / 2 }, (62 + 9 * core) * scale, ORANGE);
      ctx.fillStyle = INK;
      ctx.textAlign = 'center';
      ctx.font = `650 ${Math.round(16 * Math.max(0.72, scale))}px "Archivo Variable", sans-serif`;
      ctx.fillText('Dashboards', w / 2, h / 2 + 5);
      ctx.textAlign = 'left';
    },
  };
};

const Campus = ({ running }) => {
  const scene = useMemo(createScene, []);
  return (
    <div className="demo">
      <Scene
        scene={scene}
        running={running}
        label="200 nodes, half MQTT and half CoAP, send readings through 10 gateways to the dashboards"
      />
      <div className="demo-bar">
        <p>
          <span className="key key-hi">100 MQTT nodes</span>
          <span className="key">100 CoAP nodes</span>
          <span className="key key-ring">10 gateways</span>
        </p>
      </div>
    </div>
  );
};

export default Campus;
