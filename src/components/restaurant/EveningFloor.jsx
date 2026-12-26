'use client';

import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { useLoop } from '../billsoft/billing/shared';

const OPENS = 18; // 6 pm
const CLOSE = 300; // minutes until 11 pm
const TICK_MS = 95;
const HOLD = 45; // extra ticks spent on the closed restaurant before the evening starts again
const COOKING = 18; // minutes from sitting down to food on the table
const PAYING = 12; // minutes with the bill

// One example evening: when each table is taken and left again, in minutes after 6 pm.
const TABLES = [
  { seats: 2, visits: [[0, 75], [95, 175], [200, 285]] },
  { seats: 2, visits: [[30, 100], [125, 210]] },
  { seats: 4, visits: [[20, 115], [140, 240]] },
  { seats: 4, visits: [[60, 160], [185, 280]] },
  { seats: 4, visits: [[80, 180], [205, 290]] },
  { seats: 6, visits: [[70, 190]] },
  { seats: 6, visits: [[100, 225]] },
  { seats: 2, visits: [[45, 120], [140, 205]] },
  { seats: 2, visits: [[90, 165], [180, 250]] },
  { seats: 4, visits: [[110, 215]] },
  { seats: 8, visits: [[75, 200]] },
  { seats: 4, visits: [[10, 90], [105, 195], [215, 295]] },
];

// Table centres for the wide and the phone drawing.
const LAYOUTS = {
  wide: {
    box: '0 0 1000 290',
    spots: [[62, 78], [182, 78], [312, 78], [628, 78], [398, 212], [470, 78], [548, 212], [762, 78], [62, 212], [694, 212], [222, 212], [806, 212]],
    kitchen: [900, 10, 90, 270],
  },
  phone: {
    box: '0 0 400 500',
    spots: [[62, 62], [172, 62], [308, 62], [232, 172], [262, 282], [92, 172], [92, 392], [342, 172], [354, 282], [222, 392], [106, 282], [332, 392]],
    kitchen: [10, 452, 380, 40],
  },
};
const SIZES = { 2: [44, 44], 4: [52, 52], 6: [100, 48], 8: [136, 48] };

const CURRENCY = {
  IN: { head: 650, money: (n) => `₹${n.toLocaleString('en-IN')}` },
  SA: { head: 85, money: (n) => `SAR ${n.toLocaleString('en-US')}` },
};

const guestsOf = (seats, visit) => (visit % 2 ? Math.max(2, seats - 1) : seats);

function readTable({ seats, visits }, minute) {
  const visit = visits.findIndex(([from, to]) => minute >= from && minute < to);
  if (visit === -1) return { state: 'free', guests: 0, served: false };
  const [from, to] = visits[visit];
  return {
    state: minute >= to - PAYING ? 'bill' : 'dining',
    guests: guestsOf(seats, visit),
    served: minute >= from + COOKING,
  };
}

const takenBy = (minute, head) =>
  TABLES.reduce(
    (sum, { seats, visits }, t) =>
      sum + visits.reduce((s, [, to], v) => (minute >= to ? s + guestsOf(seats, v) * (head + (t % 4) * Math.round(head / 10)) : s), 0),
    0,
  );

function chairsOf(seats) {
  const [w, h] = SIZES[seats];
  if (seats === 2) return [[-w / 2 - 11, 0], [w / 2 + 11, 0]];
  if (seats === 4) return [[0, -h / 2 - 11], [0, h / 2 + 11], [-w / 2 - 11, 0], [w / 2 + 11, 0]];
  const side = seats / 2;
  return Array.from({ length: seats }, (_, i) => [(Math.floor(i / 2) - (side - 1) / 2) * 32, (i % 2 ? 1 : -1) * (h / 2 + 11)]);
}

const LOOK = {
  free: { fill: '#004731', stroke: '#34d399', text: '#a7f3d0' },
  dining: { fill: '#fbbf24', stroke: '#fbbf24', text: '#0f172a' },
  bill: { fill: '#fb7185', stroke: '#fb7185', text: '#0f172a' },
};

