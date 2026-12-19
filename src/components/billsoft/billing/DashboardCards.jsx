'use client';

import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';

// The five dashboard cards, with sample figures that agree with each other:
// revenue ₹10,00,000 → gross profit ₹3,20,000 − expenses ₹1,95,000 = net profit ₹1,25,000 (12.5%).
// The prediction is 5% above that, and customer shares are of the same revenue.
// `replay` means the card was mounted again to play its animation once more.
const EASE = [0.22, 1, 0.36, 1];
const ONCE = { once: true, margin: '0px 0px -60px 0px' };
const format = (n) => Math.round(n).toLocaleString('en-IN');

// Counts up the first time it is seen, then runs from the old value to the new one when `to` changes.
// The final value is in the HTML, so it is right without motion too.
function CountUp({ to, prefix = '', replay = false }) {
  const ref = useRef(null);
  const shown = useRef(0);
  const seen = useInView(ref, ONCE);
  const reduced = useReducedMotion();
  // Never changes after mount, so React leaves the animated text alone.
  const [firstText] = useState(() => prefix + format(replay ? 0 : to));

  useEffect(() => {
    if (!seen) return undefined;
    const show = (v) => {
      shown.current = v;
      if (ref.current) ref.current.textContent = prefix + format(v);
    };
    if (reduced) {
      show(to);
      return undefined;
    }
    const controls = animate(shown.current, to, { duration: 1.2, ease: EASE, onUpdate: show });
    return () => controls.stop();
  }, [seen, reduced, to, prefix]);

  return <span ref={ref} className="tabular-nums">{firstText}</span>;
}

function Header({ title, note }) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-2">
      <span className="text-sm font-bold text-slate-900">{title}</span>
      {note && <span className="shrink-0 text-xs text-slate-600">{note}</span>}
    </div>
  );
}

function Change({ children }) {
  return <span className="text-xs font-semibold text-emerald-700">{children}</span>;
}

function Ring({ percent }) {
  const length = 2 * Math.PI * 26;
  return (
    <span className="relative flex h-16 w-16 shrink-0 items-center justify-center">
      <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="32" cy="32" r="26" fill="none" strokeWidth="7" className="stroke-blue-100" />
        <motion.circle
          cx="32" cy="32" r="26" fill="none" strokeWidth="7" strokeLinecap="round" className="stroke-billsoft"
          strokeDasharray={length}
          initial={{ strokeDashoffset: length }}
          whileInView={{ strokeDashoffset: length * (1 - percent / 100) }}
          viewport={ONCE}
          transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
        />
      </svg>
      <span className="text-xs font-bold text-slate-900">{percent}%</span>
    </span>
  );
}

