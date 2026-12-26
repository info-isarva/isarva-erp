'use client';

import React, { useEffect, useState } from 'react';
import { SectionHead, useBeats } from '../billsoft/billing/shared';

const HOURS = ['12–2', '2–4', '4–6', '6–8', '8–10'];
// Example day. Sales per two hours, then the share eaten in and taken away (the rest is delivered).
const DAY = [
  { at: 'left-1/3 top-1/2 -translate-y-full', hours: [18200, 9400, 6100, 16800, 24500], dine: 0.7, take: 0.1, unpaid: 3, cancelled: 2, discount: 900 },
  { at: 'left-2/3 top-1/4 -translate-y-full', hours: [12600, 8300, 7900, 14200, 19000], dine: 0.55, take: 0.15, unpaid: 2, cancelled: 1, discount: 450 },
  { at: 'left-1/4 bottom-6', hours: [9800, 5200, 6400, 11100, 15500], dine: 0.55, take: 0.25, unpaid: 0, cancelled: 3, discount: 700 },
  { at: 'left-3/4 top-3/4 -translate-y-full', hours: [7400, 4100, 3500, 9000, 13000], dine: 0.25, take: 0.15, unpaid: 1, cancelled: 0, discount: 300 },
];
const COUNTRIES = {
  IN: {
    names: ['MG Road', 'Indiranagar', 'Jayanagar', 'Whitefield'],
    best: ['Butter chicken', 'Paneer tikka', 'Masala dosa', 'Chicken biryani'],
    scale: 1,
    money: (n) => `₹${n.toLocaleString('en-IN')}`,
  },
  SA: {
    names: ['Olaya', 'Al Malqa', 'Al Naseem', 'Diriyah'],
    best: ['Chicken kabsa', 'Mixed grill', 'Shawarma', 'Lamb mandi'],
    scale: 0.1,
    money: (n) => `SAR ${n.toLocaleString('en-US')}`,
  },
};
const short = (n) => (n ? `${Math.round(n / 100) / 10}k` : '\u00a0');
const sum = (list) => list.reduce((total, n) => total + n, 0);

// One beat for every two hours of trade.
const BEATS = [[500, 1200, 1900, 2600, 3300]];

function CityMap() {
  return (
    <svg viewBox="0 0 640 440" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <rect width="640" height="440" fill="#e8efe9" />
      <path transform="translate(0 -48)" d="M-20 80 C120 60 150 170 270 175 S430 320 660 300 V350 C430 372 370 232 260 226 S110 118 -20 132 Z" fill="#bfdbfe" />
      <g fill="#bbe5cb">
        <rect x="350" y="28" width="96" height="66" rx="10" />
        <rect x="70" y="270" width="110" height="60" rx="10" />
        <rect x="520" y="180" width="84" height="70" rx="10" />
      </g>
      <g stroke="#ffffff" strokeLinecap="round" fill="none">
        <path d="M-10 230 H650 M210 -10 V450 M430 -10 V450" strokeWidth="16" />
        <path d="M-10 380 L650 60 M-10 30 L320 450 M560 -10 V450 M-10 330 H650 M90 -10 V450 M320 -10 V450 M-10 120 H650" strokeWidth="6" />
      </g>
    </svg>
  );
}

