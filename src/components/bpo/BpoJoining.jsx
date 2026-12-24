'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Minus } from 'lucide-react';
import { SectionHead, useBeats } from '../billsoft/billing/shared';

const SHIFTS = [
  { name: 'Morning shift, 6 am', look: 'bg-amber-300 text-slate-900' },
  { name: 'Evening shift, 2 pm', look: 'bg-crm-dark text-white' },
  { name: 'Night shift, 10 pm', look: 'bg-brand-800 text-white' },
];

const stepsFor = (country) => [
  { done: 'Offer accepted', waiting: 'Waiting for the offer reply' },
  { done: country === 'SA' ? 'Iqama and passport checked' : 'Aadhaar and PAN checked', waiting: 'Waiting for ID documents' },
  { done: 'Laptop and headset given', waiting: 'Waiting for a laptop and headset' },
  { done: 'First shift set', waiting: 'Waiting for a shift' },
];
const ALL = 4;

// An example batch. `at` is how many of the four steps each person ends on.
const NAMES = [
  'Anita', 'Bilal', 'Chitra', 'Daniel', 'Esha', 'Faisal', 'Gopal', 'Hana', 'Irfan', 'Jaya', 'Kabir', 'Latha',
  'Mohan', 'Nadia', 'Omar', 'Pooja', 'Rahul', 'Salma', 'Fatima', 'Arun', 'Leela', 'Tariq', 'Usha', 'Vikram',
];
const UNFINISHED = { 20: 1, 21: 2, 22: 3 };
const BATCH = NAMES.map((name, i) => ({ name, at: UNFINISHED[i] ?? ALL, shift: SHIFTS[i % 3] }));

// The badges that complete themselves, one after another. The last one stops at the ID documents.
const QUEUE = [18, 19, 20];
const BEATS = [[900, 1800, 2700, 3600], [900, 1800, 2700, 3600], [900]];
const STAY = [6000, 6000, 6000];

export default function BpoJoining({ country = 'IN' }) {
  const [turn, setTurn] = useState(0);
  const [picked, setPicked] = useState(null);
  const [hovering, setHovering] = useState(false);
  const [stageRef, phase, playing] = useBeats(turn, BEATS);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!playing || picked !== null || hovering) return undefined;
    const timer = setTimeout(() => setTurn((t) => (t + 1) % QUEUE.length), STAY[turn]);
    return () => clearTimeout(timer);
  }, [turn, playing, picked, hovering]);

  const progressOf = (i) => {
    const q = QUEUE.indexOf(i);
    if (picked !== null || reduced || q === -1 || q < turn) return BATCH[i].at;
    return q === turn ? Math.min(phase, BATCH[i].at) : 0;
  };

  const steps = stepsFor(country);
  const shown = picked ?? QUEUE[turn];
  const person = BATCH[shown];
  const progress = progressOf(shown);
  const isReady = progress === ALL;
  const readyCount = BATCH.filter((_, i) => progressOf(i) === ALL).length;

  return (
    <section id="joining" className="section-padding bg-white">
      <div className="site-container">
        <SectionHead
          label="New Joiners"
          title="Get a New Batch Ready for the Floor"
          tagline="Offer, documents, equipment and first shift on one record, so you know who can start."
        />

        <div
          ref={stageRef}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-x-14"
        >
          {/* The names come first in the page, so on a phone the badge opens right under them. */}
          <div className="text-left lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:self-end">
            <h3>
              <span className="tabular-nums">{readyCount}</span> of {BATCH.length} ready to start
            </h3>
            <p className="mt-1">Choose anyone in the batch to see their badge.</p>

            <div className="mt-5 grid grid-cols-8 gap-1.5 sm:grid-cols-12 sm:gap-2.5 lg:grid-cols-8">
              {BATCH.map(({ name }, i) => {
                const ready = progressOf(i) === ALL;
                const open = i === shown;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setPicked(i)}
                    aria-pressed={open}
                    aria-label={`${name}, ${ready ? 'ready' : 'not ready yet'}`}
                    className={`flex h-9 min-w-0 items-center justify-center rounded-lg text-sm font-bold transition-colors duration-500 sm:h-12 lg:h-14 ${ready ? 'bg-brand-500 text-white hover:bg-brand-600' : 'border-2 border-dashed border-amber-600 bg-amber-50 text-amber-900 hover:bg-amber-100'} ${open ? 'ring-2 ring-slate-900 ring-offset-2' : ''}`}
                  >
                    <span className="lg:hidden" aria-hidden="true">{name[0]}</span>
                    <span className="hidden lg:inline" aria-hidden="true">{name}</span>
                  </button>
                );
              })}
            </div>

            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-slate-700">
              <li className="flex items-center gap-2"><span className="h-3.5 w-3.5 rounded bg-brand-500" aria-hidden="true" />Ready</li>
              <li className="flex items-center gap-2"><span className="h-3.5 w-3.5 rounded border-2 border-dashed border-amber-600 bg-amber-50" aria-hidden="true" />Something missing</li>
              <li className="text-slate-600">Example batch</li>
            </ul>
          </div>

          <div className="overflow-hidden px-4 pb-8 lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <motion.div
              key={shown}
              initial={{ opacity: 0, y: -48, rotate: -5 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 110, damping: 11 }}
              style={{ transformOrigin: '50% 0%' }}
              className="mx-auto w-full max-w-xs"
            >
              <div className="mx-auto h-12 w-5 bg-brand-500" aria-hidden="true" />
              <div className="mx-auto -mb-2 h-5 w-9 rounded-md border-4 border-slate-400 bg-white" aria-hidden="true" />
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-left card-shadow-emerald">
                <div className="flex items-center gap-4 px-5 pb-4 pt-6">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-brand-100 font-heading text-3xl font-bold text-brand-700" aria-hidden="true">
                    {person.name[0]}
                  </span>
                  <span>
                    <h3>{person.name}</h3>
                    <span className="block text-sm text-slate-600">Customer support</span>
                  </span>
                </div>
                <ul className="space-y-2.5 border-t border-slate-200 px-5 py-4">
                  {steps.map(({ done }, i) => {
                    const ok = i < progress;
                    return (
                      <li key={done} className={`flex items-center gap-3 text-sm transition-colors duration-300 ${ok ? 'font-semibold text-slate-900' : 'text-slate-500'}`}>
                        <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${ok ? 'bg-brand-500 text-white' : 'bg-slate-200 text-slate-500'}`} aria-hidden="true">
                          {ok ? <Check size={14} strokeWidth={3} /> : <Minus size={14} />}
                        </span>
                        {done}
                        <span className="sr-only">{ok ? '(done)' : '(not yet)'}</span>
                      </li>
                    );
                  })}
                </ul>
                <div className={`px-5 py-3.5 text-sm font-bold transition-colors duration-500 ${isReady ? person.shift.look : 'bg-slate-100 text-slate-700'}`} aria-live={picked !== null ? 'polite' : 'off'}>
                  {isReady ? person.shift.name : steps[progress].waiting}
                </div>
              </div>
            </motion.div>
          </div>

          <div className="border-t border-slate-200 pt-6 text-left lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:self-start">
            <h3>And when people leave</h3>
            <p className="mt-1 max-w-xl">Staff turnover reports show how many people are leaving and how long they stay, so you know when to hire the next batch.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
