import React, { useRef, useState } from 'react';
import useTick from './useTick';

const stores = ['Store A', 'Store B', 'Store C'];
const stages = ['Traefik gateway', 'Access check', '.NET + Spring Boot', 'RabbitMQ', 'My Inventory Service'];
const START_STOCK = [24, 18, 31];
const JOURNEY = 3.2;
const NEXT_SALE = 1.5;

const CENTER = 210;
const stageY = (i) => 66 + i * 50;
const storeX = (i) => 70 + i * 140;
const route = (i) =>
  `M${storeX(i)} 0C${storeX(i)} 40 ${CENTER} 14 ${CENTER} 66V${stageY(4)}C${CENTER} 318 ${storeX(i)} 292 ${storeX(i)} 332`;

const SaleFlow = ({ running }) => {
  const [stock, setStock] = useState(START_STOCK);
  const [landed, setLanded] = useState(null);
  const sales = useRef([]);
  const wait = useRef(0.4);
  const paths = useRef([]);
  const dots = useRef([]);
  const nodes = useRef([]);

  const sell = (store) => {
    if (sales.current.length < 8) sales.current.push({ store, progress: 0 });
  };

  useTick(running, (dt) => {
    wait.current -= dt;
    if (wait.current <= 0) {
      sell(Math.floor(Math.random() * 3));
      wait.current = NEXT_SALE;
    }
    const near = stages.map(() => 0);
    dots.current.forEach((dot, i) => {
      const sale = sales.current[i];
      dot.style.opacity = sale ? 1 : 0;
      if (!sale) return;
      sale.progress += dt / JOURNEY;
      const path = paths.current[sale.store];
      const { x, y } = path.getPointAtLength(Math.min(sale.progress, 1) * path.getTotalLength());
      dot.setAttribute('cx', x);
      dot.setAttribute('cy', y);
      stages.forEach((_, n) => {
        near[n] = Math.max(near[n], 1 - Math.abs(y - stageY(n)) / 26);
      });
    });
    nodes.current.forEach((node, n) => node.setAttribute('r', 8 + 7 * Math.max(0, near[n])));

    const done = sales.current.filter((s) => s.progress >= 1);
    if (done.length) {
      sales.current = sales.current.filter((s) => s.progress < 1);
      const { store } = done[done.length - 1];
      setStock((old) =>
        old.map((count, i) => {
          const sold = done.filter((s) => s.store === i).length;
          return count - sold > 0 ? count - sold : START_STOCK[i];
        })
      );
      setLanded({ store, id: Math.random() });
    }
  });

  return (
    <div className="flow">
      <div className="flow-row" role="group" aria-label="Make a sale in">
        {stores.map((name, i) => (
          <button key={name} type="button" className="btn btn-white" onClick={() => sell(i)}>
            {name}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 420 332" role="img" aria-label={`A sale passes through ${stages.join(', ')}, then updates that store's stock`}>
        {stores.map((name, i) => (
          <path key={name} ref={(el) => (paths.current[i] = el)} d={route(i)} className="flow-path" />
        ))}
        {stages.map((stage, i) => (
          <g key={stage}>
            <circle ref={(el) => (nodes.current[i] = el)} cx={CENTER} cy={stageY(i)} r="8" className="flow-node" />
            <text x={CENTER + 26} y={stageY(i) + 6} className={i === 4 ? 'flow-mine' : undefined}>
              {stage}
            </text>
          </g>
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <circle key={i} ref={(el) => (dots.current[i] = el)} r="6" className="flow-sale" />
        ))}
      </svg>
      <div className="flow-row">
        {stores.map((name, i) => (
          <p key={name} className="flow-stock">
            <span key={landed?.store === i ? landed.id : 'still'} className={landed?.store === i ? 'bump' : undefined}>
              {stock[i]}
            </span>
            in stock
          </p>
        ))}
      </div>
    </div>
  );
};

export default SaleFlow;
