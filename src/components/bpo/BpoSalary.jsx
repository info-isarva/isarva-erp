'use client';

import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { SectionHead, useLoop } from '../billsoft/billing/shared';

// One example month: M morning, E evening, N night, L paid leave, - day off.
const MONTH = 'NNNNN--MMMMM--NNLNN--EEEEE--NN';
const EXTRA = { 4: 2, 10: 3, 19: 2, 24: 3 }; // overtime hours by date
const SHIFT_HOURS = 8;
const TALLEST = 12;

const DAYS = [...MONTH].map((code, i) => ({ date: i + 1, code, extra: EXTRA[i + 1] || 0 }));
const count = (codes) => DAYS.filter((d) => codes.includes(d.code)).length;
const WORKED = count('MEN');
const NIGHTS = count('N');
const LEAVE = count('L');
const OVERTIME = DAYS.reduce((sum, d) => sum + d.extra, 0);
const HOURS = WORKED * SHIFT_HOURS + OVERTIME;

const PAY = {
  IN: { money: (n) => `₹${n.toLocaleString('en-IN')}`, salary: 24000, hour: 270, night: 200, fund: 'Provident fund (PF)', rate: 12, base: 12000, baseName: 'basic pay' },
  SA: { money: (n) => `SAR ${n.toLocaleString('en-US')}`, salary: 4800, hour: 40, night: 30, fund: 'GOSI', rate: 9.75, base: 4800, baseName: 'salary' },
};

const LOOKS = {
  M: { word: 'Morning', look: 'bg-amber-400' },
  E: { word: 'Evening', look: 'bg-crm-dark' },
  N: { word: 'Night', look: 'bg-brand-800' },
  X: { word: 'Overtime', look: 'bg-sky-500' },
  L: { word: 'Paid leave', look: 'border border-dashed border-slate-500 bg-white' },
};
const STAY = 3600;
const LAST = 4;

function buildPayslip(country) {
  const { money, salary, hour, night, fund, rate, base, baseName } = PAY[country] || PAY.IN;
  const overtime = OVERTIME * hour;
  const nights = NIGHTS * night;
  const deduction = (base * rate) / 100;
  return {
    money,
    lines: [
      { name: 'Monthly salary', amount: salary, why: `${WORKED} days worked + ${LEAVE} paid leave` },
      { name: 'Overtime', amount: overtime, why: `${OVERTIME} extra hours × ${money(hour)}` },
      { name: 'Night allowance', amount: nights, why: `${NIGHTS} night shifts × ${money(night)}` },
      { name: fund, amount: -deduction, why: `${rate}% of ${money(base)} ${baseName}` },
    ],
  };
}

// Which part of a day's bar earned the open payslip line.
const lit = (line, part, code) => {
  if (line === 0) return part === 'shift';
  if (line === 1) return part === 'extra';
  if (line === 2) return part === 'shift' && code === 'N';
  return true;
};

