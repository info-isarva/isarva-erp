'use client';

import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { SectionHead, useLoop } from '../billsoft/billing/shared';

const TARGET = 60;

const STATUS = {
  setup: { label: 'Setting up', lamp: 'amber', text: 'text-amber-800', bar: 'bg-amber-400' },
  run: { label: 'Running', lamp: 'green', text: 'text-emerald-700', bar: 'bg-emerald-500' },
  stop: { label: 'Stopped', lamp: 'red', text: 'text-red-700', bar: 'bg-red-500' },
  wait: { label: 'Waiting', lamp: 'amber', text: 'text-amber-800', bar: 'bg-amber-400' },
  done: { label: 'Finished', lamp: 'green', text: 'text-emerald-700', bar: 'bg-emerald-500' },
};

// An example day. Each machine: status, pieces made, note on its display
const DAY = [
  { time: '9:00', says: 'Cutting has started. Welding and assembly are setting up.', jobs: [['run', 6, 'Setup took 20 min'], ['setup', 0, 'Setup in progress'], ['setup', 0, 'Setup in progress']] },
  { time: '11:00', says: 'All three are running and the work flows through.', jobs: [['run', 26, 'On time'], ['run', 20, 'On time'], ['run', 14, 'On time']] },
  { time: '12:00', says: 'Welding has stopped. Parts pile up before it, and assembly has nothing to do.', jobs: [['run', 36, 'On time'], ['stop', 24, 'Wire jammed at 11:30'], ['wait', 24, 'No frames to work on']] },
  { time: '2:00', says: 'Welding is fixed and catching up.', jobs: [['run', 52, 'On time'], ['run', 40, 'Lost 40 min today'], ['run', 36, 'Catching up']] },
  { time: '5:00', says: 'The day is done, and you know where the time went.', jobs: [['done', 60, 'No stops'], ['done', 60, '1 stop, 40 min'], ['done', 60, 'Waited for frames']] },
];
const LAST = DAY.length - 1;

// What gets recorded; `from` is the moment each line appears
const LOG = [
  { from: 0, time: '9:00', text: 'Setup time for each machine' },
  { from: 2, time: '11:30', text: 'Welding stopped, supervisor called' },
  { from: 3, time: '12:10', text: 'Welding running again, 40 min lost' },
  { from: 4, time: '5:00', text: 'Attendance and overtime kept in HRMS' },
];

const LAMPS = [['red', '#ef4444', 48], ['amber', '#fbbf24', 66], ['green', '#10b981', 84]];

function LampTower({ lit }) {
  return (
    <>
      <path d="M330 100 V190" stroke="#94a3b8" strokeWidth="6" />
      {LAMPS.map(([name, color, y]) => (
        <rect key={name} x="319" y={y} width="22" height="16" rx="3" fill={color} style={{ opacity: name === lit ? 1 : 0.18, transition: 'opacity 300ms' }} />
      ))}
      <circle cx="330" cy={LAMPS.find(([name]) => name === lit)[2] + 8} r="22" fill={LAMPS.find(([name]) => name === lit)[1]} opacity="0.2" />
    </>
  );
}

function Person({ x, shirt, skin, mask }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M-8 150 v38 M8 150 v38" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
      <rect x="-18" y="92" width="36" height="66" rx="14" fill={shirt} />
      <circle cy="74" r="14" fill={skin} />
      {mask ? <path d="M-16 62 q16 -14 32 0 v20 q-16 14 -32 0 z" fill="#475569" /> : <path d="M-16 71 a16 16 0 0 1 32 0 z" fill="#facc15" />}
      {mask && <rect x="-14" y="68" width="16" height="8" rx="2" fill="#bae6fd" />}
    </g>
  );
}

function Cutting({ working }) {
  return (
    <>
      <circle cx="206" cy="104" r="34" fill="#e2e8f0" stroke="#64748b" strokeWidth="5" strokeDasharray="9 5" className={working ? 'motion-safe:animate-spin' : ''} style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
      <circle cx="206" cy="104" r="8" fill="#64748b" />
      <path d="M206 104 L246 104 A40 40 0 0 0 186 69 Z" fill="#f97316" />
      <path d="M242 100 L262 132" stroke="#f97316" strokeWidth="10" strokeLinecap="round" />
      <rect x="112" y="126" width="184" height="12" rx="3" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" />
      <rect x="126" y="138" width="156" height="50" rx="6" fill="#3b82f6" />
      <circle cx="150" cy="162" r="8" fill="#ffffff" />
      <path d="M176 156 h80 M176 169 h54" stroke="#bfdbfe" strokeWidth="5" strokeLinecap="round" />
    </>
  );
}

function Welding({ working }) {
  return (
    <>
      <path d="M112 142 h112 M126 142 v46 M210 142 v46" stroke="#64748b" strokeWidth="10" strokeLinecap="round" />
      <path d="M142 136 l6 -44 l-6 -38 M192 136 l-4 -44 h-40 M146 114 h44" fill="none" stroke="#64748b" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <Person x={262} shirt="#b45309" skin="#c68642" mask />
      <path d="M252 112 L216 104" stroke="#b45309" strokeWidth="13" strokeLinecap="round" />
      <path d="M212 103 L195 95" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
      <g className={working ? 'motion-safe:animate-pulse' : ''} style={{ opacity: working ? 1 : 0 }}>
        <path d="M190 74 l4 12 l12 -4 l-6 11 l11 6 l-12 3 l3 12 l-10 -7 l-7 10 l-3 -12 l-12 2 l8 -10 l-10 -8 l13 -2 z" fill="#fb923c" />
        <circle cx="191" cy="96" r="6" fill="#fef9c3" />
      </g>
    </>
  );
}

