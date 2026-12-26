'use client';

import React, { useState } from 'react';
import { Bike, Check, ChefHat, Home, QrCode, RotateCcw } from 'lucide-react';
import { money } from './PosScreenParts';

const BUTTON = 'flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-700';
const CAPTION = 'text-center text-sm font-semibold text-slate-800 sm:text-left';
const FOOTER = 'mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-between';

/* 01: the dining room from above; tables slide together to merge */

const STATUS = [
  { name: 'Free', fill: '#047857', text: 'text-white' },
  { name: 'Dining', fill: '#fbbf24', text: 'text-slate-900' },
  { name: 'Billing', fill: '#be123c', text: 'text-white' },
];
const TABLES = [
  { id: 'T1', left: '27%', top: 'top-6', joined: '-translate-x-full' },
  { id: 'T2', left: '73%', top: 'top-6', joined: 'translate-x-0' },
  { id: 'T3', left: '27%', top: 'bottom-6' },
  { id: 'T4', left: '73%', top: 'bottom-6' },
];

export function DiningRoom({ isSaudi }) {
  const [status, setStatus] = useState([1, 1, 0, 2]);
  const [merged, setMerged] = useState(false);

  const tap = (index) => setStatus((now) => {
    const next = (now[index] + 1) % 3;
    return now.map((s, i) => (i === index || (merged && index < 2 && i < 2) ? next : s));
  });
  const toggleMerge = () => {
    setMerged(!merged);
    setStatus((now) => [1, 1, now[2], now[3]]);
  };

  return (
    <div role="group" aria-label="Dining room with free, dining and billing tables" className="w-full">
      <div className="relative h-80 w-full overflow-hidden rounded-lg border-8 border-amber-900 bg-amber-100 sm:h-96" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent 0 30px, rgba(146, 64, 14, 0.18) 30px 32px)' }}>
        {TABLES.map((table, i) => {
          const { name, fill, text } = STATUS[status[i]];
          return (
            <button
              key={table.id}
              type="button"
              onClick={() => tap(i)}
              aria-label={`Table ${table.id}, ${name}`}
              style={{ left: merged && table.joined ? '50%' : table.left }}
              className={`absolute w-28 transition-all duration-700 ease-out motion-reduce:transition-none sm:w-40 ${table.top} ${merged && table.joined ? table.joined : '-translate-x-1/2'}`}
            >
              <svg viewBox="0 0 120 104" className="block w-full" aria-hidden="true">
                {[18, 72].map((x) => <g key={x} fill="#78350f"><rect x={x} y="0" width="30" height="22" rx="8" /><rect x={x} y="82" width="30" height="22" rx="8" /></g>)}
                <rect x="1" y="15" width="118" height="74" rx="6" fill={fill} />
                {[33, 87].map((x) => <g key={x} fill="#fff"><circle cx={x} cy="27" r="8" /><circle cx={x} cy="77" r="8" /></g>)}
              </svg>
              <span className={`absolute inset-0 flex items-center justify-center gap-1.5 text-xs font-extrabold sm:text-base ${text}`}>{table.id} {name}</span>
            </button>
          );
        })}
      </div>
      <div className={FOOTER}>
        <span className={CAPTION} aria-live="polite">
          {merged ? `T1 and T2 on one bill: ${money(isSaudi ? 250 : 1800, isSaudi)}` : 'Tap a table to change its status'}
        </span>
        <button type="button" onClick={toggleMerge} className={BUTTON}>{merged ? 'Separate Tables' : 'Merge T1 and T2'}</button>
      </div>
    </div>
  );
}

/* 02: a bill coming out of the till printer */

const BILL = {
  IN: { items: [['Paneer Tikka', 320], ['Chicken Biryani', 380], ['Lime Soda x2', 200]], tax: [['CGST 2.5%', 22.5], ['SGST 2.5%', 22.5]], total: 945, pay: ['Cash', 'UPI', 'Card'] },
  SA: { items: [['Chicken Kabsa', 58], ['Mixed Grill', 48], ['Mint Lemonade', 14]], tax: [['VAT 15%', 18]], total: 138, pay: ['mada', 'Apple Pay', 'STC Pay'] },
};
const EDGE = `polygon(0 0, 100% 0, 100% 97%, ${Array.from({ length: 19 }, (_, i) => `${95 - i * 5}% ${i % 2 ? 97 : 100}%`).join(', ')}, 0 97%)`;

