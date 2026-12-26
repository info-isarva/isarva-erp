'use client';

import React, { useState } from 'react';
import { MapPin, Minus, Plus } from 'lucide-react';
import { PosTabs, money } from './PosScreenParts';

const DISHES = {
  IN: [['Paneer Tikka', 280], ['Butter Naan', 60], ['Dal Makhani', 260], ['Sweet Lassi', 90]],
  SA: [['Chicken Kabsa', 38], ['Hummus', 17], ['Lamb Mandi', 52], ['Mint Lemonade', 13]],
};
const DROPS = { IN: [['Order 204', 725], ['Order 206', 430]], SA: [['Order 204', 94], ['Order 206', 56]] };
const RIDER = [
  { state: 'Assigned', next: 'Start Delivery' },
  { state: 'On the Way', next: 'Mark Delivered' },
  { state: 'Delivered', next: null },
];

function Waiter({ isSaudi }) {
  const dishes = DISHES[isSaudi ? 'SA' : 'IN'];
  const [counts, setCounts] = useState([1, 3, 1, 0]);
  const [sent, setSent] = useState(false);
  const total = dishes.reduce((sum, dish, i) => sum + dish[1] * counts[i], 0);

  const change = (index, by) => {
    setSent(false);
    setCounts((now) => now.map((count, i) => (i === index ? Math.max(0, count + by) : count)));
  };

  return (
    <>
      <span className="mb-2 block text-sm font-bold text-slate-900">Table T4</span>
      <div className="space-y-2">
        {dishes.map(([name, price], i) => (
          <div key={name} className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
            <span className="min-w-0">
              <span className="block text-xs font-bold text-slate-900">{name}</span>
              <span className="block text-xs text-slate-600">{money(price, isSaudi)}</span>
            </span>
            <span className="flex shrink-0 items-center gap-1">
              <button type="button" aria-label={`One less ${name}`} onClick={() => change(i, -1)} className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200">
                <Minus size={14} />
              </button>
              <span className="w-5 text-center text-sm font-extrabold text-slate-900">{counts[i]}</span>
              <button type="button" aria-label={`One more ${name}`} onClick={() => change(i, 1)} className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800 hover:bg-emerald-200">
                <Plus size={14} />
              </button>
            </span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-between text-sm font-extrabold text-slate-900">
        <span>Total</span>
        <span>{money(total, isSaudi)}</span>
      </div>
      <button
        type="button"
        disabled={!total}
        onClick={() => setSent(true)}
        className={`mt-3 w-full rounded-xl py-3 text-sm font-bold text-white transition-colors disabled:opacity-50 ${sent ? 'bg-brand-900' : 'bg-emerald-600 hover:bg-emerald-700'}`}
      >
        {sent ? 'Sent to Kitchen' : 'Send to Kitchen'}
      </button>
    </>
  );
}

function Rider({ isSaudi }) {
  const drops = DROPS[isSaudi ? 'SA' : 'IN'];
  const [steps, setSteps] = useState([1, 0]);
  const cash = drops.reduce((sum, drop, i) => sum + (steps[i] === 2 ? drop[1] : 0), 0);

  return (
    <>
      <span className="mb-2 block text-sm font-bold text-slate-900">My Deliveries</span>
      <div className="space-y-2">
        {drops.map(([ref, amount], i) => {
          const step = RIDER[steps[i]];
          return (
            <div key={ref} className="rounded-xl border border-slate-200 bg-white p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                  <MapPin size={14} className="text-emerald-700" aria-hidden="true" />
                  {ref}
                </span>
                <span className="text-xs font-bold text-emerald-700">{step.state}</span>
              </div>
              <span className="mt-1 block text-xs text-slate-600">Collect cash: {money(amount, isSaudi)}</span>
              {step.next && (
                <button
                  type="button"
                  onClick={() => setSteps((now) => now.map((s, n) => (n === i ? s + 1 : s)))}
                  className="mt-2 w-full rounded-lg bg-emerald-600 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-700"
                >
                  {step.next}
                </button>
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex justify-between rounded-xl bg-brand-900 px-3 py-3 text-sm font-extrabold text-white" aria-live="polite">
        <span>Cash in hand</span>
        <span>{money(cash, isSaudi)}</span>
      </div>
    </>
  );
}

/** Working example of the waiter and rider screens in a phone frame. */
export default function PosPhoneScreen({ isSaudi = false }) {
  const [who, setWho] = useState('waiter');

  return (
    <div role="group" aria-label="Example of the waiter and rider phone screens" className="card-shadow-emerald w-72 max-w-full rounded-3xl bg-slate-900 p-2 text-left">
      <div className="overflow-hidden rounded-2xl bg-slate-50">
        <div className="flex justify-center bg-emerald-700 pb-3 pt-2.5" aria-hidden="true">
          <span className="h-1.5 w-16 rounded-full bg-emerald-900/50" />
        </div>
        <div className="min-h-96 p-3">
          <PosTabs value={who} onChange={setWho} options={[['waiter', 'Waiter'], ['rider', 'Rider']]} />
          {who === 'waiter' ? <Waiter isSaudi={isSaudi} /> : <Rider isSaudi={isSaudi} />}
        </div>
      </div>
    </div>
  );
}
