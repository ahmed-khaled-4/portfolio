import React, { useEffect, useState } from 'react';

const stores = ['Store A', 'Store B', 'Store C'];

const stages = [
  { name: 'Traefik gateway', note: 'A sale leaves the till and enters through one gateway.' },
  { name: 'Access check', note: 'Role-based access decides what this user may do, and for which store.' },
  { name: '.NET + Spring Boot', note: 'Ten containerized services share the work. The sale is processed here.' },
  { name: 'RabbitMQ', note: 'The sale is announced as an event on a queue.' },
  { name: 'Inventory Service', note: 'The service I owned. It hears the event and updates the stock.' },
];

const LAST = stages.length;
const STEP_MS = 1500;

const prefersReducedMotion = () =>
  Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

const stageClass = (step, i) => {
  if (step === i) return 'is-now';
  return step > i ? 'is-done' : '';
};

const SaleTrace = () => {
  const [store, setStore] = useState(null);
  const [step, setStep] = useState(-1);

  useEffect(() => {
    if (store === null || step >= LAST) return undefined;
    const timer = setTimeout(() => setStep(step + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [store, step]);

  const send = (index) => {
    setStore(index);
    setStep(prefersReducedMotion() ? LAST : 0);
  };

  let note = 'Pick a store to send a sale through the system.';
  if (step === LAST) {
    note = `${stores[store]}’s stock is up to date in PostgreSQL. The other stores never see it.`;
  } else if (store !== null) {
    note = stages[step].note;
  }

  return (
    <div className="trace">
      <div className="trace-flow">
        <div className="trace-stores" role="group" aria-label="Send a sale from">
          {stores.map((name, i) => (
            <button key={name} type="button" aria-pressed={store === i} onClick={() => send(i)}>
              {name}
            </button>
          ))}
        </div>
        <ol className="trace-stages">
          {stages.map((stage, i) => (
            <li key={stage.name} className={stageClass(step, i)}>
              {stage.name}
            </li>
          ))}
        </ol>
        <ul className="trace-tenants" aria-label="PostgreSQL tenants">
          {stores.map((name, i) => (
            <li key={name} className={step === LAST && store === i ? 'is-lit' : ''}>
              {name} stock
            </li>
          ))}
        </ul>
      </div>
      <p className="trace-note" role="status">
        {note}
      </p>
    </div>
  );
};

export default SaleTrace;
