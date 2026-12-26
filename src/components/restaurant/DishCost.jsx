'use client';

import React, { useState } from 'react';
import { SectionHead, useBeats } from '../billsoft/billing/shared';

// Example dishes. Of every 1 kg of chicken bought, 800 g is left after cleaning.
const USABLE = 800;
const DISHES = {
  IN: {
    dish: 'Butter chicken', price: 420, grams: 200, usual: 280, dear: 380, min: 200, max: 440, step: 20,
    money: (n) => `₹${Math.round(n).toLocaleString('en-IN')}`,
    others: [['Butter and cream', 32], ['Tomato and cashew', 28], ['Spices and oil', 14]],
  },
  SA: {
    dish: 'Chicken kabsa', price: 48, grams: 320, usual: 20, dear: 30, min: 15, max: 35, step: 1,
    money: (n) => `SAR ${Number.isInteger(n) ? n : n.toFixed(2)}`,
    others: [['Rice', 2.5], ['Salad and sauce', 2], ['Spices and oil', 1.5]],
  },
};
const COLOURS = [
  { stroke: '#c2410c', dot: 'bg-crm-dark' },
  { stroke: '#fbbf24', dot: 'bg-amber-400' },
  { stroke: '#f43f5e', dot: 'bg-rose-500' },
  { stroke: '#0284c7', dot: 'bg-sky-600' },
];
const KEEP = '#a7f3d0';

// 1: rim is drawn, 2: chicken gets dearer, 3: back to the usual price
const BEATS = [[500, 3200, 6200]];

function Plate({ parts, price, drawn, keep, share }) {
  let start = 0;
  return (
    <svg viewBox="0 0 400 300" className="mx-auto block h-auto w-full max-w-lg" aria-hidden="true">
      <g stroke="#cbd5e1" strokeLinecap="round" fill="none">
        <path d="M34 62 v44 q0 14 12 14 q12 0 12-14 v-44 M46 62 v176" strokeWidth="6" />
        <path transform="translate(6 0)" d="M356 238 v-176 q-20 26-16 88 h16" strokeWidth="6" fill="#cbd5e1" strokeLinejoin="round" />
      </g>
      <circle cx="200" cy="154" r="134" fill="#052e24" opacity="0.35" />
      <circle cx="200" cy="150" r="134" fill="#ffffff" />
      <g transform="rotate(-90 200 150)" fill="none" strokeWidth="30">
        <circle cx="200" cy="150" r="112" stroke={KEEP} />
        {parts.map(([name, cost], i) => {
          const length = drawn ? (cost / price) * 100 : 0;
          const offset = start;
          start += length;
          return (
            <circle
              key={name}
              cx="200"
              cy="150"
              r="112"
              pathLength="100"
              stroke={COLOURS[i].stroke}
              style={{ strokeDasharray: `${Math.max(length - 0.7, 0)} 100`, strokeDashoffset: -offset, opacity: drawn ? 1 : 0 }}
              className="transition-all duration-700"
            />
          );
        })}
      </g>
      <circle cx="200" cy="150" r="90" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
      <g textAnchor="middle" fill="#0f172a">
        <text x="200" y="120" fontSize="16" fontWeight="600" fill="#475569">After food cost</text>
        <text x="200" y="162" fontSize={keep.length > 7 ? 30 : 38} fontWeight="700">{keep}</text>
        <text x="200" y="190" fontSize="16" fontWeight="600" fill="#047857">{share}% of the price</text>
      </g>
    </svg>
  );
}

export default function DishCost({ country = 'IN' }) {
  const [stageRef, phase] = useBeats(0, BEATS);
  const [chosen, setChosen] = useState(null);
  const { dish, price, grams, usual, dear, min, max, step, money, others } = DISHES[country] || DISHES.IN;

  // A price picked for one country makes no sense in the other, so it is stored with its country.
  const perKilo = chosen?.country === country ? chosen.value : phase === 2 ? dear : usual;
  const chicken = (perKilo / USABLE) * grams;
  const parts = [['Chicken', chicken], ...others];
  const cost = parts.reduce((sum, [, amount]) => sum + amount, 0);
  const keep = price - cost;

  const steps = [
    ['You buy', '1 kg', money(perKilo), 'w-full'],
    ['After cleaning', `${USABLE} g`, `${money((perKilo / USABLE) * 1000)} a kilo`, 'w-4/5'],
    ['On one plate', `${grams} g`, money(chicken), country === 'SA' ? 'w-1/3' : 'w-1/5'],
  ];

  return (
    <section id="dish-cost" className="section-padding pre-footer-cta-dark bg-brand-900">
      <div className="site-container">
        <SectionHead
          label="Kitchen Cost"
          title="What Each Plate Earns"
          tagline="The recipe and what is lost in cleaning give you the true food cost of a dish."
        />

        <div ref={stageRef} className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <Plate parts={parts} price={price} drawn={phase >= 1} keep={money(keep)} share={Math.round((keep / price) * 100)} />
            <div className="mt-4 flex items-baseline justify-between gap-3 text-base font-bold text-white sm:text-lg">
              <span>{dish}</span>
              <span className="whitespace-nowrap">Sells at {money(price)}</span>
            </div>
            <ul className="mt-3 grid gap-x-8 gap-y-2 text-sm text-brand-100 sm:grid-cols-2 sm:text-base">
              {parts.map(([name, amount], i) => (
                <li key={name} className="flex items-center gap-2.5">
                  <span className={`h-3 w-3 shrink-0 rounded-full ${COLOURS[i].dot}`} aria-hidden="true" />
                  <span className="flex-1">{name}</span>
                  <span className="font-semibold tabular-nums text-white">{money(amount)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-left">
            <h3>1 kg of chicken is never 1 kg on the plate</h3>
            <p className="mt-2">Bones and trimming are lost in cleaning, so the real price per kilo is higher than the bill says.</p>

            <ul className="mt-6 space-y-4">
              {steps.map(([label, weight, value, width]) => (
                <li key={label}>
                  <span className="flex items-baseline justify-between gap-3 text-sm text-brand-100 sm:text-base">
                    <span>{label}: <span className="font-bold text-white">{weight}</span></span>
                    <span className="whitespace-nowrap font-bold tabular-nums text-white">{value}</span>
                  </span>
                  <span className="mt-2 block h-3 rounded-full bg-brand-800" aria-hidden="true">
                    <span className={`block h-full rounded-full bg-orange-500 ${width}`} />
                  </span>
                </li>
              ))}
            </ul>

            <label className="mt-8 block border-t border-brand-700 pt-6">
              <span className="flex items-baseline justify-between gap-3 font-bold text-white">
                <span className="text-base sm:text-lg">If chicken costs</span>
                <span className="whitespace-nowrap text-lg tabular-nums sm:text-2xl">{money(perKilo)} a kilo</span>
              </span>
              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={perKilo}
                onChange={(e) => setChosen({ country, value: Number(e.target.value) })}
                aria-valuetext={`${money(perKilo)} a kilo, ${money(keep)} left on each plate after food cost`}
                className="mt-2 h-10 w-full cursor-pointer accent-amber-400"
              />
              <span className="flex items-baseline justify-between gap-3 text-sm text-brand-100 sm:text-base">
                <span>Left on each plate</span>
                <span className="font-bold tabular-nums text-white">{money(keep)}</span>
              </span>
              <span className="mt-3 block text-sm text-brand-100">An example dish. Drag to change the price.</span>
            </label>
          </div>
        </div>
      </div>
    </section>
  );
}
