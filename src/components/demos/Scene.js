import React, { useEffect, useRef } from 'react';
import useTick from './useTick';

// A canvas driven by a scene object: step(dt, pointer) moves it on and
// paint(ctx, width, height) draws it. It is run in for a few seconds first, so
// a paused scene still looks like something is happening.
const Scene = ({ scene, running, label }) => {
  const canvas = useRef(null);
  const pointer = useRef(null);

  const paint = () => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!ctx) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, el.clientWidth, el.clientHeight);
    scene.paint(ctx, el.clientWidth, el.clientHeight);
  };

  useEffect(() => {
    for (let i = 0; i < 90; i += 1) scene.step(0.05, null);
    const el = canvas.current;
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      el.width = Math.round(el.clientWidth * ratio);
      el.height = Math.round(el.clientHeight * ratio);
      paint();
    });
    resize.observe(el);
    return () => resize.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene]);

  useTick(running, (dt) => {
    scene.step(dt, pointer.current);
    paint();
  });

  return (
    <canvas
      ref={canvas}
      className="scene"
      role="img"
      aria-label={label}
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        pointer.current = { x: e.clientX - box.left, y: e.clientY - box.top };
      }}
      onPointerLeave={() => {
        pointer.current = null;
      }}
    />
  );
};

export default Scene;
