import React, { useEffect, useRef } from 'react';
import { canAnimate } from '../scroll';

const VERTEX = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';

// Stage lights in haze: a blue wash, a glow low in the middle, and a few beams
// that sway on their own and lean towards the pointer.
const FRAGMENT = `
precision highp float;
uniform vec2 uSize;
uniform float uTime;
uniform float uPower;
uniform vec2 uPointer;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float haze(vec2 p) { return 0.5 * noise(p) + 0.3 * noise(p * 2.1 + 7.0) + 0.2 * noise(p * 4.3 + 3.0); }

float beam(vec2 p, vec2 from, float angle, float width) {
  vec2 d = p - from;
  float off = (atan(d.x, -d.y) - angle) / width;
  return exp(-off * off) * smoothstep(1.9, 0.1, length(d));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  float aspect = uSize.x / uSize.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y);
  float lean = uPointer.x * 0.28;
  float t = uTime * 0.35;

  vec3 color = mix(vec3(0.04, 0.14, 0.56), vec3(0.02, 0.06, 0.34), smoothstep(0.0, 1.0, uv.y));
  float fog = haze(p * 2.2 + vec2(t * 0.35, -t * 0.2));

  vec2 g = (p - vec2(uPointer.x * 0.12, 0.12)) * vec2(0.75, 1.25);
  color = mix(color, vec3(0.08, 0.36, 0.74), exp(-dot(g, g) * 3.4) * (0.65 + 0.5 * fog));

  float w = 0.45 * aspect;
  float cool = beam(p, vec2(-w, 1.12), 0.50 + 0.13 * sin(t) + lean, 0.085)
             + beam(p, vec2(-w * 0.45, 1.16), 0.20 + 0.16 * sin(t * 0.8 + 1.7) + lean, 0.07)
             + beam(p, vec2(w * 0.5, 1.16), -0.24 + 0.15 * sin(t * 0.9 + 4.0) + lean, 0.075)
             + beam(p, vec2(w * 1.05, 1.12), -0.56 + 0.12 * sin(t * 1.1 + 2.4) + lean, 0.09);
  float warm = beam(p, vec2(w * 0.8, 1.14), -0.42 + 0.20 * sin(t * 0.7) + lean, 0.05);
  float lit = 0.55 + 0.9 * fog;
  color += vec3(0.10, 0.21, 0.34) * cool * lit;
  color += vec3(0.42, 0.22, 0.04) * warm * lit;

  // White text sits on this, so luminance has a ceiling: 3:1 behind the big
  // headings, 4.5:1 near the top and bottom edges where small text goes. Only red
  // and green are held back, which keeps the light a vivid blue.
  float headings = smoothstep(0.34, 0.5, uv.y) * (1.0 - smoothstep(0.88, 0.94, uv.y));
  color = clamp(color, 0.0, 1.0);
  vec3 linear = pow(color, vec3(2.2));
  float room = mix(0.155, 0.26, headings) - 0.0722 * linear.b;
  float level = dot(linear.rg, vec2(0.2126, 0.7152));
  float knee = room * 0.5;
  float held = level < knee ? level : knee + (room - knee) * (1.0 - exp((knee - level) / (room - knee)));
  color.rg *= pow(held / max(level, 0.0001), 1.0 / 2.2);

  color *= mix(0.05, 1.0, uPower);
  color += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.022;
  gl_FragColor = vec4(color, 1.0);
}`;

const compile = (gl) => {
  const program = gl.createProgram();
  [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ].forEach(([type, source]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
};

// Decorative. Without WebGL, the CSS gradient on .light-field shows instead.
const LightField = ({ isHidden }) => {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
    const program = gl && compile(gl);
    if (!program) return undefined;

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const at = (name) => gl.getUniformLocation(program, name);
    const uniforms = { size: at('uSize'), time: at('uTime'), power: at('uPower'), pointer: at('uPointer') };

    const moving = canAnimate();
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let frame = 0;
    const start = performance.now();

    const draw = (now) => {
      const time = moving ? (now - start) / 1000 : 8;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      gl.uniform2f(uniforms.size, canvas.width, canvas.height);
      gl.uniform1f(uniforms.time, time);
      gl.uniform1f(uniforms.power, moving ? 1 - (1 - Math.min(time / 1.4, 1)) ** 3 : 1);
      gl.uniform2f(uniforms.pointer, pointer.x, pointer.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now) => {
      if (!isHidden?.()) draw(now);
      frame = requestAnimationFrame(loop);
    };

    // The field is soft, so half resolution looks the same and costs far less.
    const resize = new ResizeObserver(() => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * 0.5));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * 0.5));
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw(performance.now());
    });
    resize.observe(canvas);

    const onPointer = (e) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && moving) frame = requestAnimationFrame(loop);
    });
    seen.observe(canvas);
    if (moving) window.addEventListener('pointermove', onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      window.removeEventListener('pointermove', onPointer);
    };
  }, [isHidden]);

  return <canvas ref={ref} className="light-field" aria-hidden="true" />;
};

export default LightField;