export default function AllOutlets({ country = 'IN' }) {
  const [stageRef, phase] = useBeats(0, BEATS);
  const [open, setOpen] = useState(null); // null shows every outlet together
  const [done, setDone] = useState(false);
  const { names, best, scale, money } = COUNTRIES[country] || COUNTRIES.IN;

  // The day fills up once; scrolling away and back must not empty it again.
  useEffect(() => {
    if (phase >= HOURS.length) setDone(true);
  }, [phase]);

  const slots = done || open !== null ? HOURS.length : Math.min(phase, HOURS.length);
  const outlets = DAY.map((day, i) => {
    const hours = day.hours.map((n, h) => (h < slots ? Math.round(n * scale) : 0));
    const total = sum(hours);
    const dine = Math.round(total * day.dine);
    const take = Math.round(total * day.take);
    return { ...day, name: names[i], best: [0, 1, 2].map((n) => best[(i + n) % best.length]), discount: day.discount * scale, hours, total, dine, take, deliver: total - dine - take };
  });
  const add = (key) => sum(outlets.map((o) => o[key]));
  const everything = {
    name: 'All 4 outlets', best: best.slice(0, 3), unpaid: add('unpaid'), cancelled: add('cancelled'), discount: add('discount'), total: add('total'),
    dine: add('dine'), take: add('take'), deliver: add('deliver'),
    hours: HOURS.map((_, h) => sum(outlets.map((o) => o.hours[h]))),
  };
  const shown = open === null ? everything : outlets[open];
  // Bars keep the scale of the finished day, so they only ever grow.
  const tallest = scale * Math.max(...(open === null ? HOURS.map((_, h) => sum(DAY.map((d) => d.hours[h]))) : DAY[open].hours));

  // The busiest hours stand out once the day is complete
  const busiest = slots === HOURS.length ? shown.hours.indexOf(Math.max(...shown.hours)) : -1;

  return (
    <section id="all-outlets" className="section-padding bg-white">
      <div className="site-container">
        <SectionHead
          label="All Outlets"
          title="See Every Branch Live"
          tagline="From 1 outlet to more than 100, see how the day is going without calling anyone."
        />

        <div ref={stageRef} className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="relative h-80 overflow-hidden rounded-2xl sm:h-96 lg:col-span-7 lg:h-auto">
            <CityMap />
            {outlets.map(({ name, total, at }, i) => {
              const on = open === i;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setOpen(on ? null : i)}
                  aria-pressed={on}
                  className={`group absolute flex -translate-x-1/2 flex-col items-center ${at} ${on ? 'z-10' : ''}`}
                >
                  <span className={`rounded-xl px-3 py-2 text-center transition-colors duration-300 sm:px-4 ${on ? 'bg-brand-600 text-white' : 'bg-white text-slate-900 group-hover:bg-amber-100'}`}>
                    <span className="block whitespace-nowrap text-xs font-semibold sm:text-sm">{name}</span>
                    <span className="block whitespace-nowrap text-sm font-bold tabular-nums sm:text-lg">{money(total)}</span>
                  </span>
                  <span className={`h-3 w-0.5 ${on ? 'bg-brand-600' : 'bg-slate-500'}`} />
                  <span className={`h-3 w-3 rounded-full border-2 border-white ${on ? 'bg-amber-500' : 'bg-brand-600'}`} />
                </button>
              );
            })}
          </div>

          <div className="text-left lg:col-span-5">
            <div className="flex min-h-10 items-center justify-between gap-3">
              <h3>{shown.name}</h3>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className={`rounded-full border-2 border-brand-600 px-4 py-1.5 text-sm font-bold text-brand-700 transition hover:bg-brand-600 hover:text-white ${open === null ? 'invisible' : ''}`}
              >
                Show all
              </button>
            </div>
            <span className="mt-1 block text-4xl font-bold tabular-nums text-slate-900">{money(shown.total)}</span>
            <span className="mt-1 block text-sm text-slate-600">Sales today, before tax</span>

            <div className="mt-6 grid grid-cols-5 gap-2 sm:gap-3" role="img" aria-label={`Sales by hour: ${HOURS.map((h, i) => `${h} pm ${money(shown.hours[i])}`).join(', ')}`}>
              {HOURS.map((hour, i) => (
                <span key={hour} className="flex flex-col items-center">
                  <span className="flex h-32 w-full flex-col items-center justify-end">
                    <span className="text-xs font-semibold tabular-nums text-slate-700 sm:text-sm">{short(shown.hours[i])}</span>
                    <span className={`mt-1 block w-full rounded-t-md transition-all duration-500 ${i === busiest ? 'bg-amber-400' : 'bg-brand-500'}`} style={{ height: `${(shown.hours[i] / tallest) * 76}%` }} />
                  </span>
                  <span className="mt-1.5 w-full whitespace-nowrap border-t-2 border-slate-300 pt-1.5 text-center text-xs text-slate-600 sm:text-sm">{hour}</span>
                </span>
              ))}
            </div>

            <span className={`mt-3 flex items-center gap-2 text-sm text-slate-700 transition-opacity duration-500 ${busiest < 0 ? 'opacity-0' : 'opacity-100'}`}>
              <span className="h-3 w-3 shrink-0 rounded-sm bg-amber-400" aria-hidden="true" />
              Busiest from {HOURS[Math.max(busiest, 0)].replace('–', ' to ')} pm
            </span>

            <dl className="mt-4 divide-y divide-slate-200 text-base text-slate-700">
              {[
                ['Dine-in', money(shown.dine)],
                ['Takeaway', money(shown.take)],
                ['Delivery', money(shown.deliver)],
                ['Best dishes', shown.best.map((dish) => <span key={dish} className="block">{dish}</span>)],
                ['Bills not paid yet', shown.unpaid],
                ['Cancelled items', shown.cancelled],
                ['Discounts given', money(shown.discount)],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-3 py-2">
                  <dt>{label}</dt>
                  <dd className="text-right font-bold tabular-nums text-slate-900">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3">Every cancelled item and discount is listed with the reason and who approved it.</p>
          </div>
        </div>
        <span className="mt-6 block text-center text-sm text-slate-600">Example outlets and sales. Choose a branch on the map to open its day.</span>
      </div>
    </section>
  );
}
