'use client';

import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Banknote, FileSpreadsheet, Lock, LockOpen, ReceiptText } from 'lucide-react';
import { SectionHead, useLoop } from '../billsoft/billing/shared';

// One example evening: the notes in the drawer as [value, how many], then the coins
const TILLS = {
  IN: { money: (n) => `₹${n.toLocaleString('en-IN')}`, notes: [[500, 12], [200, 8], [100, 8]], coins: 100, cards: 39700 },
  SA: { money: (n) => `SAR ${n.toLocaleString('en-US')}`, notes: [[100, 12], [50, 10], [10, 15]], coins: 50, cards: 8600 },
};
// How many of the smallest notes are missing or too many
const RESULTS = [
  { tab: 'Exact', off: 0 },
  { tab: 'Short', off: -1 },
  { tab: 'Over', off: 1 },
];
const STEPS = [
  [ReceiptText, 'Settle the open bills', 'See which bills are still open and finish them first.'],
  [Banknote, 'Count the drawer', 'Type what you counted. The system already knows how much cash there should be.'],
  [Lock, 'Lock the day', 'The day report is ready, separately for each branch.'],
  [FileSpreadsheet, 'Send it to accounts', 'Export the figures for Zoho Books, QuickBooks or Excel.'],
];
const NOTE_COLOURS = ['#a8a29e', '#fdba74', '#c4b5fd'];
const COUNTED = 4; // three kinds of notes and the coins
const LOCKED = 5;

