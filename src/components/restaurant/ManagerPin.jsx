'use client';

import React, { useState } from 'react';
import { Check, Delete } from 'lucide-react';
import { useBeats } from '../billsoft/billing/shared';

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
// Four taps, then the approval.
const BEATS = [[2200, 2700, 3200, 3700, 4500]];
const EXAMPLE = {
  IN: { dish: 'paneer tikka', cashier: 'Ravi', manager: 'Asha' },
  SA: { dish: 'mixed grill', cashier: 'Omar', manager: 'Khalid' },
};

export default function ManagerPin({ country = 'IN' }) {
  const [ref, phase] = useBeats(0, BEATS);
  const [typed, setTyped] = useState(null); // null while the demo types by itself
  const { dish, cashier, manager } = EXAMPLE[country] || EXAMPLE.IN;

  const count = typed ?? Math.min(phase, 4);
  const approved = typed === null ? phase >= 5 : typed === 4;
  const press = () => setTyped((n) => Math.min((n ?? 0) + 1, 4));

  const key = 'flex h-11 items-center justify-center rounded-lg bg-brand-100 text-lg font-bold text-slate-900 transition-colors hover:bg-brand-200 active:bg-brand-300 sm:h-12';

  return (
    <div ref={ref} className="text-left">
      <h3>Nothing is cancelled quietly</h3>
      <p className="mt-2">A cancelled dish or a discount needs a reason and a manager.</p>

      <div className="mx-auto mt-5 max-w-sm rounded-2xl bg-white p-5 text-slate-900 card-shadow-emerald lg:mx-0 lg:max-w-none">
        <span className="block text-lg font-bold">Cancel 1 {dish}?</span>
        <span className="mt-1 block text-sm text-slate-600">Table 7, asked by {cashier}</span>
        <span className="mt-3 block border-t border-slate-200 pt-3 text-sm text-slate-600">Reason: <span className="font-semibold text-slate-900">Ordered by mistake</span></span>

        <div className="mt-4 grid">
          <div className={`col-start-1 row-start-1 transition-opacity duration-300 ${approved ? 'invisible opacity-0' : ''}`}>
            <span className="flex items-center justify-between gap-3">
              <span className="text-sm font-bold">Manager PIN</span>
              <span className="flex gap-3" role="img" aria-label={`${count} of 4 digits entered`}>
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className={`h-3.5 w-3.5 rounded-full border-2 border-amber-500 transition-colors duration-150 ${i < count ? 'bg-amber-500' : ''}`} />
                ))}
              </span>
            </span>
            <span className="mt-4 grid grid-cols-3 gap-2">
              {KEYS.map((digit) => (
                <button key={digit} type="button" onClick={press} className={key}>{digit}</button>
              ))}
              <span />
              <button type="button" onClick={press} className={key}>0</button>
              <button type="button" onClick={() => setTyped((n) => Math.max((n ?? 0) - 1, 0))} aria-label="Delete last digit" className={key}>
                <Delete size={20} aria-hidden="true" />
              </button>
            </span>
          </div>

          <div className={`col-start-1 row-start-1 flex flex-col items-center justify-center text-center transition-opacity duration-300 ${approved ? '' : 'invisible opacity-0'}`} aria-live={typed === null ? 'off' : 'polite'}>
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 text-white"><Check size={30} strokeWidth={3} aria-hidden="true" /></span>
            <span className="mt-3 text-lg font-bold">Approved by {manager}</span>
            <span className="mt-1 text-sm text-slate-600">Saved in the log with the reason</span>
            <button type="button" onClick={() => setTyped(0)} className="mt-5 rounded-full border-2 border-brand-600 px-5 py-2.5 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-600 hover:text-white">
              Try the keypad
            </button>
          </div>
        </div>
      </div>
      <span className="mt-3 block text-center text-sm text-slate-600 lg:text-left">An example. Any four digits will do here.</span>
    </div>
  );
}