export function TillReceipt({ isSaudi }) {
  const [guests, setGuests] = useState(2);
  const [paid, setPaid] = useState(1);
  const bill = BILL[isSaudi ? 'SA' : 'IN'];
  const line = 'flex justify-between gap-2 py-1';

  return (
    <div role="group" aria-label="Bill split between guests" className="mx-auto flex w-full max-w-md flex-col items-center">
      <div className="w-full max-w-xs rounded-t-3xl rounded-b-lg bg-slate-800 px-4 pb-3 pt-5" aria-hidden="true">
        <span className="mb-4 ml-auto block h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="block h-2 rounded-full bg-black" />
      </div>
      <div className="-mt-4 w-64 max-w-full bg-emerald-50 px-5 pb-9 pt-6 text-sm text-slate-900" style={{ clipPath: EDGE }}>
        <span className="block text-center text-base font-extrabold">{isSaudi ? 'VAT Invoice' : 'Tax Invoice'}</span>
        <span className="mb-2 block text-center text-xs text-slate-600">Table T4</span>
        <div className="border-y-2 border-dashed border-slate-400 py-1.5">
          {bill.items.map(([name, value]) => <div key={name} className={line}><span>{name}</span><span>{money(value, isSaudi)}</span></div>)}
        </div>
        <div className="py-1.5 text-xs">
          {bill.tax.map(([name, value]) => <div key={name} className={line}><span>{name}</span><span>{money(value, isSaudi, 2)}</span></div>)}
        </div>
        <div className="flex justify-between gap-2 border-t-2 border-dashed border-slate-400 pt-2 text-base font-extrabold"><span>Total</span><span>{money(bill.total, isSaudi, 2)}</span></div>
        <div className="mt-3 bg-emerald-700 px-3 py-2 text-center text-white" aria-live="polite">
          <span className="block text-xs">{guests === 1 ? 'One guest pays' : `${guests} guests, each pays`}</span>
          <span className="block text-xl font-extrabold">{money(bill.total / guests, isSaudi, 2)}</span>
        </div>
        <span className="mt-2 block text-center text-xs font-bold">Paid by {bill.pay[paid]}</span>
        {isSaudi && <QrCode size={64} className="mx-auto mt-2" aria-hidden="true" />}
      </div>
      <div className="mt-4 flex items-center gap-2 text-sm font-bold text-slate-900">
        <span className="mr-1">Split by</span>
        {[1, 2, 3, 4].map((n) => (
          <button key={n} type="button" aria-pressed={n === guests} aria-label={`Split by ${n}`} onClick={() => setGuests(n)} className={`h-10 w-10 rounded-full transition-colors ${n === guests ? 'bg-emerald-700 text-white' : 'bg-slate-200 text-slate-800 hover:bg-slate-300'}`}>{n}</button>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-4">
        {bill.pay.map((name, i) => (
          <button key={name} type="button" aria-pressed={i === paid} onClick={() => setPaid(i)} className={`border-b-4 px-1 py-2 text-sm font-bold transition-colors ${i === paid ? 'border-emerald-600 text-slate-900' : 'border-transparent text-slate-600 hover:text-slate-900'}`}>{name}</button>
        ))}
      </div>
    </div>
  );
}

/* 03: glass jars that empty as dishes are cooked */

const JARS = [
  { name: 'Rice', start: 12, max: 14, use: 1.5, unit: 'kg', color: 'bg-amber-200' },
  { name: 'Chicken', start: 6, max: 8, use: 2, unit: 'kg', color: 'bg-rose-400' },
  { name: 'Onions', start: 5, max: 6, use: 1, unit: 'kg', color: 'bg-fuchsia-700' },
  { name: 'Oil', start: 3, max: 4, use: 0.5, unit: 'L', color: 'bg-yellow-400' },
];
const BATCHES = 3;

export function KitchenJars({ isSaudi }) {
  const [cooked, setCooked] = useState(0);
  const dish = isSaudi ? 'Chicken Kabsa' : 'Chicken Biryani';
  const out = cooked === BATCHES;

  return (
    <div role="group" aria-label="Ingredients going down as dishes are cooked" className="w-full">
      <div className="grid grid-cols-4 gap-2 border-b-8 border-amber-800 px-1 sm:gap-5 sm:px-3">
        {JARS.map(({ name, start, max, use, unit, color }) => {
          const left = start - use * cooked;
          return (
            <div key={name} className="flex flex-col items-center">
              <span className="mb-2 text-xs font-bold text-slate-900 sm:text-sm">{name}</span>
              <span className="h-4 w-4/5 rounded-t-md bg-slate-700" aria-hidden="true" />
              <span className="relative block h-40 w-full overflow-hidden rounded-b-2xl rounded-t-lg border-4 border-sky-200 bg-sky-50 sm:h-56">
                <span className={`absolute inset-x-0 bottom-0 transition-all duration-700 ease-out motion-reduce:transition-none ${color}`} style={{ height: `${(left / max) * 100}%` }} aria-hidden="true" />
                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-white px-1.5 py-0.5 text-xs font-extrabold text-slate-900 sm:text-sm">{left} {unit}</span>
              </span>
            </div>
          );
        })}
      </div>
      <div className={FOOTER}>
        <span className={CAPTION} aria-live="polite">
          {out ? `No chicken left: ${dish} is Sold Out` : cooked ? `${cooked * 10} plates of ${dish} cooked` : `One recipe: ${dish}`}
        </span>
        <button type="button" onClick={() => setCooked(out ? 0 : cooked + 1)} className={BUTTON}>
          {out ? <RotateCcw size={16} aria-hidden="true" /> : <ChefHat size={16} aria-hidden="true" />}
          {out ? 'Refill Stock' : 'Cook 10 Plates'}
        </button>
      </div>
    </div>
  );
}

/* 04: the day's sales as a night skyline, one building per hour */

const HOURS = [[12, 45], [1, 82], [2, 64], [4, 22], [7, 58], [8, 96], [9, 88], [10, 41]];

export function SalesSkyline({ isSaudi }) {
  const [active, setActive] = useState(5);
  const scale = isSaudi ? 10 : 100;
  const total = HOURS.reduce((sum, hour) => sum + hour[1], 0) * scale;

  return (
    <div role="group" aria-label="Sales for each hour of the day" className="w-full">
      <div className="relative h-80 w-full overflow-hidden bg-indigo-950 sm:h-96">
        <span className="absolute right-6 top-6 h-14 w-14 rounded-full bg-amber-200 sm:h-20 sm:w-20" aria-hidden="true" />
        <div className="absolute left-5 top-5 text-left text-white" aria-live="polite">
          <span className="block text-sm font-semibold text-indigo-100">Sales at {HOURS[active][0]} PM</span>
          <span className="block text-3xl font-extrabold sm:text-5xl">{money(HOURS[active][1] * scale, isSaudi)}</span>
        </div>
        <div className="absolute inset-x-0 bottom-0 flex h-56 items-end gap-0.5 sm:h-64 sm:gap-1">
          {HOURS.map(([hour, value], i) => (
            <button key={hour} type="button" aria-pressed={i === active} aria-label={`${hour} PM, ${money(value * scale, isSaudi)}`} onClick={() => setActive(i)} style={{ height: `${value}%` }} className={`group relative flex-1 transition-colors ${i === active ? 'bg-orange-600' : 'bg-indigo-700 hover:bg-indigo-600'}`}>
              <span className="absolute inset-x-1.5 bottom-2 top-2 grid grid-cols-2 content-start gap-1.5 overflow-hidden sm:inset-x-3 sm:gap-2" aria-hidden="true">
                {Array.from({ length: Math.max(2, Math.floor(value / 9) * 2) }, (_, w) => (
                  <span key={w} className={`h-2.5 ${(w * 7 + i * 3) % 5 < 3 || i === active ? 'bg-amber-200' : 'bg-indigo-900'}`} />
                ))}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="flex gap-0.5 bg-slate-900 py-2 text-center text-xs font-bold text-white sm:gap-1 sm:text-sm" aria-hidden="true">
        {HOURS.map(([hour]) => <span key={hour} className="flex-1">{hour}</span>)}
      </div>
      <div className="mt-4 flex items-end justify-between gap-3 text-left">
        <span className="text-sm font-semibold text-slate-800">Today&apos;s total<span className="block text-xs text-slate-600">Tap a building for its hour</span></span>
        <span className="text-2xl font-extrabold text-slate-900">{money(total, isSaudi)}</span>
      </div>
    </div>
  );
}

/* 05: an online order riding across the map */

const ORDERS = {
  IN: [['Swiggy', 'Chicken Biryani x2', 640], ['Zomato', 'Masala Dosa, Filter Coffee', 260], ['Web Store', 'Veg Thali', 280]],
  SA: [['HungerStation', 'Chicken Kabsa x2', 76], ['Jahez', 'Shawarma Plate', 32], ['Keeta', 'Falafel Wrap x3', 42]],
};
const TRIP = [
  { note: 'New order', action: 'Accept Order', at: 0 },
  { note: 'Cooking in the kitchen', action: 'Send Rider', at: 0 },
  { note: 'Rider on the way', action: 'Mark Delivered', at: 58 },
  { note: 'Delivered', action: 'Next Order', at: 100 },
];
const ROUTE = 'M60 224V146H214V64H344';

export function DeliveryMap({ isSaudi }) {
  const orders = ORDERS[isSaudi ? 'SA' : 'IN'];
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(2);
  const [app, dish, value] = orders[index];
  const { note, action, at } = TRIP[step];

  const next = () => {
    if (step < 3) return setStep(step + 1);
    setIndex((index + 1) % orders.length);
    return setStep(0);
  };

  return (
    <div role="group" aria-label="An online order travelling from the kitchen to the customer" className="w-full">
      <div className="overflow-hidden rounded-3xl bg-lime-100">
        <svg viewBox="0 0 400 280" className="block w-full" aria-hidden="true">
          <path d="M0 146H400M0 64H400M0 246H400M60 0V280M214 0V280M344 0V280" stroke="#fff" strokeWidth="24" />
          <path d="M-10 214C70 176 130 214 200 196S330 170 410 206" stroke="#7dd3fc" strokeWidth="16" fill="none" opacity="0.8" />
          <g fill="#bef264"><rect x="84" y="86" width="50" height="38" rx="4" /><rect x="240" y="88" width="82" height="36" rx="4" /></g>
          <g fill="#d6d3d1"><rect x="144" y="86" width="46" height="38" rx="4" /><rect x="84" y="8" width="106" height="34" rx="4" /><rect x="238" y="8" width="36" height="34" rx="4" /><rect x="282" y="8" width="40" height="34" rx="4" /></g>
          <path d={ROUTE} stroke="#64748b" strokeWidth="6" strokeDasharray="2 11" strokeLinecap="round" fill="none" />
          <path d={ROUTE} pathLength="100" stroke="#ea580c" strokeWidth="7" strokeDasharray={`${at} 200`} fill="none" className="transition-all duration-1000 ease-in-out motion-reduce:transition-none" />
          <circle cx="60" cy="236" r="25" fill="#003324" stroke="#fff" strokeWidth="4" />
          <ChefHat x="46" y="222" width="28" height="28" color="#fff" />
          <circle cx="344" cy="58" r="25" fill={step === 3 ? '#047857' : '#be123c'} stroke="#fff" strokeWidth="4" />
          <Home x="330" y="44" width="28" height="28" color="#fff" />
          <g className="transition-all duration-1000 ease-in-out motion-reduce:transition-none" style={{ offsetPath: `path("${ROUTE}")`, offsetDistance: `${at}%`, offsetRotate: '0deg', opacity: step === 2 ? 1 : 0 }}>
            <circle r="24" fill="#fbbf24" stroke="#fff" strokeWidth="4" />
            <Bike x="-15" y="-15" width="30" height="30" color="#0f172a" />
          </g>
        </svg>
      </div>
      <div className="card-shadow-orange relative mx-4 -mt-2 bg-white py-3 pl-6 pr-4 text-left sm:-mt-6 sm:mx-8" aria-live="polite">
        <span className="absolute inset-y-0 left-0 w-2 bg-orange-600" aria-hidden="true" />
        <div className="flex items-start justify-between gap-3">
          <span>
            <span className="block text-base font-extrabold text-slate-900">{app}</span>
            <span className="block text-sm text-slate-700">{dish}</span>
          </span>
          <span className="shrink-0 text-base font-extrabold text-slate-900">{money(value, isSaudi)}</span>
        </div>
        <span className="mt-1 flex items-center gap-1.5 text-sm font-bold text-orange-700">{step === 3 && <Check size={16} strokeWidth={3} aria-hidden="true" />}{note}</span>
      </div>
      <div className="mt-4 flex justify-center">
        <button type="button" onClick={next} className={BUTTON}>{action}</button>
      </div>
    </div>
  );
}
