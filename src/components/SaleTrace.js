import React, { useEffect, useState } from 'react';

const stores = ['Store A', 'Store B', 'Store C'];

const stages = [
  { name: 'Traefik', note: 'A sale leaves the till. Traefik routes it into the platform.' },
  {
    name: 'API gateway',
    note: 'One entry point for every service. Role-based access decides what this user may do.',
  },
  {
    name: '.NET + Spring Boot',
    note: 'Containerized microservices in two runtimes process the sale.',
  },
  {
    name: 'RabbitMQ',
    note: 'The services talk through events on a queue, so they stay independent of each other.',
  },
];

const LAST = stages.length;
const STEP_MS = 1600;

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
    note = `Saved to PostgreSQL, where only ${stores[store]} can see it. The other tenants stay dark.`;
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
              {name} data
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
