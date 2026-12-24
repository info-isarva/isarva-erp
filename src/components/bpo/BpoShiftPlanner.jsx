'use client';

import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { SectionHead, useBeats } from '../billsoft/billing/shared';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const THU = 3;
const NEEDED = 2; // people needed on every night shift

// M morning, E evening, N night, - day off. An example week.
const ROTA = [
  { name: 'Asha', week: 'MMMMM--' },
  { name: 'Dev', week: '--MMMMM' },
  { name: 'Ravi', week: 'EEE--EE' },
  { name: 'Sana', week: '--EEEEE' },
  { name: 'Priya', week: 'NNNNN--' },
  { name: 'Kiran', week: '--NNNNN' },
  { name: 'Meera', week: 'NN---NN' },
];

const CELLS = {
  M: { word: 'Morning', look: 'bg-amber-300 text-slate-900' },
  E: { word: 'Evening', look: 'bg-crm-dark text-white' },
  N: { word: 'Night', look: 'bg-brand-800 text-white' },
  L: { word: 'Leave', look: 'border-2 border-dashed border-rose-600 bg-white text-rose-700' },
  '-': { word: 'Off', look: 'bg-slate-100 text-slate-600' },
};

const OPTIONS = [
  { name: 'Meera', note: 'Day off' },
  { name: 'Ravi', note: 'Day off' },
  { name: 'Sana', note: 'On evening', busy: true },
];

const STEPS = [
  { title: 'Plan the week', text: 'Put each person on morning, evening or night, and rotate them from week to week.' },
  { title: 'Approve leave', text: 'Priya asks for Thursday off. The rota shows at once that the night shift is one person short.' },
  { title: 'Fill the gap', text: 'Pick someone who is free. Their extra night counts towards their night allowance.' },
];
const BEATS = [[], [1800], [2600]];
const STAY = [4500, 6500, 7500];

const nightsOf = (week) => week.filter((code) => code === 'N').length;

