'use client';

import React, { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';

/* Business Control: a control desk with one lever per benefit */

const LEVERS = [
  { name: 'Data', title: 'Less Duplicate Data Entry', color: '#3b82f6' },
  { name: 'Stock', title: 'Real-Time Stock Visibility', color: '#10b981' },
  { name: 'Finance', title: 'Clearer Financial Reporting', color: '#f59e0b' },
  { name: 'Approve', title: 'Controlled Approvals & Workflows', color: '#ef4444' },
  { name: 'Decide', title: 'Better Decision-Making', color: '#8b5cf6' },
];

export function ControlDesk() {
  const [on, setOn] = useState([true, true, true, false, false]);
  const [last, setLast] = useState(2);
  const count = on.filter(Boolean).length;

  const toggle = (index) => {
    setOn((now) => now.map((value, i) => (i === index ? !value : value)));
    setLast(index);
  };

  return (
    <div role="group" aria-label="Control desk with a lever for each benefit" className="mx-auto w-full max-w-lg lg:max-w-none">
      <div className="mx-4 rounded-t-3xl bg-sky-950 px-5 pb-8 pt-6 text-center text-white sm:mx-10" aria-live="polite">
        <span className="block text-xs font-bold uppercase tracking-widest text-sky-300">Turn Data into Growth</span>
        <span className="mt-2 block text-4xl font-extrabold sm:text-5xl">{count} of 5</span>
        <span className="mt-1 block text-sm font-semibold text-sky-100">{count === 5 ? 'Everything under control' : `${LEVERS[last].title}: ${on[last] ? 'on' : 'off'}`}</span>
        <div className="mt-4 flex gap-1.5" aria-hidden="true">
          {LEVERS.map(({ name, color }, i) => (
            <span key={name} className="h-2.5 flex-1 rounded-full bg-slate-700 transition-colors duration-500" style={{ backgroundColor: on[i] ? color : undefined }} />
          ))}
        </div>
      </div>
      <div className="relative -mt-3 rounded-3xl bg-slate-200 px-2 pb-5 pt-6 sm:px-6">
        <div className="grid grid-cols-5 gap-1 sm:gap-3">
          {LEVERS.map(({ name, title, color }, i) => (
            <button key={name} type="button" aria-pressed={on[i]} aria-label={title} onClick={() => toggle(i)} className="group flex flex-col items-center">
              <span className="h-4 w-4 rounded-full border-2 border-white transition-colors duration-500 sm:h-5 sm:w-5" style={{ backgroundColor: on[i] ? color : '#94a3b8' }} aria-hidden="true" />
              <span className="relative mt-4 block h-44 w-4 rounded-full bg-slate-800 sm:h-52" aria-hidden="true">
                <span className="absolute inset-x-0 bottom-0 rounded-full transition-all duration-500 motion-reduce:transition-none" style={{ height: on[i] ? '88%' : '12%', backgroundColor: color }} />
                <span className={`absolute left-1/2 flex h-10 w-12 -translate-x-1/2 items-center justify-center rounded-lg border-b-4 border-slate-400 bg-white transition-all duration-500 group-hover:bg-slate-50 motion-reduce:transition-none sm:w-16 ${on[i] ? 'top-0' : 'top-3/4'}`}>
                  <span className="h-1.5 w-7 rounded-full" style={{ backgroundColor: color }} />
                </span>
              </span>
              <span className="mt-3 text-xs font-bold text-slate-900 sm:text-base">{name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Ready to Get Started: drop the heavy bags and the balloon rises */

const BAGS = [
  { name: 'Manual work', x: -58, fill: '#92400e' },
  { name: 'Duplicate entry', x: 58, fill: '#a16207' },
  { name: 'Guesswork', x: 0, fill: '#78350f' },
];
const FLY = 'transition-all duration-1000 ease-in-out motion-reduce:transition-none';

function Traveller({ x, shirt, skin, hair }) {
  return (
    <g transform={`translate(${x} 214)`}>
      <path d="M-14 36V22a14 12 0 0 1 28 0V36Z" fill={shirt} />
      <circle r="10" fill={skin} />
      <path d="M-11 1A11 11 0 0 1 11 1C6-5-5-5-11 1Z" fill={hair} />
    </g>
  );
}

export function StartBalloon() {
  const [dropped, setDropped] = useState([]);
  const free = dropped.length === BAGS.length;

  return (
    <div role="group" aria-label="A balloon that rises as heavy work is dropped" className="mx-auto w-full max-w-lg lg:max-w-none">
      <svg viewBox="0 0 480 400" className="block w-full rounded-3xl bg-sky-200" aria-hidden="true">
        <circle cx="404" cy="76" r="32" fill="#fcd34d" />
        <g fill="#fff"><path d="M44 116a18 18 0 0 1 34-8 22 22 0 0 1 40 8 14 14 0 0 1 0 26H46a13 13 0 0 1-2-26Z" /><path d="M352 188a14 14 0 0 1 27-6 17 17 0 0 1 31 6 11 11 0 0 1 0 20H354a10 10 0 0 1-2-20Z" /></g>
        <path d="M0 330Q90 262 190 322T480 296V400H0Z" fill="#6ee7b7" />
        <path d="M0 366Q130 306 260 356T480 344V400H0Z" fill="#059669" />
        <g className={FLY} style={{ transform: `translate(240px, ${[106, 74, 42, 8][dropped.length]}px) scale(0.88)` }}>
          <path d="M-30 168L-22 228M30 168L22 228" stroke="#78350f" strokeWidth="3" />
          <path d="M0 8C-62 8-92 50-92 90C-92 128-52 156-30 174H30C52 156 92 128 92 90C92 50 62 8 0 8Z" fill="#ea580c" />
          <path d="M0 8C-40 8-58 50-58 90C-58 128-34 156-20 174H20C34 156 58 128 58 90C58 50 40 8 0 8Z" fill="#fff7ed" />
          <path d="M0 8C-16 8-24 50-24 90C-24 128-14 156-8 174H8C14 156 24 128 24 90C24 50 16 8 0 8Z" fill="#047857" />
          <Traveller x={-13} shirt="#1d4ed8" skin="#c68642" hair="#1e293b" />
          <Traveller x={15} shirt="#be123c" skin="#e0ac69" hair="#451a03" />
          <path d="M-36 238H36L30 278H-30Z" fill="#b45309" /><rect x="-39" y="232" width="78" height="10" rx="4" fill="#78350f" />
          <path d="M-33 254H33" stroke="#fbbf24" strokeWidth="4" />
          {BAGS.map(({ name, x, fill }, i) => {
            const gone = dropped.includes(i);
            
            return (
              <g key={name} className={FLY} style={{ transform: `translate(${x}px, ${gone ? 380 : i === 2 ? 290 : 262}px)`, opacity: gone ? 0 : 1 }}>
                <path d={i === 2 ? 'M0-14V2' : `M${x > 0 ? -22 : 22}-24L0 2`} stroke="#78350f" strokeWidth="3" />
                <path d="M-7 0H7L15 14Q18 32 0 32T-15 14Z" fill={fill} />
              </g>
            );
          })}
        </g>
      </svg>
      <span className="mt-4 block text-center text-base font-extrabold text-slate-900" aria-live="polite">
        {free ? "Let's Build a Smarter Business Together" : 'Drop what slows you down'}
      </span>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {BAGS.map(({ name }, i) => {
          const gone = dropped.includes(i);
          return (
            <button key={name} type="button" disabled={gone} onClick={() => setDropped((now) => [...now, i])} className={`flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${gone ? 'bg-emerald-100 text-emerald-800' : 'bg-brand-900 text-white hover:bg-brand-700'}`}>
              {gone && <Check size={14} strokeWidth={3} aria-hidden="true" />}
              {name}
            </button>
          );
        })}
        {free && (
          <button type="button" onClick={() => setDropped([])} aria-label="Start again" className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 text-slate-800 transition-colors hover:bg-slate-300">
            <RotateCcw size={16} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