function Slot({ index, label, number, counted }) {
  const coins = index === 3;
  return (
    <g transform={`translate(${34 + index * 84} 152)`}>
      <rect width="80" height="186" rx="8" fill="#f1f5f9" />
      <g className={`transition-opacity duration-500 ${counted ? 'opacity-100' : 'opacity-40'}`}>
        {coins
          ? [[26, 38], [54, 46], [34, 68], [56, 82], [28, 98], [48, 114]].map(([x, y]) => (
              <g key={y}>
                <circle cx={x} cy={y} r="16" fill="#b45309" />
                <circle cx={x} cy={y - 2} r="16" fill="#fbbf24" />
                <circle cx={x} cy={y - 2} r="10" fill="none" stroke="#d97706" strokeWidth="2" />
              </g>
            ))
          : [8, 4, 0].map((lift) => (
              <rect key={lift} x="10" y={12 + lift} width="60" height="118" rx="3" fill={NOTE_COLOURS[index]} stroke="#475569" strokeOpacity="0.4" />
            ))}
        {!coins && <circle cx="40" cy="71" r="25" fill="#ffffff" opacity="0.45" />}
        {!coins && <text x="40" y="78" textAnchor="middle" fontSize="19" fontWeight="700" fill="#0f172a">{label}</text>}
        <text x="40" y="168" textAnchor="middle" fontSize="17" fontWeight="700" fill="#0f172a">{number}</text>
      </g>
      <g className={`transition-opacity duration-500 ${counted ? 'opacity-100' : 'opacity-0'}`}>
        <circle cx="66" cy="14" r="12" fill="#047857" stroke="#ffffff" strokeWidth="2" />
        <path d="M61 14 l3.5 4.5 l7 -8" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
}

export default function ClosingDay({ country = 'IN' }) {
  const [stageRef, playing] = useLoop();
  const reduced = useReducedMotion();
  const [now, setNow] = useState({ step: 0, result: 0 });
  const [pinned, setPinned] = useState(false);

  const { money, notes, coins, cards } = TILLS[country] || TILLS.IN;
  const { result } = now;
  const step = reduced && !pinned ? COUNTED : now.step;
  const locked = step === LOCKED;

  const found = notes.map(([value, count], i) => [value, count + (i === 2 ? RESULTS[result].off : 0)]);
  const amounts = [...found.map(([value, count]) => value * count), coins];
  const expected = notes.reduce((sum, [value, count]) => sum + value * count, coins);
  const counted = amounts.slice(0, step).reduce((sum, amount) => sum + amount, 0);
  const gap = counted - expected;
  const verdict = gap === 0 ? 'Exact' : `${money(Math.abs(gap))} ${gap < 0 ? 'short' : 'over'}`;

  // Until the visitor takes over: count the drawer, lock the day, then show the next result
  useEffect(() => {
    if (!playing || pinned) return undefined;
    const wait = now.step === LOCKED ? 4200 : now.step === COUNTED ? 2400 : 1000;
    const timer = setTimeout(
      () => setNow(now.step === LOCKED ? { step: 0, result: (now.result + 1) % RESULTS.length } : { ...now, step: now.step + 1 }),
      wait,
    );
    return () => clearTimeout(timer);
  }, [playing, pinned, now]);

  const take = (next) => {
    setPinned(true);
    setNow(next);
  };

  const cells = [
    ['Should be', money(expected), '#334155'],
    ['Counted', money(counted), '#0f172a'],
    ['Result', step < COUNTED ? '…' : verdict, step < COUNTED ? '#475569' : gap === 0 ? '#047857' : '#b45309'],
  ];
  const report = [['Card and online', money(cards)], ['Cash counted', money(counted)], ['Cash result', verdict]];

  return (
    <section id="closing-day" className="section-padding bg-sky-50">
      <div className="site-container">
        <SectionHead label="Closing Time" title="Know If the Cash Is Right" tagline="Count the cash, see if it matches, and lock the day." />

        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div ref={stageRef} className="mx-auto w-full max-w-lg lg:order-2">
            <svg viewBox="0 0 400 420" className="block h-auto w-full" aria-hidden="true">
              <defs>
                <clipPath id="till-mouth"><rect x="0" y="130" width="400" height="290" /></clipPath>
                <clipPath id="till-paper"><rect x="0" y="186" width="400" height="234" /></clipPath>
              </defs>

              {/* The day report comes out once the drawer is shut */}
              <g clipPath="url(#till-paper)">
                <g className="transition-transform duration-700 ease-out" style={{ transform: `translateY(${locked ? 0 : -240}px)`, transitionDelay: locked ? '600ms' : '0ms' }}>
                  <path d="M56 180 h288 v220 l-12 8 l-12 -8 l-12 8 l-12 -8 l-12 8 l-12 -8 l-12 8 l-12 -8 l-12 8 l-12 -8 l-12 8 l-12 -8 l-12 8 l-12 -8 l-12 8 l-12 -8 l-12 8 l-12 -8 l-12 8 l-12 -8 l-12 8 l-12 -8 l-12 8 l-12 -8 z" fill="#ffffff" />
                  <text x="200" y="226" textAnchor="middle" fontSize="21" fontWeight="700" fill="#0f172a">Day report</text>
                  {report.map(([name, value], i) => (
                    <g key={name} fontSize="17" fill="#0f172a">
                      <text x="76" y={262 + i * 30}>{name}</text>
                      <text x="324" y={262 + i * 30} textAnchor="end" fontWeight="700">{value}</text>
                    </g>
                  ))}
                  <rect x="118" y="342" width="164" height="38" rx="19" fill="#047857" />
                  <text x="200" y="367" textAnchor="middle" fontSize="18" fontWeight="700" fill="#ffffff">Day locked</text>
                </g>
              </g>

              <g clipPath="url(#till-mouth)">
                <g className="transition-transform duration-700 ease-in-out" style={{ transform: `translateY(${locked ? -216 : 0}px)` }}>
                  <rect x="22" y="100" width="356" height="260" fill="#94a3b8" />
                  {found.map(([value, count], i) => <Slot key={i} index={i} label={money(value).replace('SAR ', '')} number={`× ${count}`} counted={step > i} />)}
                  <Slot index={3} number={money(coins)} counted={step > 3} />
                  <rect x="14" y="350" width="372" height="52" rx="10" fill="#cbd5e1" />
                  <rect x="14" y="394" width="372" height="8" rx="4" fill="#94a3b8" />
                  <rect x="150" y="366" width="100" height="14" rx="7" fill="#64748b" />
                  <circle cx="348" cy="374" r="11" fill="#64748b" />
                  <path d="M348 367 v14" stroke="#f1f5f9" strokeWidth="4" strokeLinecap="round" className="transition-transform duration-500" style={{ transformOrigin: '348px 374px', transform: `rotate(${locked ? 90 : 0}deg)` }} />
                </g>
              </g>

              <rect x="6" y="6" width="388" height="134" rx="18" fill="#0f766e" />
              <rect x="6" y="6" width="388" height="126" rx="18" fill="#14b8a6" />
              <rect x="20" y="20" width="360" height="98" rx="10" fill="#f0fdfa" />
              {cells.map(([name, value, color], i) => (
                <g key={name} textAnchor="middle">
                  <text x={80 + i * 120} y="56" fontSize="17" fontWeight="500" fill="#475569">{name}</text>
                  <text x={80 + i * 120} y="90" fontSize={value.length > 9 ? 17 : 21} fontWeight="700" fill={color}>{value}</text>
                </g>
              ))}
            </svg>

            <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <div className="grid w-full max-w-xs grid-cols-3 gap-1 rounded-full bg-sky-200 p-1" role="group" aria-label="Result of the count">
                {RESULTS.map(({ tab }, i) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => take({ step: COUNTED, result: i })}
                    aria-pressed={i === result}
                    className={`rounded-full px-2 py-2.5 text-sm font-bold transition-colors duration-300 ${i === result ? 'bg-brand-600 text-white' : 'text-slate-900 hover:bg-sky-100'}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => take({ result, step: locked ? COUNTED : LOCKED })}
                className="inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-3 text-sm font-bold text-white transition-colors duration-300 hover:bg-brand-700 sm:w-44"
              >
                {locked ? <LockOpen size={18} aria-hidden="true" /> : <Lock size={18} aria-hidden="true" />}
                {locked ? 'Show the drawer' : 'Lock the day'}
              </button>
            </div>
            <span className="mt-4 block text-center text-sm text-slate-600">An example evening. Choose a result to see it.</span>
            <span className="sr-only" aria-live={pinned ? 'polite' : 'off'}>
              {step >= COUNTED ? `Counted ${money(counted)}, ${verdict}.${locked ? ' The day is locked.' : ''}` : ''}
            </span>
          </div>

          <ol className="space-y-6 text-left">
            {STEPS.map(([Icon, title, text]) => (
              <li key={title} className="flex gap-4">
                <Icon size={26} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                <div className="min-w-0">
                  <h3 className="mb-1">{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
