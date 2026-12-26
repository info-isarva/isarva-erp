'use client';

import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Bike, ChefHat, ConciergeBell, ShieldCheck, Wallet } from 'lucide-react';
import { useLoop } from '../billsoft/billing/shared';

// Minutes are counted from 4 pm. The example runs until 9 pm on a scale that ends at 10 pm.
const NOW = 300;
export const SCALE = 360;
export const TEAM = [
  { role: 'Manager', icon: ShieldCheck, from: 0, rest: [180, 210], colour: 'bg-brand-600' },
  { role: 'Kitchen', icon: ChefHat, from: 10, rest: [150, 175], colour: 'bg-crm-dark' },
  { role: 'Cashier', icon: Wallet, from: 60, rest: null, colour: 'bg-sky-700' },
  { role: 'Waiter', icon: ConciergeBell, from: 65, rest: [285, 315], colour: 'bg-amber-400' },
  { role: 'Rider', icon: Bike, from: 120, rest: null, colour: 'bg-violet-600' },
];
export const NAMES = {
  IN: ['Asha', 'Imran', 'Ravi', 'Meena', 'Suresh'],
  SA: ['Khalid', 'Yusuf', 'Omar', 'Layla', 'Bilal'],
};

const clock = (m) => `${4 + Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')} pm`;
const place = (from, to) => ({ left: `${(from / SCALE) * 100}%`, width: `${((to - from) / SCALE) * 100}%` });

function statusOf({ from, rest }, now) {
  if (now < from) return 'Not in yet';
  if (rest && now >= rest[0] && now < rest[1]) return 'On a break';
  return `In since ${clock(from)}`;
}

export default function StaffTonight({ country = 'IN' }) {
  const [ref, playing] = useLoop();
  const reduced = useReducedMotion();
  const [tick, setTick] = useState(0);
  const now = reduced ? NOW : tick;

  useEffect(() => {
    if (!playing || tick >= NOW) return undefined;
    const timer = setTimeout(() => setTick((t) => Math.min(t + 5, NOW)), 110);
    return () => clearTimeout(timer);
  }, [playing, tick]);

  const names = NAMES[country] || NAMES.IN;
  const statuses = TEAM.map((person) => statusOf(person, now));
  const working = statuses.filter((s) => s.startsWith('In')).length;

  return (
    <div ref={ref} className="text-left">
      <h3>See who is working right now</h3>
      <p className="mt-2">Staff type a 4-digit PIN to start, take a break and finish.</p>

      <div className="mt-5 flex items-baseline justify-between gap-3 border-b-2 border-brand-600 pb-2 font-bold text-slate-900">
        <span className="text-xl tabular-nums sm:text-2xl">{clock(now)}</span>
        <span className="text-sm sm:text-base">{working} of {TEAM.length} working</span>
      </div>

      <ul>
        {TEAM.map((person, i) => {
          const { role, icon: Icon, from, rest, colour } = person;
          const isIn = now > from;
          return (
            <li key={role} className="border-b border-brand-200 py-3.5">
              <span className="flex items-center gap-2.5 text-sm sm:text-base">
                <Icon size={18} className="shrink-0 text-slate-700" aria-hidden="true" />
                <span className="font-bold text-slate-900">{names[i]}</span>
                <span className="flex-1 text-slate-600">{role}</span>
                <span className={`whitespace-nowrap text-sm tabular-nums ${statuses[i].startsWith('In') ? 'font-semibold text-brand-700' : 'text-slate-600'}`}>{statuses[i]}</span>
              </span>
              <span className="relative mt-2 block h-3 rounded-full bg-white" aria-hidden="true">
                {isIn && <span className={`absolute inset-y-0 rounded-full ${colour}`} style={place(from, now)} />}
                {rest && now > rest[0] && <span className="absolute inset-y-0 border-x-2 border-brand-50 bg-slate-300" style={place(rest[0], Math.min(rest[1], now))} />}
              </span>
            </li>
          );
        })}
      </ul>
      <span className="mt-2 flex justify-between text-xs text-slate-600 sm:text-sm" aria-hidden="true">
        {['4 pm', '6 pm', '8 pm', '10 pm'].map((hour) => <span key={hour}>{hour}</span>)}
      </span>
      <span className="mt-2 flex items-center gap-2 text-sm text-slate-600">
        <span className="h-3 w-5 rounded-sm bg-slate-300" aria-hidden="true" /> Break
        <span className="ml-auto">An example evening</span>
      </span>
    </div>
  );
}
