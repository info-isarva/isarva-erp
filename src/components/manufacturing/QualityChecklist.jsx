'use client';

import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { SectionHead, useLoop } from '../billsoft/billing/shared';

const EASE = '500ms cubic-bezier(0.22, 1, 0.36, 1)';

// The end of a pipe; the green ring is where its inner edge may be
function Pipe({ value }) {
  const wall = (mm) => 18 + (mm - 1.6) * 40;
  const inner = 92 - wall(value);
  return (
    <>
      <circle cx="240" cy="138" r="92" fill="#94a3b8" />
      <circle cx="240" cy="138" r={inner} fill="#fef3c7" style={{ transition: `r ${EASE}` }} />
      <circle cx="240" cy="138" r={92 - wall(2)} fill="none" stroke="#34d399" strokeWidth={wall(2.1) - wall(1.9)} opacity="0.55" />
      <g style={{ transform: `translateX(${240 + inner}px)`, transition: `transform ${EASE}` }}>
        <path d="M0 128 V262 H-15 V160 Z" fill="#0f766e" />
      </g>
      <path d="M332 128 V262 H347 V160 Z" fill="#0f766e" />
      <rect x="150" y="256" width="240" height="26" rx="4" fill="#14b8a6" />
      {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${166 + i * 15} 256 v${i % 5 ? 8 : 14}`} stroke="#ffffff" strokeWidth="2" />)}
    </>
  );
}

// The lean is drawn larger than it is; the bubble shows it too
function Frame({ value }) {
  return (
    <>
      <path d="M240 34 V282" stroke="#14b8a6" strokeWidth="3" strokeDasharray="8 8" />
      <g style={{ transform: `rotate(${value * 2.2}deg)`, transformOrigin: '240px 282px', transition: `transform ${EASE}` }}>
        <path d="M172 280 L182 128 H298 L308 280 M177 206 H303" fill="none" stroke="#64748b" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="170" y="88" width="140" height="32" rx="7" fill="#facc15" />
        <rect x="202" y="95" width="76" height="18" rx="9" fill="#d9f99d" />
        <path d="M229 93 v22 M251 93 v22" stroke="#4d7c0f" strokeWidth="2.5" />
        <circle cx="240" cy="104" r="7" fill="#65a30d" style={{ transform: `translateX(${value * -5.4}px)`, transition: `transform ${EASE}` }} />
      </g>
    </>
  );
}

function Chair({ value }) {
  const seat = (mm) => 282 - (110 + (mm - 425) * 1.3);
  const top = seat(value);
  const slide = { transform: `translateY(${top}px)`, transition: `transform ${EASE}` };
  return (
    <>
      <rect x="110" y={seat(460)} width="262" height={seat(440) - seat(460)} fill="#34d399" opacity="0.45" />
      <rect x="92" y="34" width="34" height="248" fill="#14b8a6" />
      {Array.from({ length: 19 }, (_, i) => <path key={i} d={`M126 ${270 - i * 13} h${i % 5 ? -10 : -20}`} stroke="#ffffff" strokeWidth="2" />)}
      <g style={{ transform: `scaleY(${282 - top})`, transformOrigin: '0 282px', transition: `transform ${EASE}` }}>
        <rect x="200" y="281" width="12" height="1" fill="#64748b" />
        <rect x="306" y="281" width="12" height="1" fill="#64748b" />
      </g>
      <g style={slide}>
        <path d="M126 -2 H196" stroke="#0f766e" strokeWidth="4" strokeDasharray="7 6" />
        <path d="M204 -8 L190 -98" stroke="#ea580c" strokeWidth="19" strokeLinecap="round" />
        <rect x="190" y="-4" width="138" height="19" rx="9" fill="#ea580c" />
      </g>
    </>
  );
}

// `value` is the size the drawing shows
const CHECKS = [
  { tab: 'Before', title: 'Before production', Picture: Pipe, value: 2, points: ['Pipe is the right thickness', 'Wood has no cracks', 'Paint is the right colour'] },
  { tab: 'During', title: 'During production', Picture: Frame, value: 0, points: ['Frame stands straight', 'Welds are complete', 'Holes line up'] },
  { tab: 'Final', title: 'Final check', Picture: Chair, value: 450, points: ['Seat is at the right height', 'Paint has no scratches', 'All screws are tight'] },
];
const POINTS = 3;
// The example ticks each point in turn and rests a moment on every finished list
const BEATS = CHECKS.length * (POINTS + 2);
const NONE = CHECKS.map(() => Array(POINTS).fill(false));

export default function QualityChecklist() {
  const [ref, playing] = useLoop();
  const reduced = useReducedMotion();
  const [beat, setBeat] = useState(0);
  // null while the example plays, then the visitor's own list and ticks
  const [own, setOwn] = useState(null);

  useEffect(() => {
    if (!playing || own) return undefined;
    const timer = setTimeout(() => setBeat((beat + 1) % BEATS), 1000);
    return () => clearTimeout(timer);
  }, [playing, own, beat]);

  const autoCheck = reduced ? 0 : Math.floor(beat / (POINTS + 2));
  const ticks = own?.ticks ?? CHECKS.map((_, c) => Array.from({ length: POINTS }, (_, p) => reduced || c < autoCheck || (c === autoCheck && p < beat % (POINTS + 2))));
  const index = own?.check ?? autoCheck;
  const { title, Picture, value, points } = CHECKS[index];
  const done = ticks[index].filter(Boolean).length;
  const complete = done === POINTS;

  const tick = (point) => setOwn({ check: index, ticks: ticks.map((list, c) => (c === index ? list.map((on, p) => (p === point ? !on : on)) : list)) });

  return (
    <section id="quality" className="section-padding scroll-mt-16 bg-amber-50">
      <div className="site-container" ref={ref}>
        <SectionHead
          label="Quality Checks"
          title="Three Checks, No Paper Forms"
          tagline="Inspectors tick a digital checklist before, during and after production. Try one."
        />

        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 text-left lg:grid-cols-2 lg:gap-14">
          <div className="overflow-hidden rounded-3xl bg-amber-100">
            <svg viewBox="0 0 480 312" className="block h-auto w-full" aria-hidden="true">
              <rect y="282" width="480" height="30" fill="#fcd34d" />
              <Picture value={value} />
              <g transform="translate(396 62) rotate(-10)" style={{ opacity: complete ? 1 : 0, transition: 'opacity 250ms' }}>
                <rect x="-72" y="-25" width="144" height="50" rx="8" fill="#ffffff" stroke="#047857" strokeWidth="5" />
                <text y="9" textAnchor="middle" fontSize="25" fontWeight="700" fill="#047857">CHECKED</text>
              </g>
            </svg>
          </div>

          <div>
            <div className="grid grid-cols-3 gap-2">
              {CHECKS.map(({ tab }, i) => (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={i === index}
                  onClick={() => setOwn({ check: i, ticks: own?.ticks ?? NONE })}
                  className={`border-b-4 pb-2 text-left font-semibold transition-colors ${i === index ? 'border-teal-600 text-teal-800' : 'border-amber-200 text-slate-600 hover:border-teal-300'}`}
                >
                  {i + 1}. {tab}
                </button>
              ))}
            </div>
            <div className="mt-6 flex items-baseline justify-between gap-3">
              <h3>{title}</h3>
              <span className={`text-sm font-bold ${complete ? 'text-emerald-700' : 'text-slate-600'}`} aria-live={own ? 'polite' : 'off'}>{complete ? 'Checked' : `${done} of ${POINTS} done`}</span>
            </div>
            <ul className="mt-3 border-t border-amber-200">
              {points.map((point, p) => {
                const on = ticks[index][p];
                return (
                  <li key={point} className="border-b border-amber-200">
                    <button type="button" role="checkbox" aria-checked={on} onClick={() => tick(p)} className="flex w-full items-center gap-4 py-4 text-left">
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 transition-colors duration-300 ${on ? 'border-teal-600 bg-teal-600 text-white' : 'border-slate-400 bg-white text-white'}`} aria-hidden="true">
                        {on && <Check size={20} strokeWidth={3} />}
                      </span>
                      <span className="font-medium text-slate-900">{point}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <span className="mt-3 block text-sm text-slate-600">Example checklist</span>
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-6 border-t border-amber-200 pt-8 text-left md:grid-cols-2 md:gap-14">
          <div>
            <h3 className="mb-1">See results as they happen</h3>
            <p>Checks and rework are recorded on the shop-floor screen, not typed up later.</p>
          </div>
          <div>
            <h3 className="mb-1">Easier audits</h3>
            <p>Every completed checklist is already in one place when an auditor asks.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