export default function BpoShiftPlanner() {
  const [step, setStep] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [choice, setChoice] = useState(null);
  const [stageRef, phase, playing] = useBeats(step, BEATS);

  useEffect(() => {
    if (!playing || pinned || hovering) return undefined;
    const timer = setTimeout(() => {
      setChoice(null);
      setStep((s) => (s + 1) % STEPS.length);
    }, STAY[step]);
    return () => clearTimeout(timer);
  }, [step, playing, pinned, hovering]);

  const openStep = (i) => {
    setPinned(true);
    setChoice(null);
    setStep(i);
  };
  const pickCover = (name) => {
    setPinned(true);
    setChoice(name);
  };

  const onLeave = step === 2 || (step === 1 && phase >= 1);
  const cover = step === 2 ? choice || (phase >= 1 ? OPTIONS[0].name : null) : null;

  const rota = ROTA.map(({ name, week }) => ({
    name,
    week: [...week].map((code, d) => {
      if (d !== THU) return code;
      if (name === 'Priya' && onLeave) return 'L';
      return name === cover ? 'N' : code;
    }),
  }));
  const nights = DAYS.map((_, d) => rota.filter((p) => p.week[d] === 'N').length);
  const coverNights = cover ? nightsOf(rota.find((p) => p.name === cover).week) : 0;

  return (
    <section id="shift-planner" className="section-padding bg-white">
      <div className="site-container">
        <SectionHead
          label="Shift Planner"
          title="See Every Gap Before the Shift Starts"
          tagline="Plan the week, approve leave and move people around without leaving a shift short."
        />

        <div
          ref={stageRef}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="text-left lg:col-span-4">
            <ol className="grid grid-cols-3 lg:block">
              {STEPS.map(({ title, text }, i) => {
                const active = i === step;
                return (
                  <li key={title}>
                    <button
                      type="button"
                      onClick={() => openStep(i)}
                      aria-current={active ? 'step' : undefined}
                      className={`block h-full w-full border-b-4 px-1 py-3 text-left transition-colors duration-300 sm:px-3 lg:border-b-0 lg:border-l-4 lg:py-4 lg:pl-5 ${active ? 'border-brand-500' : 'border-slate-200 hover:border-slate-400'}`}
                    >
                      <h3>{title}</h3>
                      <p className="mt-1 hidden lg:block">{text}</p>
                    </button>
                  </li>
                );
              })}
            </ol>
            {/* Below lg the texts share one spot, so the rota under them never jumps. */}
            <div className="mt-4 grid px-1 sm:px-3 lg:hidden">
              {STEPS.map(({ title, text }, i) => (
                <p key={title} aria-hidden={i !== step} className={`col-start-1 row-start-1 transition-opacity duration-300 ${i === step ? '' : 'opacity-0'}`}>{text}</p>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white card-shadow-emerald lg:col-span-8">
            <div className="p-2 sm:p-5">
              <table className="w-full table-fixed border-separate border-spacing-0.5 text-center text-xs sm:border-spacing-1 sm:text-sm">
                <caption className="sr-only">Example weekly rota for seven people, with the number of people on each night shift.</caption>
                <thead>
                  <tr>
                    <th scope="col" className="w-12 sm:w-20"><span className="sr-only">Name</span></th>
                    {DAYS.map((day, d) => (
                      <th key={day} scope="col" className={`pb-1 font-semibold ${d === THU && step > 0 ? 'text-slate-900' : 'text-slate-600'}`}>{day}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rota.map(({ name, week }) => (
                    <tr key={name}>
                      <th scope="row" className="text-left font-semibold text-slate-800">{name}</th>
                      {week.map((code, d) => {
                        const { word, look } = CELLS[code];
                        return (
                          <td key={DAYS[d]} className={`h-9 rounded-md font-semibold transition-colors duration-500 sm:h-10 ${look}`}>
                            <span className="sm:hidden" aria-hidden="true">{code === '-' ? '–' : code}</span>
                            <span className="sr-only sm:not-sr-only sm:text-xs">{word}</span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <th scope="row" className="pt-2 text-left font-semibold text-slate-800">Night cover</th>
                    {nights.map((count, d) => (
                      <td key={DAYS[d]} className="pt-2">
                        <span className={`block rounded-md py-1.5 font-bold tabular-nums transition-colors duration-500 ${count < NEEDED ? 'bg-rose-600 text-white' : 'text-brand-600'}`}>
                          {count}/{NEEDED}
                        </span>
                      </td>
                    ))}
                  </tr>
                </tfoot>
              </table>
            </div>

            <div className="flex min-h-40 items-center border-t border-slate-200 bg-slate-50 px-4 py-4 text-left sm:min-h-32 sm:px-6">
              {step === 0 && (
                <div>
                  <span className="mb-2.5 block text-sm text-slate-600">An example week</span>
                  <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-slate-700">
                    {['M', 'E', 'N', '-'].map((code) => (
                      <li key={code} className="flex items-center gap-2">
                        <span className={`flex h-6 w-6 items-center justify-center rounded-md text-xs font-bold ${CELLS[code].look}`} aria-hidden="true">{code === '-' ? '–' : code}</span>
                        {CELLS[code].word}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {step === 1 && (
                <div className="flex w-full flex-wrap items-center justify-between gap-3">
                  <span>
                    <span className="block text-base font-bold text-slate-900">Priya: leave on Thursday</span>
                    <span className={`block text-sm ${onLeave ? 'font-semibold text-rose-700' : 'text-slate-600'}`}>
                      {onLeave ? 'Thursday night is one person short' : 'Waiting for the manager'}
                    </span>
                  </span>
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors duration-300 ${onLeave ? 'border-brand-500 bg-brand-500 text-white' : 'border-slate-300 bg-white text-slate-700'}`}>
                    {onLeave && <Check size={15} aria-hidden="true" />}
                    {onLeave ? 'Approved' : 'Pending'}
                  </span>
                </div>
              )}

              {step === 2 && (
                <div className="w-full">
                  <span className="block text-sm font-semibold text-slate-900" aria-live={choice ? 'polite' : 'off'}>
                    {cover
                      ? `${cover} covers Thursday night: ${coverNights} ${coverNights === 1 ? 'night' : 'nights'} this week`
                      : 'Who can cover Thursday night?'}
                  </span>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {OPTIONS.map(({ name, note, busy }) => {
                      const chosen = name === cover;
                      return (
                        <button
                          key={name}
                          type="button"
                          disabled={busy}
                          aria-pressed={chosen}
                          onClick={() => pickCover(name)}
                          className={`rounded-lg border px-2.5 py-2 text-left transition-colors duration-300 sm:px-3 ${chosen ? 'border-brand-500 bg-brand-100' : 'border-slate-300 bg-white'} ${busy ? 'cursor-not-allowed border-dashed' : 'hover:border-brand-500'}`}
                        >
                          <span className={`block text-sm font-bold ${busy ? 'text-slate-500' : 'text-slate-900'}`}>{name}</span>
                          <span className="block text-xs text-slate-600">{note}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
