import { useEffect, useRef } from 'react';

// Calls fn(secondsSinceLastFrame) every frame while running.
const useTick = (running, fn) => {
  const latest = useRef(fn);
  latest.current = fn;

  useEffect(() => {
    if (!running) return undefined;
    let last = performance.now();
    let frame = requestAnimationFrame(function loop(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      latest.current(dt);
      frame = requestAnimationFrame(loop);
    });
    return () => cancelAnimationFrame(frame);
  }, [running]);
};

export default useTick;