// Every view has the same number of points, so the line can morph from one to the next.
// Today matches the recent sales below, and this month matches the P&L card.
const RANGES = [
  { name: 'Daily', labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], values: [44000, 36000, 47000, 41000, 50000, 54540], change: '9.1%' },
  { name: 'Weekly', labels: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4', 'Wk 5', 'Wk 6'], values: [225000, 198000, 216000, 204000, 246000, 267540], change: '8.8%' },
  { name: 'Monthly', labels: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'], values: [720000, 780000, 750000, 860000, 920000, 1000000], change: '8.7%' },
].map((range) => {
  const min = Math.min(...range.values);
  const max = Math.max(...range.values);
  const points = range.values.map((v, i) => [
    Math.round((i / (range.values.length - 1)) * 100),
    Math.round(74 - ((v - min) / (max - min)) * 62),
  ]);
  const line = points.reduce((d, [x, y], i) => {
    if (i === 0) return `M${x} ${y}`;
    const [px, py] = points[i - 1];
    const mid = Math.round((px + x) / 2);
    return `${d} C${mid} ${py} ${mid} ${y} ${x} ${y}`;
  }, '');
  return { ...range, total: range.values[range.values.length - 1], line, area: `${line} L100 100 L0 100 Z`, endY: points[points.length - 1][1] };
});
const MONTHLY = RANGES.length - 1;
const RANGE_MS = 2200;
const MORPH = { duration: 0.9, ease: EASE };

// While in the spotlight the graph morphs Daily → Weekly → Monthly, unless the visitor picks a range.
export function RevenueCard({ playing = false }) {
  const [view, setView] = useState(MONTHLY);
  const [picked, setPicked] = useState(false);
  const { total, change, labels, line, area, endY } = RANGES[view];

  useEffect(() => {
    if (!playing || picked) return undefined;
    setView(0);
    const timers = [1, 2].map((v) => setTimeout(() => setView(v), v * RANGE_MS));
    return () => timers.forEach(clearTimeout);
  }, [playing, picked]);

  const handleRange = (i) => {
    setPicked(true);
    setView(i);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-bold text-slate-900">Revenue trend</span>
        <span className="flex gap-1 text-xs font-medium text-slate-600">
          {RANGES.map(({ name }, i) => (
            <button
              key={name}
              type="button"
              onClick={() => handleRange(i)}
              aria-pressed={i === view}
              className={`rounded-md px-1.5 py-1 transition-colors duration-300 ${
                i === view ? 'bg-blue-100 font-semibold text-billsoft-dark' : 'hover:bg-slate-100'
              }`}
            >
              {name}
            </button>
          ))}
        </span>
      </div>
      <span className="flex flex-wrap items-baseline gap-x-2">
        <span className="text-2xl font-bold text-slate-900"><CountUp to={total} prefix="₹" /></span>
        <Change>▲ {change}</Change>
      </span>
      <div className="relative mr-1.5 mt-3 min-h-28 flex-1" aria-hidden="true">
        <span className="absolute inset-0 flex flex-col justify-between">
          {[0, 1, 2, 3].map((i) => <span key={i} className="h-px bg-slate-200" />)}
        </span>
        <motion.div
          className="absolute inset-0"
          initial={{ clipPath: 'inset(-8px 100% -8px 0)' }}
          whileInView={{ clipPath: 'inset(-8px -8px -8px 0)' }}
          viewport={ONCE}
          transition={{ duration: 1.4, delay: 0.2, ease: 'easeInOut' }}
        >
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full overflow-visible">
            <motion.path initial={false} animate={{ d: area }} transition={MORPH} className="fill-blue-100/70" />
            <motion.path initial={false} animate={{ d: line }} transition={MORPH} fill="none" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="stroke-billsoft" />
          </svg>
          <motion.span
            className="absolute right-0 -mr-1.5 -mt-1.5 h-3 w-3 rounded-full bg-billsoft ring-2 ring-white"
            initial={false}
            animate={{ top: `${endY}%` }}
            transition={MORPH}
          />
        </motion.div>
      </div>
      <motion.span
        key={view}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="mt-2 flex justify-between text-xs text-slate-600"
      >
        {labels.map((label) => <span key={label}>{label}</span>)}
      </motion.span>
    </div>
  );
}

const SALES = [
  { doc: 'SAL-0148', customer: 'Sharma Traders', amount: '₹18,500', paid: true },
  { doc: 'SAL-0147', customer: 'Lakshmi Stores', amount: '₹9,240', paid: true },
  { doc: 'SAL-0146', customer: 'City Electronics', amount: '₹26,800', paid: false },
];

export function RecentSalesCard() {
  return (
    <div>
      <Header title="Recent sales" note="Today" />
      <ul className="divide-y divide-slate-100">
        {SALES.map((s, i) => (
          <motion.li
            key={s.doc}
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={ONCE}
            transition={{ duration: 0.45, delay: 0.3 + (SALES.length - i) * 0.15, ease: EASE }}
            className="flex items-center justify-between gap-2 py-2"
          >
            <span className="min-w-0">
              <span className="block text-xs font-semibold text-slate-900">{s.customer}</span>
              <span className="block text-xs text-slate-600">{s.doc}</span>
            </span>
            <span className="shrink-0 text-right">
              <span className="block text-xs font-bold tabular-nums text-slate-900">{s.amount}</span>
              <span className={`text-xs font-semibold ${s.paid ? 'text-emerald-700' : 'text-amber-700'}`}>{s.paid ? 'Paid' : 'Due'}</span>
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

export function ProfitLossCard({ replay }) {
  return (
    <div className="flex h-full flex-col">
      <Header title="Profit & Loss" note="This month" />
      <div className="flex flex-1 items-center justify-between gap-3">
        <div className="space-y-3">
          <span className="block">
            <span className="block text-xs text-slate-600">Gross profit</span>
            <span className="mr-1.5 font-bold text-slate-900"><CountUp to={320000} prefix="₹" replay={replay} /></span>
            <Change>▲ 8.2%</Change>
          </span>
          <span className="block">
            <span className="block text-xs text-slate-600">Expenses</span>
            <span className="mr-1.5 font-bold text-slate-900"><CountUp to={195000} prefix="₹" replay={replay} /></span>
            <Change>▼ 3.1%</Change>
          </span>
        </div>
        <span className="flex flex-col items-center gap-1.5">
          <Ring percent={12.5} />
          <span className="text-xs text-slate-600">Net margin</span>
        </span>
      </div>
      <span className="mt-3 flex items-baseline justify-between gap-2 border-t border-slate-200 pt-3">
        <span className="text-sm font-semibold text-slate-900">Net profit</span>
        <span className="text-lg font-bold text-billsoft"><CountUp to={125000} prefix="₹" replay={replay} /></span>
      </span>
    </div>
  );
}

export function PredictionCard({ replay }) {
  return (
    <div>
      <Header title="AI prediction" note="Next 30 days" />
      <span className="block text-xs text-slate-600">Predicted revenue</span>
      <span className="flex flex-wrap items-baseline gap-x-2">
        <span className="text-lg font-bold text-slate-900"><CountUp to={1050000} prefix="₹" replay={replay} /></span>
        <Change>▲ 5.0%</Change>
      </span>
      <div className="mt-3 flex items-end justify-between gap-2">
        <span>
          <span className="block text-xs text-slate-600">Orders</span>
          <span className="block text-lg font-bold text-slate-900"><CountUp to={168} replay={replay} /></span>
          <Change>▲ 5.0%</Change>
        </span>
        <span className="flex flex-col items-center gap-1">
          <Ring percent={72} />
          <span className="text-xs text-slate-600">Confidence</span>
        </span>
      </div>
    </div>
  );
}

const CUSTOMERS = [
  { name: 'Sharma Traders', amount: '₹2,40,000', share: 24 },
  { name: 'Lakshmi Stores', amount: '₹1,80,000', share: 18 },
  { name: 'City Electronics', amount: '₹1,20,000', share: 12 },
];

export function TopCustomersCard() {
  return (
    <div>
      <Header title="Top customers" note="By revenue" />
      <ul className="space-y-3">
        {CUSTOMERS.map((c, i) => (
          <li key={c.name}>
            <span className="flex items-baseline justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-900">{c.name}</span>
              <span className="text-slate-600">{c.share}%</span>
            </span>
            <span className="block text-xs tabular-nums text-slate-600">{c.amount}</span>
            <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-blue-100">
              <motion.span
                className="block h-full rounded-full bg-billsoft"
                initial={{ width: 0 }}
                whileInView={{ width: `${c.share}%` }}
                viewport={ONCE}
                transition={{ duration: 0.9, delay: 0.3 + i * 0.12, ease: EASE }}
              />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
