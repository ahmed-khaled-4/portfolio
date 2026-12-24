import React, { useRef, useState } from 'react';
import useTick from './useTick';

const samples = [
  {
    language: 'Python',
    mark: '#',
    code: 'def retry(fn, times):\n    for _ in range(times):\n        try:\n            return fn()\n        except Exception:\n            pass',
    wrong: 'Calls fn forever until it works.',
    right: 'Tries fn up to `times` times.',
  },
  {
    language: 'JavaScript',
    mark: '//',
    code: 'const isLeap = (year) =>\n  year % 4 === 0 &&\n  (year % 100 !== 0 || year % 400 === 0);',
    wrong: 'True every fourth year.',
    right: 'True for leap years, centuries included.',
  },
  {
    language: 'Java',
    mark: '//',
    code: 'int clamp(int v, int lo, int hi) {\n  return Math.max(lo, Math.min(hi, v));\n}',
    wrong: 'Rounds v to the nearest bound.',
    right: 'Keeps v between lo and hi.',
  },
];

const SPEED = 24;
const finished = { index: 0, text: samples[0].right, verdict: 'pass' };

// Type a wrong comment, have it rejected, delete it, then type one that passes.
const frameAt = (index, time) => {
  const { wrong, right } = samples[index];
  const typed = wrong.length / SPEED;
  const rejected = typed + 0.7;
  const cleared = rejected + 1.5;
  const erased = cleared + wrong.length / (SPEED * 3);
  const retyped = erased + right.length / SPEED;
  const passed = retyped + 0.6;
  if (time < rejected) return { text: wrong.slice(0, Math.floor(time * SPEED)), verdict: time < typed ? 'write' : 'check' };
  if (time < cleared) return { text: wrong, verdict: 'fail' };
  if (time < erased) return { text: wrong.slice(0, Math.ceil((erased - time) * SPEED * 3)), verdict: 'write' };
  if (time < passed) return { text: right.slice(0, Math.floor((time - erased) * SPEED)), verdict: time < retyped ? 'write' : 'check' };
  if (time < passed + 2.6) return { text: right, verdict: 'pass' };
  return null;
};

const verdicts = {
  write: 'Generator is writing',
  check: 'Validator is checking',
  fail: 'Rejected. The code doesn’t do that',
  pass: 'Approved. It matches the code',
};

const AgentReview = ({ running }) => {
  const time = useRef(0);
  const [frame, setFrame] = useState(finished);

  useTick(running, (dt) => {
    time.current += dt;
    let { index } = frame;
    let next = frameAt(index, time.current);
    if (!next) {
      index = (index + 1) % samples.length;
      time.current = 0;
      next = { text: '', verdict: 'write' };
    }
    if (next.text !== frame.text || next.verdict !== frame.verdict) setFrame({ index, ...next });
  });

  const sample = samples[frame.index];
  return (
    <div className="review" role="img" aria-label="One agent writes a wrong comment, the validator rejects it, and the corrected comment is approved">
      <div aria-hidden="true">
        <p className="review-language">{sample.language}</p>
        <pre>
          <span className={`review-comment is-${frame.verdict}`}>
            {sample.mark} <span>{frame.text}</span>
            <i />
          </span>
          <code>{sample.code}</code>
        </pre>
        <p className={`review-verdict is-${frame.verdict}`}>{verdicts[frame.verdict]}</p>
      </div>
    </div>
  );
};

export default AgentReview;
