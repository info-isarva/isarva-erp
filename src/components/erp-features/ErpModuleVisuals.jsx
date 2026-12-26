'use client';

import React, { useState } from 'react';
import { Check, CheckCheck, FileText, Fingerprint, Flame, Hammer, PackageCheck, RotateCcw, Scissors, ShieldCheck, Truck } from 'lucide-react';
import { money } from '../pos/PosScreenParts';

const BUTTON = 'flex items-center justify-center gap-2 rounded-full bg-brand-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-700';

/* Accounting: money in against money out, on a balance scale */

const BRANCHES = [
  { name: 'Bengaluru', income: 820000, spent: 610000 },
  { name: 'Mangaluru', income: 560000, spent: 430000 },
  { name: 'Mysuru', income: 460000, spent: 440000 },
];
const MOVE = 'transition-transform duration-700 ease-out motion-reduce:transition-none';

function BalanceScale() {
  const [active, setActive] = useState(0);
  const { income, spent } = BRANCHES[active];
  const angle = -Math.min(14, 2 + ((income - spent) / income) * 45);
  const rad = (angle * Math.PI) / 180;
  const dx = 100 - 100 * Math.cos(rad);
  const dy = -100 * Math.sin(rad);
  const pans = [
    { label: 'Money in', value: income, x: 60 + dx, y: 52 + dy, fill: '#059669' },
    { label: 'Money out', value: spent, x: 260 - dx, y: 52 - dy, fill: '#ea580c' },
  ];

  return (
    <div role="group" aria-label="Money in and money out for each branch" className="w-full max-w-lg text-center">
      <svg viewBox="0 0 320 226" className="block w-full" aria-hidden="true">
        <path d="M160 46V206" stroke="#003324" strokeWidth="8" strokeLinecap="round" />
        <path d="M108 218c0-10 24-14 52-14s52 4 52 14z" fill="#003324" />
        <g className={MOVE} style={{ transform: `translate(160px, 52px) rotate(${angle}deg)` }}>
          <path d="M-100 0H100" stroke="#003324" strokeWidth="7" strokeLinecap="round" />
        </g>
        <circle cx="160" cy="52" r="11" fill="#fbbf24" stroke="#003324" strokeWidth="4" />
        {pans.map(({ label, value, x, y, fill }) => {
          const height = 24 + (value / 820000) * 26;
          return (
            <g key={label} className={MOVE} style={{ transform: `translate(${x}px, ${y}px)` }}>
              <path d="M0 0L-48 88M0 0L48 88" stroke="#94a3b8" strokeWidth="2" />
              <rect x="-44" y={88 - height} width="88" height={height} rx="5" fill={fill} />
              <text y={88 - height / 2 + 5} textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff">{money(value)}</text>
              <path d="M-54 88H54C48 106 24 110 0 110S-48 106-54 88Z" fill="#fbbf24" />
              <text y="128" textAnchor="middle" fontSize="16" fontWeight="700" fill="#0f172a">{label}</text>
            </g>
          );
        })}
      </svg>
      <div className="mt-3" aria-live="polite">
        <span className="block text-sm font-semibold text-slate-600">Profit this month</span>
        <span className="block text-3xl font-extrabold text-slate-900 sm:text-4xl">{money(income - spent)}</span>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-x-2 gap-y-2 sm:gap-x-5">
        {BRANCHES.map(({ name }, i) => (
          <button key={name} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className={`border-b-4 px-1 py-2 text-xs font-bold sm:text-sm transition-colors ${i === active ? 'border-emerald-600 text-slate-900' : 'border-transparent text-slate-600 hover:text-slate-900'}`}>
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

/* Inventory: a rack with one shelf per location, refilled when it runs low */

const SLOTS = 6;
const MINIMUM = 2;

function StockRack() {
  const [counter, setCounter] = useState(4);
  const low = counter <= MINIMUM;
  const shelves = [['Central godown', 6], ['Regional warehouse', 5], ['Retail counter', counter]];

  return (
    <div role="group" aria-label="Boxes in stock at each location" className="w-full max-w-lg">
      <div className="border-x-8 border-sky-900 px-0 pt-2">
        {shelves.map(([name, count], s) => (
          <div key={name}>
            <div className="flex h-16 items-end gap-1 px-2 sm:h-20 sm:gap-2 sm:px-3">
              {Array.from({ length: SLOTS }, (_, i) => (
                <span
                  key={i}
                  className={`relative h-10 flex-1 rounded-sm transition-all duration-500 motion-reduce:transition-none sm:h-14 ${i < count ? 'bg-amber-600' : '-translate-y-3 opacity-0'}`}
                  aria-hidden="true"
                >
                  <span className="absolute inset-y-0 left-1/2 w-1.5 -translate-x-1/2 bg-amber-300 sm:w-2" />
                </span>
              ))}
            </div>
            <div className={`flex justify-between gap-2 px-3 py-1.5 text-xs font-bold text-white transition-colors sm:text-sm ${s === 2 && low ? 'bg-rose-700' : 'bg-orange-700'}`}>
              <span>{name}</span>
              <span>{count} boxes</span>
            </div>
          </div>
        ))}
        <div className="h-5" />
      </div>
      <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <span className="text-center text-sm font-semibold text-slate-800 sm:text-left" aria-live="polite">
          {low ? 'Low stock: purchase order created' : `Reorders by itself at ${MINIMUM} boxes`}
        </span>
        <button type="button" onClick={() => setCounter(low ? SLOTS : counter - 1)} className={`${BUTTON} shrink-0`}>
          {low ? <Truck size={16} aria-hidden="true" /> : <PackageCheck size={16} aria-hidden="true" />}
          {low ? 'Receive Stock' : 'Sell One Box'}
        </button>
      </div>
    </div>
  );
}

/* Manufacturing: a table is built as it moves along the line */

const STATIONS = [['Cutting', Scissors], ['Welding', Flame], ['Assembly', Hammer], ['Quality', ShieldCheck]];
const STAGE_NOTES = ['Wooden top cut to size', 'Steel legs welded', 'Top and legs joined', 'Checked and ready to deliver'];

function FactoryLine() {
  const [stage, setStage] = useState(1);
  const last = stage === STATIONS.length - 1;

  return (
    <div role="group" aria-label="A table moving through each production stage" className="w-full">
      <div className="grid grid-cols-4">
        {STATIONS.map(([name, Icon], i) => (
          <div key={name} className="flex flex-col items-center">
            <span className="mb-2 text-xs font-bold text-slate-900 sm:text-sm">{name}</span>
            <span className={`flex h-12 w-12 items-center justify-center rounded-lg transition-colors sm:h-16 sm:w-16 ${i < stage ? 'bg-emerald-700 text-white' : i === stage ? 'bg-amber-400 text-slate-900' : 'bg-slate-200 text-slate-600'}`}>
              {i < stage ? <Check size={24} strokeWidth={3} aria-hidden="true" /> : <Icon size={24} aria-hidden="true" />}
            </span>
            <span className={`h-6 w-2 ${i === stage ? 'bg-amber-400' : 'bg-slate-200'}`} aria-hidden="true" />
            <span className={`h-2 w-10 rounded-full sm:w-14 ${i === stage ? 'bg-amber-400' : 'bg-slate-200'}`} aria-hidden="true" />
          </div>
        ))}
      </div>
      <div className="relative h-24 sm:h-28" aria-hidden="true">
        <div className="absolute bottom-0 flex w-1/4 justify-center transition-all duration-700 ease-out motion-reduce:transition-none" style={{ left: `${stage * 25}%` }}>
          <svg viewBox="0 0 100 80" className="w-14 sm:w-24" fill="none">
            {stage >= 1 && <path d="M18 34V80M82 34V80M18 62H82" stroke="#475569" strokeWidth="7" />}
            <rect x="4" y={stage < 2 ? 66 : 22} width="92" height="13" rx="3" fill="#d97706" />
            {last && <g><circle cx="50" cy="48" r="16" fill="#047857" /><path d="M42 48l6 6 11-12" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></g>}
          </svg>
        </div>
      </div>
      <div className="flex justify-between rounded-full bg-slate-800 px-2 py-1.5" aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-400 transition-transform duration-700 motion-reduce:transition-none sm:h-7 sm:w-7" style={{ transform: `rotate(${stage * 180}deg)` }}>
            <span className="h-full w-0.5 bg-slate-800" />
          </span>
        ))}
      </div>
      <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <span className="text-center text-sm font-semibold text-slate-800 sm:text-left" aria-live="polite">{STAGE_NOTES[stage]}</span>
        <button type="button" onClick={() => setStage(last ? 0 : stage + 1)} className={`${BUTTON} shrink-0`}>
          {last && <RotateCcw size={16} aria-hidden="true" />}
          {last ? 'Build Another' : `Send to ${STATIONS[stage + 1][0]}`}
        </button>
      </div>
    </div>
  );
}

/* Sales: quotation to order inside one chat */

function Bubble({ mine, children }) {
  return (
    <div className={`w-fit max-w-xs rounded-2xl px-4 py-2.5 text-left text-sm font-medium text-slate-900 sm:text-base ${mine ? 'ml-auto rounded-br-none bg-emerald-200' : 'rounded-bl-none bg-slate-200'}`}>
      {children}
    </div>
  );
}

function FileLine({ name, note }) {
  return (
    <span className="flex items-center gap-2.5">
      <FileText size={26} className="shrink-0 text-emerald-800" aria-hidden="true" />
      <span>
        <span className="block font-bold">{name}</span>
        <span className="flex items-center gap-1 text-xs text-slate-700">{note} <CheckCheck size={14} className="text-sky-700" aria-hidden="true" /></span>
      </span>
    </span>
  );
}

function SalesChat() {
  const [approved, setApproved] = useState(true);

  return (
    <div role="group" aria-label="A quotation becoming an order in a WhatsApp chat" className="w-full max-w-lg">
      <div className="space-y-3" aria-live="polite">
        <Bubble>Hi, we need 40 office chairs. Can you send a price?</Bubble>
        <Bubble mine><FileLine name="Quotation 218.pdf" note={money(212400)} /></Bubble>
        {approved ? (
          <>
            <Bubble>Looks good. Please go ahead.</Bubble>
            <Bubble mine><FileLine name="Sales Order 104" note="Created from the quote" /></Bubble>
            <Bubble mine><FileLine name="GST Invoice 562.pdf" note="Ready" /></Bubble>
          </>
        ) : (
          <div className="flex h-48 items-start">
            <button type="button" onClick={() => setApproved(true)} className="rounded-2xl rounded-bl-none border-2 border-dashed border-emerald-700 px-4 py-3 text-left text-sm font-bold text-emerald-800 transition-colors hover:bg-emerald-50">
              Tap to approve the quote
            </button>
          </div>
        )}
      </div>
      {approved && (
        <button type="button" onClick={() => setApproved(false)} className="mt-4 flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-slate-900">
          <RotateCcw size={16} aria-hidden="true" />
          Start Again
        </button>
      )}
    </div>
  );
}

/* HR: staff ID badge that clocks in with a fingerprint */

const DAYS = ['M', 'T', 'W', 'T', 'F'];

function StaffBadge() {
  const [inside, setInside] = useState(false);

  return (
    <div role="group" aria-label="Staff badge with fingerprint attendance and salary" className="w-64 max-w-full">
      <div className="relative h-20" aria-hidden="true">
        <span className="absolute bottom-0 left-1/2 h-24 w-5 origin-bottom -translate-x-1/2 -rotate-12 bg-emerald-700" />
        <span className="absolute bottom-0 left-1/2 h-24 w-5 origin-bottom -translate-x-1/2 rotate-12 bg-emerald-600" />
        <span className="absolute -bottom-3 left-1/2 z-10 h-7 w-8 -translate-x-1/2 rounded-md bg-slate-400" />
      </div>
      <div className="card-shadow-purple overflow-hidden rounded-2xl bg-white text-center">
        <div className="bg-violet-700 pb-12 pt-6">
          <span className="mx-auto block h-2 w-14 rounded-full bg-violet-950" aria-hidden="true" />
        </div>
        <span className="mx-auto -mt-9 flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-amber-300 text-3xl font-extrabold text-slate-900" aria-hidden="true">A</span>
        <span className="mt-2 block text-xl font-extrabold text-slate-900">Asha</span>
        <span className="block text-sm text-slate-600">Assembly team</span>
        <div className="mt-4 flex justify-center gap-2">
          {DAYS.map((day, i) => {
            const present = i < 4 || inside;
            return (
              <span key={i} className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${present ? 'bg-emerald-700 text-white' : 'border-2 border-dashed border-slate-400 text-slate-700'}`}>
                {present ? <Check size={14} strokeWidth={4} aria-hidden="true" /> : day}
              </span>
            );
          })}
        </div>
        <button type="button" aria-pressed={inside} onClick={() => setInside(!inside)} className={`mx-auto mt-5 flex flex-col items-center gap-1 text-sm font-bold ${inside ? 'text-emerald-700' : 'text-violet-700 hover:text-violet-900'}`}>
          <Fingerprint size={52} strokeWidth={1.5} aria-hidden="true" />
          {inside ? 'In at 9:02 AM' : 'Tap to Clock In'}
        </button>
        <div className="mt-5 flex items-center justify-between border-t-2 border-dashed border-slate-300 px-5 py-4 text-left">
          <span className="text-xs text-slate-600">Net salary<span className="block">after PF</span></span>
          <span className="text-xl font-extrabold text-slate-900">{money(34900)}</span>
        </div>
      </div>
    </div>
  );
}

export const ERP_VISUALS = {
  accounting: BalanceScale,
  inventory: StockRack,
  manufacturing: FactoryLine,
  sales: SalesChat,
  hr: StaffBadge,
};