function Floor({ name, tables, cooking, className }) {
  const { box, spots, kitchen: [kx, ky, kw, kh] } = LAYOUTS[name];
  const upright = kh > kw;
  return (
    <svg viewBox={box} className={`h-auto w-full overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <radialGradient id={`lamp-${name}`}>
          <stop offset="0" stopColor="#fbbf24" stopOpacity="0.38" />
          <stop offset="1" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
      </defs>
      {tables.map(({ seats, state, guests, served }, i) => {
        const [w, h] = SIZES[seats];
        const look = LOOK[state];
        return (
          <g key={i} transform={`translate(${spots[i][0]} ${spots[i][1]})`}>
            <ellipse rx={w / 2 + 42} ry={h / 2 + 40} fill={`url(#lamp-${name})`} className="transition-opacity duration-700" opacity={state === 'free' ? 0 : 1} />
            {chairsOf(seats).map(([x, y], c) => (
              <circle key={c} cx={x} cy={y} r="8" className="transition-colors duration-500" fill={c < guests ? '#fef3c7' : '#005a3e'} />
            ))}
            <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={seats === 2 ? w / 2 : 10} fill={look.fill} stroke={look.stroke} strokeWidth="2" className="transition-colors duration-500" />
            {chairsOf(seats).map(([x, y], c) => {
              const reach = Math.abs(x) > w / 2 ? [Math.sign(x) * (w / 2 - 9), 0] : [x, Math.sign(y) * (h / 2 - 9)];
              return <circle key={c} cx={reach[0]} cy={reach[1]} r="5.5" fill="#ffffff" className="transition-opacity duration-500" opacity={served && c < guests ? 1 : 0} />;
            })}
            <text textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="700" fill={look.text}>{i + 1}</text>
          </g>
        );
      })}
      <rect x={kx} y={ky} width={kw} height={kh} rx="10" fill="#0f2922" stroke="#a7f3d0" strokeOpacity="0.35" strokeWidth="2" />
      <text x={upright ? kx + kw / 2 : kx + 16} y={upright ? ky + 22 : ky + kh / 2} textAnchor={upright ? 'middle' : 'start'} dominantBaseline="central" fontSize="14" fontWeight="700" fill="#d1fae5">Kitchen</text>
      {cooking.length === 0 && (
        <text x={upright ? kx + kw / 2 : kx + 92} y={upright ? ky + 62 : ky + kh / 2} textAnchor={upright ? 'middle' : 'start'} dominantBaseline="central" fontSize="13" fontWeight="600" fill="#a7f3d0">All served</text>
      )}
      {cooking.map((table, i) => (
        <g key={table} transform={upright ? `translate(${kx + 15} ${ky + 44 + i * 44})` : `translate(${kx + 92 + i * 57} ${ky + 7})`}>
          <rect width={upright ? 60 : 50} height={upright ? 36 : 26} rx="4" fill="#fef3c7" />
          <text x={upright ? 30 : 25} y={upright ? 18 : 13} textAnchor="middle" dominantBaseline="central" fontSize="13" fontWeight="700" fill="#0f172a">T{table}</text>
        </g>
      ))}
    </svg>
  );
}

const clock = (minute) => {
  const h = OPENS + Math.floor(minute / 60);
  return `${h - 12}:${String(minute % 60).padStart(2, '0')} pm`;
};

const KEY = [
  { word: 'Free', look: 'border-2 border-brand-400' },
  { word: 'Dining', look: 'bg-amber-400' },
  { word: 'Paying', look: 'bg-rose-400' },
];

export default function EveningFloor({ country = 'IN' }) {
  const [stageRef, playing] = useLoop();
  const reduced = useReducedMotion();
  const [tick, setTick] = useState(60);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!playing || paused) return undefined;
    const timer = setInterval(() => setTick((t) => (t + 1) % (CLOSE + HOLD)), TICK_MS);
    return () => clearInterval(timer);
  }, [playing, paused]);

  const minute = Math.min(tick, CLOSE);
  const { head, money } = CURRENCY[country] || CURRENCY.IN;
  const tables = TABLES.map((table) => ({ seats: table.seats, ...readTable(table, minute) }));
  const busy = tables.filter((t) => t.state !== 'free').length;
  const cooking = tables.flatMap((t, i) => (t.state === 'dining' && !t.served ? [i + 1] : [])).slice(0, 5);

  return (
    <div ref={stageRef} className="mt-8 lg:mt-7">
      <span className="sr-only">A restaurant floor plan with twelve tables. Move the time slider to see tables fill, eat, pay and leave between 6 pm and 11 pm.</span>
      <Floor name="wide" tables={tables} cooking={cooking} className="hidden sm:block" />
      <Floor name="phone" tables={tables} cooking={cooking} className="sm:hidden" />

      <div className="mt-5 flex justify-between gap-2 text-left text-white lg:mt-3" aria-hidden="true">
        <span>
          <span className="block whitespace-nowrap text-lg font-bold tabular-nums sm:text-3xl">{clock(minute)}</span>
          <span className="block text-xs text-brand-100 sm:text-sm">{minute === CLOSE ? 'Closed' : 'Time'}</span>
        </span>
        <span className="text-center">
          <span className="block whitespace-nowrap text-lg font-bold tabular-nums sm:text-3xl">{busy} of 12</span>
          <span className="block text-xs text-brand-100 sm:text-sm">Tables taken</span>
        </span>
        <span className="text-right">
          <span className="block whitespace-nowrap text-lg font-bold tabular-nums sm:text-3xl">{money(takenBy(minute, head))}</span>
          <span className="block text-xs text-brand-100 sm:text-sm">Sales so far</span>
        </span>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Play the evening' : 'Pause the evening'}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 motion-reduce:hidden"
        >
          {paused ? <Play size={17} /> : <Pause size={17} />}
        </button>
        <input
          type="range"
          min="0"
          max={CLOSE}
          step="5"
          value={minute}
          onChange={(e) => {
            setPaused(true);
            setTick(Number(e.target.value));
          }}
          aria-label="Time of the evening"
          aria-valuetext={`${clock(minute)}, ${busy} of 12 tables taken`}
          className="h-10 w-full min-w-0 cursor-pointer accent-amber-400"
        />
      </div>

      <ul className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-brand-100">
        {KEY.map(({ word, look }) => (
          <li key={word} className="flex items-center gap-2">
            <span className={`h-3.5 w-3.5 rounded ${look}`} aria-hidden="true" />
            {word}
          </li>
        ))}
        <li>{reduced ? 'Move the slider through an example evening' : 'Drag the time through an example evening'}</li>
      </ul>
    </div>
  );
}
