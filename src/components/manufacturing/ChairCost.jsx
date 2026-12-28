'use client';

import React, { useState } from 'react';
import { SectionHead } from '../billsoft/billing/shared';

const PARTS = [
  ['Steel', '#94a3b8'],
  ['Wood, screws', '#fdba74'],
  ['Painting', '#c4b5fd'],
  ['Labour', '#5eead4'],
  ['Machines', '#93c5fd'],
];

// Example cost of one chair in the order of PARTS. Each slider: [name, lowest, highest, step]
const COUNTRY = {
  IN: { price: 1300, parts: [420, 200, 90, 180, 110], sliders: { steel: [320, 620, 10], labour: [120, 300, 10], price: [1100, 1500, 10] }, money: (value) => `₹${value.toLocaleString('en-IN')}` },
  SA: { price: 116, parts: [38, 18, 8, 16, 10], sliders: { steel: [28, 56, 1], labour: [10, 28, 1], price: [98, 134, 1] }, money: (value) => `SAR ${value.toLocaleString('en-US')}` },
};
const STEEL = 0;
const LABOUR = 3;
const ORDER = 500;

const FLOOR = 366;
const TOP = 34;

function Slider({ name, range: [min, max, step], value, money, onChange }) {
  return (
    <label className="block border-b border-sky-200 py-3">
      <span className="flex items-baseline justify-between gap-3">
        <span className="font-semibold text-slate-900">{name}</span>
        <span className="text-xl font-bold tabular-nums text-slate-900">{money(value)}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} aria-valuetext={money(value)} onChange={(event) => onChange(Number(event.target.value))} className="mt-1 h-10 w-full cursor-pointer accent-emerald-700" />
    </label>
  );
}

function Calculator({ price: startPrice, parts: startParts, sliders, money }) {
  const [parts, setParts] = useState(startParts);
  const [price, setPrice] = useState(startPrice);
  const setPart = (index) => (value) => setParts(parts.map((old, i) => (i === index ? value : old)));

  const cost = parts.reduce((sum, value) => sum + value, 0);
  const profit = price - cost;
  const scale = (FLOOR - TOP) / sliders.price[1];
  const y = (value) => FLOOR - value * scale;
  const result = profit < 0 ? `Loss ${money(-profit)}` : `Profit ${money(profit)}`;
  let below = 0;

  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
      <svg viewBox="0 0 360 398" className="mx-auto block h-auto w-full max-w-md" role="img" aria-label={`Example: one chair costs ${money(cost)} and sells for ${money(price)}. ${result}.`}>
        {parts.map((value, i) => {
          const from = below;
          below += value;
          return (
            <g key={PARTS[i][0]}>
              <rect x="20" y={y(below)} width="190" height={value * scale} fill={PARTS[i][1]} stroke="#f0f9ff" strokeWidth="2" />
              <text x="115" y={y((from + below) / 2) + 6} textAnchor="middle" fontSize="16" fontWeight="600" fill="#1e293b">{PARTS[i][0]}</text>
              <text x="224" y={y((from + below) / 2) + 6} fontSize="16" fill="#334155">{money(value)}</text>
            </g>
          );
        })}
        {profit > 0 && <rect x="20" y={y(price)} width="190" height={profit * scale} fill="#a7f3d0" />}
        {profit * scale > 22 && <text x="115" y={y((price + cost) / 2) + 6} textAnchor="middle" fontSize="17" fontWeight="700" fill="#065f46">{result}</text>}
        <path d={`M4 ${y(price)} H356`} stroke="#047857" strokeWidth="3" strokeDasharray="8 6" />
        <text x="356" y={y(price) - 9} textAnchor="end" fontSize="17" fontWeight="700" fill="#065f46">Selling price</text>
        <path d={`M4 ${FLOOR + 1} H356`} stroke="#94a3b8" strokeWidth="3" />
        <text x="115" y={FLOOR + 25} textAnchor="middle" fontSize="18" fontWeight="700" fill="#0f172a">Cost {money(cost)}</text>
      </svg>

      <div className="text-left">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <h3>Try your own numbers</h3>
          <span className="text-sm text-slate-600">Example amounts</span>
        </div>
        <div className="mt-2">
          <Slider name="Steel" range={sliders.steel} value={parts[STEEL]} money={money} onChange={setPart(STEEL)} />
          <Slider name="Labour" range={sliders.labour} value={parts[LABOUR]} money={money} onChange={setPart(LABOUR)} />
          <Slider name="Selling price" range={sliders.price} value={price} money={money} onChange={setPrice} />
        </div>
        <div className="mt-6" aria-live="polite">
          <span className="block text-slate-700">{profit < 0 ? 'Loss' : 'Profit'} on {ORDER} chairs</span>
          <span className={`block text-4xl font-bold tabular-nums ${profit < 0 ? 'text-rose-700' : 'text-emerald-700'}`}>{money(Math.abs(profit) * ORDER)}</span>
        </div>
      </div>
    </div>
  );
}

export default function ChairCost({ country = 'IN' }) {
  const code = country === 'SA' ? 'SA' : 'IN';
  return (
    <section id="cost" className="section-padding scroll-mt-16 bg-sky-50">
      <div className="site-container">
        <SectionHead
          label="Cost per Product"
          title="Know What One Chair Costs"
          tagline="Material, labour and machine time add up to one clear number, so you can set the right price."
        />
        <Calculator key={code} {...COUNTRY[code]} />
      </div>
    </section>
  );
}
