'use client';

import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { SectionHead, useLoop } from '../billsoft/billing/shared';

// Example stock: how many are in the store, how many are on the floor, and how many one request moves
const ITEMS = [
  { name: 'Steel pipes', store: 12, floor: 3, move: 4 },
  { name: 'Wood sheets', store: 10, floor: 4, move: 3 },
  { name: 'Paint tins', store: 9, floor: 0, move: 5 },
  { name: 'Screw boxes', store: 8, floor: 5, move: 2 },
];
const PAINT = 2;
const SLOTS = 12;

const STEPS = [
  { button: 'Ask for more', says: ({ name, move }) => `The factory floor needs ${move} ${name.toLowerCase()}.` },
  { button: 'Approve', says: ({ name, move }) => `${move} ${name.toLowerCase()} requested. Nothing moves until it is approved.` },
  { button: 'Start again', says: ({ name, move }) => `Approved. ${move} ${name.toLowerCase()} moved, and both counts are updated.` },
];

const SHAPES = [
  <circle key="pipe" cx="10" cy="10" r="6.5" fill="#ffffff" stroke="#64748b" strokeWidth="4" />,
  <path key="wood" d="M1 6 h18 M1 14 h18" stroke="#d97706" strokeWidth="6" />,
  <g key="paint">
    <path d="M4 7 a6 5 0 0 1 12 0" fill="none" stroke="#94a3b8" strokeWidth="2" />
    <rect x="3" y="6" width="14" height="13" rx="2" fill="#ea580c" />
    <rect x="3" y="10" width="14" height="5" fill="#fed7aa" />
  </g>,
  <g key="screws">
    <rect x="1" y="4" width="18" height="15" rx="2" fill="#2563eb" />
    <rect x="7" y="4" width="6" height="5" fill="#bfdbfe" />
  </g>,
];

function Rack({ title, counts, chosen }) {
  return (
    <div className="border-x-4 border-blue-500 bg-blue-50">
      <h3 className="px-2 py-3 text-center sm:px-5 sm:text-left">{title}</h3>
      {ITEMS.map(({ name }, item) => (
        <div key={name} className={`border-b-4 border-orange-400 px-2 pb-1 pt-3 transition-colors duration-300 sm:px-5 ${chosen === item ? 'bg-yellow-100' : ''}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-2 text-sm">
            <span className="text-slate-700">{name}</span>
            <span className={`font-bold tabular-nums ${counts[item] ? 'text-slate-900' : 'text-red-700'}`}>{counts[item] || <><span className="sm:hidden">None</span><span className="hidden sm:inline">Out of stock</span></>}</span>
          </div>
          <div className="mt-2 grid grid-cols-6 gap-1 sm:grid-cols-12" aria-hidden="true">
            {Array.from({ length: SLOTS }, (_, i) => (
              <svg key={i} viewBox="0 0 20 20" className={`h-auto w-full transition-opacity duration-500 ${i < counts[item] ? '' : 'opacity-0'}`}>{SHAPES[item]}</svg>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function StockRooms() {
  const [ref, playing] = useLoop();
  const reduced = useReducedMotion();
  const [auto, setAuto] = useState(0);
  // null while the example plays, then the visitor's item and the steps done for each item
  const [own, setOwn] = useState(null);

  useEffect(() => {
    if (!playing || own) return undefined;
    const timer = setTimeout(() => setAuto((auto + 1) % STEPS.length), 3400);
    return () => clearTimeout(timer);
  }, [playing, own, auto]);

  const { item, steps } = own ?? { item: PAINT, steps: ITEMS.map((_, i) => (i === PAINT && !reduced ? auto : 0)) };
  const step = steps[item];
  const moved = (i) => (steps[i] === 2 ? ITEMS[i].move : 0);

  return (
    <section id="stock" className="section-padding scroll-mt-16 bg-white">
      <div className="site-container" ref={ref}>
        <SectionHead
          label="Stock"
          title="Know What Is in Stock and on the Floor"
          tagline="Every store has its own count. Material moves between them only after someone approves it."
        />

        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-2 gap-3 text-left sm:gap-8">
            <Rack title="Main store" counts={ITEMS.map(({ store }, i) => store - moved(i))} chosen={item} />
            <Rack title="Factory floor" counts={ITEMS.map(({ floor }, i) => floor + moved(i))} chosen={item} />
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {ITEMS.map(({ name }, i) => (
              <button
                key={name}
                type="button"
                aria-pressed={item === i}
                onClick={() => setOwn({ item: i, steps })}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${item === i ? 'bg-yellow-300 text-slate-900' : 'bg-slate-100 text-slate-700 hover:bg-yellow-100'}`}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="mt-5 flex flex-col items-center justify-center gap-4 md:flex-row md:gap-8">
            <span className="flex min-h-12 max-w-xl items-center text-center font-semibold text-slate-900 md:text-left" aria-live={own ? 'polite' : 'off'}>{STEPS[step].says(ITEMS[item])}</span>
            <button type="button" onClick={() => setOwn({ item, steps: steps.map((s, i) => (i === item ? (s + 1) % STEPS.length : s)) })} className="btn-brand-primary shrink-0">
              <span>{STEPS[step].button}</span>
              <ArrowRight size={17} className="shrink-0" />
            </button>
          </div>
          <span className="mt-3 block text-center text-sm text-slate-600">Example stock</span>
        </div>

        <ul className="mx-auto mt-8 grid w-fit grid-cols-1 gap-x-10 gap-y-3 text-left md:flex md:justify-center">
          {['Out-of-stock alerts', 'A code on every product', 'Stock reports in PDF and Excel'].map((fact) => (
            <li key={fact} className="flex items-center gap-2 font-medium text-slate-800">
              <Check size={20} strokeWidth={3} className="shrink-0 text-blue-600" aria-hidden="true" />
              {fact}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