function Assembly({ working }) {
  return (
    <>
      <rect x="112" y="138" width="112" height="12" rx="3" fill="#fdba74" />
      <path d="M124 150 v38 M212 150 v38" stroke="#d97706" strokeWidth="9" />
      <g style={{ opacity: working ? 1 : 0.15, transition: 'opacity 400ms' }}>
        <path d="M146 136 l6 -38 l-7 -40 M194 136 l-5 -38 M149 118 h42" fill="none" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
        <path d="M150 86 L143 52" stroke="#ea580c" strokeWidth="10" strokeLinecap="round" />
        <rect x="143" y="91" width="54" height="10" rx="5" fill="#ea580c" />
      </g>
      <Person x={262} shirt="#0f766e" skin="#e0ac7e" />
      <path d={working ? 'M252 112 L216 100' : 'M252 112 L246 146'} stroke="#0f766e" strokeWidth="13" strokeLinecap="round" />
      {working && <path d="M214 90 v16 M214 94 h-14" stroke="#2563eb" strokeWidth="8" strokeLinecap="round" />}
    </>
  );
}

// Cut pipes wait before welding, bare frames wait before assembly
function Waiting({ count, frames }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) =>
        frames ? (
          <path key={i} d={`M${14 + (i % 3) * 28} ${186 - Math.floor(i / 3) * 34} l3 -28 h14 l3 28 M${16 + (i % 3) * 28} ${174 - Math.floor(i / 3) * 34} h16`} fill="none" stroke="#64748b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <rect key={i} x={8 + (i % 2) * 44} y={178 - Math.floor(i / 2) * 13} width="40" height="10" rx="5" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" />
        ),
      )}
      {count > 0 && <text x="50" y="92" textAnchor="middle" fontSize="18" fontWeight="700" fill={count > 10 ? '#b91c1c' : '#475569'}>{count} waiting</text>}
    </>
  );
}

const MACHINES = [['Cutting', Cutting], ['Welding', Welding], ['Assembly', Assembly]];

export default function FloorDay() {
  const [ref, playing] = useLoop();
  const reduced = useReducedMotion();
  const [auto, setAuto] = useState(0);
  const [picked, setPicked] = useState(null);
  // With reduced motion the day rests on the stop, which is the point of the picture
  const now = picked ?? (reduced ? 2 : auto);
  const { says, jobs } = DAY[now];

  useEffect(() => {
    if (!playing || picked !== null) return undefined;
    const timer = setTimeout(() => setAuto(auto === LAST ? 0 : auto + 1), auto === 2 ? 5500 : 3800);
    return () => clearTimeout(timer);
  }, [playing, picked, auto]);

  return (
    <section id="shop-floor" className="section-padding scroll-mt-16 bg-stone-100">
      <div className="site-container" ref={ref}>
        <SectionHead
          label="Shop-Floor Displays"
          title="Today on the Factory Floor"
          tagline="A display at each machine shows the target, the work done and why it stopped."
        />

        <div className="mx-auto flex max-w-xl gap-1 rounded-full bg-white p-1">
          {DAY.map(({ time }, index) => (
            <button
              key={time}
              type="button"
              aria-pressed={now === index}
              onClick={() => setPicked(index)}
              className={`flex-1 rounded-full py-2 text-sm font-semibold tabular-nums transition-colors ${now === index ? 'bg-orange-700 text-white' : 'text-slate-700 hover:bg-orange-100'}`}
            >
              {time}
            </button>
          ))}
        </div>
        <span className="mx-auto mt-4 flex min-h-12 max-w-xl items-start justify-center text-center font-semibold text-slate-900 sm:min-h-6" aria-live={picked === null ? 'off' : 'polite'}>
          {says}
        </span>

        <div className="mt-4 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0">
          {MACHINES.map(([name, Machine], index) => {
            const [status, made, note] = jobs[index];
            const { label, lamp, text, bar } = STATUS[status];
            return (
              <div key={name} className="flex flex-col items-center">
                <svg viewBox="0 30 360 166" className="block h-auto w-full max-w-sm" aria-hidden="true">
                  <rect y="188" width="360" height="8" fill="#d6d3d1" />
                  {index > 0 && <Waiting count={jobs[index - 1][1] - made} frames={index === 2} />}
                  <Machine working={status === 'run'} />
                  <LampTower lit={lamp} />
                </svg>
                <div className="relative mt-5 w-11/12 grow max-w-xs rounded-lg border border-stone-300 bg-white px-4 pb-4 pt-6 text-left">
                  <span className="absolute -top-2 left-1/2 h-5 w-16 -translate-x-1/2 rounded bg-slate-400" aria-hidden="true" />
                  <div className="flex items-baseline justify-between gap-2">
                    <h3>{name}</h3>
                    <span className={`text-sm font-bold ${text}`}>{label}</span>
                  </div>
                  <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
                    <div className={`h-full origin-left rounded-full transition-all duration-700 ${bar}`} style={{ transform: `scaleX(${made / TARGET})` }} />
                  </div>
                  <div className="mt-2 flex flex-wrap justify-between gap-x-3 text-sm text-slate-600">
                    <span className="tabular-nums">{made} of {TARGET}</span>
                    <span>{note}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-12 max-w-5xl text-left">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h3>Written down for you</h3>
            <span className="text-sm text-slate-600">Example day. Displays are offered with our hardware partner, RDL.</span>
          </div>
          <ol className="mt-4 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
            {LOG.map(({ from, time, text }) => (
              <li key={time} className={`border-t-4 pt-3 transition-colors duration-500 ${now >= from ? 'border-orange-600' : 'border-stone-300'}`}>
                <span className="block text-sm font-bold tabular-nums text-orange-800">{time}</span>
                <span className="block text-slate-700">{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