export default function BpoSalary({ country = 'IN' }) {
  const [stageRef, playing] = useLoop();
  const reduced = useReducedMotion();
  const [line, setLine] = useState(0);
  const [filled, setFilled] = useState(false); // true once every line has been added
  const [pinned, setPinned] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!playing || pinned || hovering) return undefined;
    const timer = setTimeout(() => {
      if (line === LAST - 1) setFilled(true);
      setLine((line + 1) % (LAST + 1));
    }, STAY);
    return () => clearTimeout(timer);
  }, [line, playing, pinned, hovering]);

  const pick = (i) => {
    setPinned(true);
    setFilled(true);
    setLine(i);
  };

  const { money, lines } = buildPayslip(country);
  const isIn = (i) => filled || reduced || i <= line;
  const signed = (n) => (n < 0 ? `− ${money(-n)}` : money(n));
  const total = lines.reduce((sum, l, i) => (isIn(i) ? sum + l.amount : sum), 0);
  const why = line === LAST ? `${WORKED} days, ${HOURS} hours worked` : lines[line].why;

  return (
    <section id="attendance-to-salary" className="section-padding bg-slate-50">
      <div className="site-container">
        <SectionHead
          label="Attendance to Salary"
          title="From Hours Worked to Salary Paid"
          tagline="Attendance, overtime and night shifts go straight into the payslip. Pick a line to see the days behind it."
        />

        <div
          ref={stageRef}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
        >
          <div className="text-left lg:col-span-7">
            <h3>Meera&rsquo;s month</h3>
            <span className="mt-1 block text-lg font-bold tabular-nums text-brand-600 sm:text-2xl" aria-live={pinned ? 'polite' : 'off'}>{why}</span>

            <div className="mt-6 flex h-44 items-end gap-0.5 border-b-2 border-slate-300 sm:h-64 sm:gap-1.5" aria-hidden="true">
              {DAYS.map(({ date, code, extra }) => (
                <div key={date} className="flex h-full min-w-0 flex-1 flex-col justify-end gap-0.5">
                  {code === '-' ? (
                    <span className="mx-auto mb-1.5 h-1 w-1 rounded-full bg-slate-400" />
                  ) : (
                    <>
                      {extra > 0 && (
                        <span
                          className={`rounded-sm transition-opacity duration-500 ${LOOKS.X.look} ${lit(line, 'extra', code) ? '' : 'opacity-20'}`}
                          style={{ height: `${(extra / TALLEST) * 100}%` }}
                        />
                      )}
                      <span
                        className={`rounded-sm transition-opacity duration-500 ${LOOKS[code].look} ${lit(line, 'shift', code) ? '' : 'opacity-20'}`}
                        style={{ height: `${(SHIFT_HOURS / TALLEST) * 100}%` }}
                      />
                    </>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-1.5 flex gap-0.5 text-xs font-medium text-slate-600 sm:gap-1.5" aria-hidden="true">
              {DAYS.map(({ date }) => (
                <span key={date} className="flex min-w-0 flex-1 justify-center whitespace-nowrap">{date % 7 === 1 ? date : ''}</span>
              ))}
            </div>

            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-slate-700">
              {Object.values(LOOKS).map(({ word, look }) => (
                <li key={word} className="flex items-center gap-2">
                  <span className={`h-3 w-3 rounded-sm ${look}`} aria-hidden="true" />
                  {word}
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-auto w-full max-w-md rounded-lg bg-white p-4 text-left card-shadow-emerald sm:p-6 lg:col-span-5 lg:max-w-none">
            <div className="flex items-baseline justify-between gap-3 border-b-2 border-slate-900 px-2 pb-3">
              <h3>Payslip</h3>
              <span className="text-sm text-slate-600">Example</span>
            </div>

            <ul className="py-2">
              {lines.map(({ name, amount }, i) => (
                <li key={name}>
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-pressed={i === line}
                    className={`flex w-full items-center justify-between gap-3 rounded-md px-2 py-3 text-left text-sm transition-colors duration-300 sm:text-base ${i === line ? 'bg-brand-100 font-bold text-slate-900' : 'font-medium text-slate-700 hover:bg-slate-100'}`}
                  >
                    <span>{name}</span>
                    <span className={`whitespace-nowrap tabular-nums transition-opacity duration-500 ${isIn(i) ? '' : 'opacity-0'}`}>{signed(amount)}</span>
                  </button>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => pick(LAST)}
              aria-pressed={line === LAST}
              className={`flex w-full items-center justify-between gap-3 rounded-md px-3 py-3.5 text-left font-bold text-white transition-colors duration-300 ${line === LAST ? 'bg-brand-800' : 'bg-brand-500 hover:bg-brand-600'}`}
            >
              <span className="text-base">Salary to pay</span>
              <span className="whitespace-nowrap text-xl tabular-nums sm:text-2xl">{money(total)}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
