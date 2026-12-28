'use client';

import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { SectionHead, useLoop } from '../billsoft/billing/shared';

const TOTAL = 40;
// Example: two of the forty boxes were rejected
const REJECTED = [12, 29];

const WAYS = [
  { name: 'Barcode', step: 1, every: 170, title: 'One box at a time', text: 'Every product gets its own barcode and QR code. Scan it when it moves, and the stock count follows.' },
  { name: 'RFID', step: TOTAL, every: 900, title: 'The whole stack at once', text: 'RFID tags do not have to face the reader. One reader can pick up to 200 tags a second.' },
];

export default function ScanCount() {
  const [ref, playing] = useLoop();
  const reduced = useReducedMotion();
  const [scan, setScan] = useState({ way: 0, count: 0 });
  const [chosen, setChosen] = useState(false);
  const way = WAYS[scan.way];
  const count = reduced ? TOTAL : scan.count;

  useEffect(() => {
    if (!playing) return undefined;
    if (scan.count < TOTAL) {
      const timer = setTimeout(() => setScan({ way: scan.way, count: scan.count + way.step }), way.every);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => setScan({ way: chosen ? scan.way : 1 - scan.way, count: 0 }), 3500);
    return () => clearTimeout(timer);
  }, [playing, scan, way, chosen]);

  const rejected = REJECTED.filter((box) => box < count).length;

  return (
    <section id="counting" className="section-padding scroll-mt-16 bg-white">
      <div className="site-container" ref={ref}>
        <SectionHead
          label="Barcode and RFID"
          title="Count Finished Chairs in Seconds"
          tagline="Scan boxes one by one, or read the whole stack together. Good and rejected pieces are counted apart."
        />

        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="relative overflow-hidden rounded-3xl bg-violet-100 px-4 pb-0 pt-6 sm:px-8">
            <div className="grid grid-cols-8 gap-1.5 sm:gap-2" aria-hidden="true">
              {Array.from({ length: TOTAL }, (_, i) => {
                const read = i < count;
                const bad = REJECTED.includes(i);
                return (
                  <svg key={i} viewBox="0 0 40 36" className="h-auto w-full">
                    <rect width="40" height="36" rx="3" fill={!read ? '#e7c9a0' : bad ? '#fb7185' : '#34d399'} style={{ transition: 'fill 200ms' }} />
                    <rect x="15" width="10" height="11" fill="#ffffff" opacity="0.55" />
                    {scan.way === 0 ? (
                      <path d="M9 19 v11 M13 19 v11 M18 19 v11 M21 19 v11 M26 19 v11 M31 19 v11" stroke="#475569" strokeWidth="2" />
                    ) : (
                      <path d="M12 21 h16 v8 h-16 z M16 25 h8" fill="none" stroke="#475569" strokeWidth="2" />
                    )}
                  </svg>
                );
              })}
            </div>
            <div className="-mx-8 mt-2 h-5 bg-amber-600" aria-hidden="true" />
            <div className="-mx-8 flex justify-around bg-violet-100" aria-hidden="true">
              {[0, 1, 2].map((i) => <span key={i} className="h-5 w-12 bg-amber-700" />)}
            </div>
            {scan.way === 1 && playing && count === 0 && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
                <span className="h-40 w-40 rounded-full border-8 border-violet-500 opacity-60 motion-safe:animate-ping" />
              </div>
            )}
          </div>

          <div className="text-left">
            <div className="flex gap-1 rounded-full bg-violet-100 p-1">
              {WAYS.map(({ name }, index) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={scan.way === index}
                  onClick={() => {
                    setChosen(true);
                    setScan({ way: index, count: 0 });
                  }}
                  className={`flex-1 rounded-full py-2 font-semibold transition-colors ${scan.way === index ? 'bg-violet-700 text-white' : 'text-violet-900 hover:bg-violet-200'}`}
                >
                  {name}
                </button>
              ))}
            </div>
            <div className="mt-6 flex items-end gap-8">
              <span>
                <span className="block text-5xl font-bold tabular-nums text-slate-900">{count}</span>
                <span className="text-slate-600">of {TOTAL} counted</span>
              </span>
              <span>
                <span className="block text-2xl font-bold tabular-nums text-emerald-700">{count - rejected}</span>
                <span className="text-slate-600">good</span>
              </span>
              <span>
                <span className="block text-2xl font-bold tabular-nums text-rose-700">{rejected}</span>
                <span className="text-slate-600">rejected</span>
              </span>
            </div>
            <h3 className="mb-2 mt-6">{way.title}</h3>
            <p>{way.text}</p>
            <span className="mt-4 block text-sm text-slate-600">Example count. RFID readers are offered with our hardware partner, RDL.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
