'use client';

import React, { useEffect, useState } from 'react';
import { Banknote, CalendarCheck, CalendarDays, Check, FileText, Lock, MapPin, Moon, Plus, Printer, Receipt, RotateCw, Sun, Sunset } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { money } from '../pos/PosScreenParts';

const TEAM = {
  IN: ['Asha', 'Ravi', 'Neha'],
  SA: ['Noura', 'Khalid', 'Fahad'],
};
const teamOf = (isSaudi) => TEAM[isSaudi ? 'SA' : 'IN'];

/* 01: an employee folder that fills up with documents */

const PAPERS = {
  IN: ['Offer letter', 'Aadhaar', 'PAN card', 'Passport'],
  SA: ['Offer letter', 'Passport', 'Visa', 'Iqama'],
};
const PAPER_COLORS = ['bg-amber-200', 'bg-sky-200', 'bg-emerald-200', 'bg-rose-200'];

export function StaffFolder({ isSaudi }) {
  const [filed, setFiled] = useState([true, true, true, false]);
  const papers = PAPERS[isSaudi ? 'SA' : 'IN'];
  const count = filed.filter(Boolean).length;
  const full = count === papers.length;
  const toggle = (index) => setFiled(filed.map((value, i) => (i === index ? !value : value)));

  return (
    <div role="group" aria-label="Employee folder with joining documents" className="mx-auto w-full max-w-md">
      <div className="relative h-80 overflow-hidden">
        <div className="absolute left-0 top-0 h-12 w-32 rounded-t-2xl bg-violet-400" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 top-6 rounded-2xl rounded-tl-none bg-violet-400" aria-hidden="true" />
        {papers.map((name, i) => (
          <div
            key={name}
            aria-hidden="true"
            style={{ top: `${36 + i * 34}px`, transform: filed[i] ? 'none' : 'translateY(180px)' }}
            className={`absolute inset-x-5 flex h-36 items-start justify-between rounded-t-lg px-4 pt-2 text-sm font-bold text-slate-900 transition-transform duration-700 ease-out motion-reduce:transition-none sm:inset-x-8 ${PAPER_COLORS[i]}`}
          >
            {name}
            <Check size={16} strokeWidth={3} className="text-emerald-800" />
          </div>
        ))}
        <div className="absolute inset-x-0 bottom-0 flex h-36 flex-col justify-center rounded-2xl bg-violet-600 px-6 text-left text-white" aria-live="polite">
          <span className="text-2xl font-extrabold sm:text-3xl">{teamOf(isSaudi)[0]}&apos;s folder</span>
          <span className="mt-1 text-sm">{full ? 'All documents are in' : `${count} of ${papers.length} documents are in`}</span>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {papers.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={filed[i]}
            onClick={() => toggle(i)}
            className={`flex items-center justify-center gap-2 rounded-full border-2 px-2 py-2.5 text-sm font-bold transition-colors ${filed[i] ? 'border-violet-200 bg-violet-50 text-violet-800 hover:border-violet-400' : 'border-violet-700 bg-violet-700 text-white hover:bg-violet-800'}`}
          >
            {filed[i] ? <Check size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
            {filed[i] ? name : `Add ${name}`}
          </button>
        ))}
      </div>
    </div>
  );
}

/* 02: a street map with the check-in area drawn around the office */

const SPOTS = [
  { name: 'At the office', x: 44, y: 34, inside: true, note: 'Checked in at 9:02 AM' },
  { name: 'At the gate', x: 64, y: 54, inside: true, note: 'Checked in at 8:58 AM' },
  { name: 'Down the road', x: 86, y: 76, inside: false, note: 'Outside the area, no check-in' },
];

export function CheckInMap({ isSaudi }) {
  const [active, setActive] = useState(0);
  const spot = SPOTS[active];

  return (
    <div role="group" aria-label="Map showing where staff can check in" className="mx-auto w-full max-w-md">
      <div className="card-shadow-purple relative aspect-square overflow-hidden rounded-3xl">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <rect width="100" height="100" fill="#dcfce7" />
          <path d="M0 88 C 20 80, 24 100, 40 100 L 0 100 Z" fill="#7dd3fc" />
          <g fill="#e2e8f0">
            <rect x="4" y="4" width="14" height="12" /><rect x="4" y="22" width="14" height="22" />
            <rect x="76" y="4" width="20" height="14" /><rect x="80" y="24" width="16" height="22" />
            <rect x="32" y="74" width="18" height="12" /><rect x="58" y="86" width="14" height="10" />
          </g>
          <g stroke="#ffffff" strokeWidth="6" fill="none">
            <path d="M24 0 V 70 L 44 100" /><path d="M0 66 H 100" /><path d="M72 0 V 66 L 96 100" />
          </g>
        </svg>
        <div className="absolute left-1/2 top-1/3 aspect-square w-3/5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-dashed border-violet-600 bg-violet-500/20" aria-hidden="true" />
        <div className="absolute left-1/2 top-1/3 -translate-x-1/2 text-center" aria-hidden="true">
          <span className="mx-auto grid w-16 grid-cols-3 gap-1 rounded-t-md bg-violet-700 p-2">
            {[0, 1, 2, 3, 4, 5].map((pane) => <span key={pane} className="h-2.5 bg-violet-200" />)}
          </span>
          <span className="block bg-violet-900 px-2 py-0.5 text-xs font-bold text-white">Office</span>
        </div>
        <div
          style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-full transition-all duration-700 ease-out motion-reduce:transition-none"
          aria-hidden="true"
        >
          <MapPin size={52} strokeWidth={1.5} className={`fill-current ${spot.inside ? 'text-emerald-700' : 'text-rose-600'}`} />
          <span className="absolute left-1/2 top-2.5 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full bg-white text-xs font-extrabold text-slate-900">{teamOf(isSaudi)[1][0]}</span>
        </div>
        <div className={`absolute bottom-3 left-3 rounded-2xl px-4 py-2.5 text-left text-white ${spot.inside ? 'bg-emerald-700' : 'bg-rose-600'}`} aria-live="polite">
          <span className="block text-sm font-extrabold">{teamOf(isSaudi)[1]}</span>
          <span className="block text-xs">{spot.note}</span>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {SPOTS.map(({ name }, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`rounded-2xl border-2 px-1 py-2.5 text-xs font-bold transition-colors sm:text-sm ${i === active ? 'border-violet-700 bg-violet-700 text-white' : 'border-violet-200 bg-white text-slate-800 hover:border-violet-500'}`}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

/* 03: a payroll machine that prints the salary line by line. Example salaries:
   India: PF is 12% of basic; TDS is the new-regime tax on 18 lakh a year. Saudi: GOSI is 9.75% of basic + housing. */

const SALARY = {
  IN: [['Basic', 75000], ['HRA', 37500], ['Allowances', 37500], ['PF', -9000], ['Professional tax', -200], ['TDS', -12567]],
  SA: [['Basic', 10000], ['Housing', 2500], ['Transport', 1000], ['GOSI', -1219]],
};

export function PayrollPrinter({ isSaudi }) {
  const lines = SALARY[isSaudi ? 'SA' : 'IN'];
  const reduced = useReducedMotion();
  const [printed, setPrinted] = useState(9);
  const shown = lines.slice(0, printed);
  const total = shown.reduce((sum, [, amount]) => sum + amount, 0);
  const done = printed >= lines.length;

  useEffect(() => {
    if (done) return undefined;
    const timer = setTimeout(() => setPrinted(printed + 1), 550);
    return () => clearTimeout(timer);
  }, [printed, done]);

  return (
    <div role="group" aria-label="Payroll machine printing a salary" className="mx-auto w-full max-w-sm">
      <div className="flex h-64 items-end px-8 sm:px-10">
        <div className="w-full overflow-hidden bg-white px-4 transition-all duration-500 ease-out motion-reduce:transition-none" style={{ height: `${shown.length * 40}px` }}>
          {shown.map(([name, amount]) => (
            <div key={name} className="flex h-10 items-center justify-between gap-2 border-b border-dashed border-slate-300 text-sm">
              <span className="text-slate-700">{name}</span>
              <span className={`font-bold ${amount < 0 ? 'text-rose-700' : 'text-slate-900'}`}>{amount < 0 ? `- ${money(-amount, isSaudi)}` : money(amount, isSaudi)}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="card-shadow-purple relative rounded-3xl bg-violet-600 px-5 pb-6 pt-7 sm:px-7">
        <span className="absolute inset-x-6 top-0 h-2.5 rounded-b-lg bg-violet-900 sm:inset-x-8" aria-hidden="true" />
        <div className="rounded-xl bg-emerald-100 px-4 py-3 text-right" aria-live={done ? 'polite' : 'off'}>
          <span className="block text-xs font-semibold text-emerald-900">{done ? 'Take-home salary' : 'Adding up'}</span>
          <span className="block text-3xl font-extrabold text-emerald-950 sm:text-4xl">{money(total, isSaudi)}</span>
        </div>
        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-left text-xs font-semibold text-white">
            <Banknote size={20} className="shrink-0" aria-hidden="true" />
            {isSaudi ? 'WPS bank file' : 'NEFT bank file'}
          </span>
          <button type="button" disabled={!done} onClick={() => setPrinted(reduced ? lines.length : 0)} className="flex shrink-0 items-center gap-2 rounded-full bg-amber-300 px-5 py-3 text-sm font-extrabold text-slate-900 transition-colors hover:bg-amber-200 disabled:opacity-70">
            <Printer size={18} aria-hidden="true" />
            Run Payroll
          </button>
        </div>
      </div>
    </div>
  );
}

/* 04: morning, evening and night skies; the team moves one shift along each week */

const SHIFTS = [
  { name: 'Morning', time: '6 AM to 2 PM', Icon: Sun, sky: 'bg-sky-200 text-slate-900', icon: 'fill-amber-400 text-amber-500' },
  { name: 'Evening', time: '2 PM to 10 PM', Icon: Sunset, sky: 'bg-orange-300 text-slate-900', icon: 'text-orange-800' },
  { name: 'Night', time: '10 PM to 6 AM', Icon: Moon, sky: 'bg-indigo-600 text-white', icon: 'fill-amber-200 text-amber-200' },
];
const PERSON_COLORS = ['bg-emerald-700', 'bg-rose-600', 'bg-violet-700'];

export function ShiftSkies({ isSaudi }) {
  const [week, setWeek] = useState(0);
  const team = teamOf(isSaudi);

  return (
    <div role="group" aria-label="Morning, evening and night shifts changing each week" className="mx-auto w-full max-w-md">
      <div className="relative h-96 overflow-hidden rounded-3xl">
        {SHIFTS.map(({ name, time, Icon, sky, icon }) => (
          <div key={name} className={`flex h-1/3 items-center gap-3 px-4 text-left sm:gap-5 sm:px-6 ${sky}`}>
            <Icon size={44} strokeWidth={1.5} className={`shrink-0 ${icon}`} aria-hidden="true" />
            <span>
              <span className="block text-lg font-extrabold sm:text-xl">{name}</span>
              <span className="block text-xs font-semibold sm:text-sm">{time}</span>
              {name === 'Night' && <span className="block text-xs text-indigo-100">+ night allowance</span>}
            </span>
          </div>
        ))}
        {team.map((name, i) => (
          <div
            key={name}
            style={{ top: `${((i + week) % 3) * 33.333}%` }}
            className="absolute right-4 flex h-1/3 w-16 flex-col items-center justify-center gap-1 transition-all duration-700 ease-out motion-reduce:transition-none sm:right-8"
          >
            <span className={`flex h-12 w-12 items-center justify-center rounded-full border-4 border-white text-lg font-extrabold text-white ${PERSON_COLORS[i]}`} aria-hidden="true">{name[0]}</span>
            <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-slate-900">{name}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-lg font-extrabold text-slate-900" aria-live="polite">Week {week + 1}</span>
        <button type="button" onClick={() => setWeek((week + 1) % 3)} className="flex items-center gap-2 rounded-full bg-violet-700 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-violet-800">
          <RotateCw size={16} aria-hidden="true" />
          {week === 2 ? 'Back to Week 1' : 'Next Week'}
        </button>
      </div>
    </div>
  );
}

/* 05: a self-service machine; pick a request and it drops into the tray */

const REQUESTS = [
  { name: 'Payslip', Icon: FileText, color: 'bg-sky-200 text-sky-900', title: 'March payslip.pdf', note: 'Opens with a password', Mark: Lock },
  { name: 'Leave', Icon: CalendarDays, color: 'bg-amber-200 text-amber-900', title: 'Leave for 12 March', note: 'Approved by the manager', Mark: Check },
  { name: 'Expense', Icon: Receipt, color: 'bg-rose-200 text-rose-900', title: 'Taxi receipt', note: 'Photo sent for approval', Mark: Check },
  { name: 'Attendance', Icon: CalendarCheck, color: 'bg-emerald-200 text-emerald-900', title: '22 days present', note: 'This month so far', Mark: Check },
];

export function SelfServiceMachine() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const { title, note, Mark, color } = REQUESTS[active];

  return (
    <div role="group" aria-label="Self-service machine for staff requests" className="mx-auto w-full max-w-sm">
      <div className="card-shadow-purple rounded-3xl bg-violet-600 p-4 sm:p-5">
        <span className="block pb-3 text-center text-lg font-extrabold text-white">Staff Self-Service</span>
        <div className="grid grid-cols-2 gap-x-3 rounded-2xl bg-violet-50 px-3 pt-4">
          {REQUESTS.map(({ name, Icon, color: tint }, i) => (
            <button key={name} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className="group mb-4 flex flex-col items-center">
              <span className={`flex h-20 w-16 items-center justify-center rounded-t-lg transition-transform ${tint} ${i === active ? '-translate-y-1' : 'group-hover:-translate-y-1'}`}>
                <Icon size={32} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className={`w-full rounded-md py-1.5 text-xs font-bold sm:text-sm ${i === active ? 'bg-amber-300 text-slate-900' : 'bg-violet-200 text-violet-950'}`}>{name}</span>
            </button>
          ))}
        </div>
        <div className="mt-4 h-24 overflow-hidden rounded-2xl bg-violet-900 px-4 pt-4" aria-live="polite">
          <motion.div
            key={active}
            initial={reduced ? false : { y: -90 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`flex h-24 items-start gap-3 rounded-t-lg px-4 pt-3 text-left ${color}`}
          >
            <Mark size={20} strokeWidth={2.5} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              <span className="block text-base font-extrabold text-slate-900">{title}</span>
              <span className="block text-xs font-semibold text-slate-800">{note}</span>
            </span>
          </motion.div>
        </div>
      </div>
      <div className="flex justify-between px-8" aria-hidden="true">
        <span className="h-3 w-10 rounded-b-md bg-violet-900" />
        <span className="h-3 w-10 rounded-b-md bg-violet-900" />
      </div>
    </div>
  );
}

/* 06: an office building; each lit window is a slice of the monthly salary cost */

const FLOORS = [
  { name: 'Production', lit: 8, overtime: 0.42 },
  { name: 'Sales', lit: 5, overtime: 0.1 },
  { name: 'Support', lit: 4, overtime: 0.26 },
  { name: 'Accounts', lit: 3, overtime: 0.04 },
];
const ALL_LIT = FLOORS.reduce((sum, floor) => sum + floor.lit, 0);

export function CostBuilding({ isSaudi }) {
  const [active, setActive] = useState(0);
  const floor = FLOORS[active];
  const unit = isSaudi ? 10000 : 100000;

  return (
    <div role="group" aria-label="Office building showing salary cost by department" className="mx-auto w-full max-w-md">
      <div className="mx-auto w-11/12 rounded-2xl bg-amber-200 px-5 py-4 text-left text-slate-900" aria-live="polite">
        <span className="block text-sm font-bold">{floor.name} salaries</span>
        <span className="block text-3xl font-extrabold sm:text-4xl">{money(floor.lit * unit, isSaudi)}</span>
        <span className="mt-1 block text-xs font-semibold sm:text-sm">{(floor.lit / ALL_LIT) * 100}% of the total, overtime {money(Math.round(floor.overtime * unit), isSaudi)}</span>
      </div>
      <div className="flex justify-around px-16" aria-hidden="true">
        <span className="h-5 w-1.5 bg-slate-400" />
        <span className="h-5 w-1.5 bg-slate-400" />
      </div>
      <div className="overflow-hidden rounded-t-xl bg-violet-500">
        {FLOORS.map(({ name, lit }, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`block w-full border-b-4 border-violet-300 px-4 py-3 text-left transition-colors sm:px-6 ${i === active ? 'bg-violet-800' : 'bg-violet-600 hover:bg-violet-700'}`}
          >
            <span className="block text-sm font-bold text-white">{name}</span>
            <span className="mt-2 grid grid-cols-10 gap-1.5 sm:gap-2" aria-hidden="true">
              {Array.from({ length: 10 }, (_, pane) => <span key={pane} className={`h-7 rounded-sm ${pane < lit ? 'bg-amber-300' : 'bg-violet-400'}`} />)}
            </span>
          </button>
        ))}
      </div>
      <div className="-mx-2 h-2 rounded-full bg-emerald-600 sm:-mx-4" aria-hidden="true" />
      <div className="mt-3 flex items-center justify-center gap-2 text-sm text-slate-700">
        <span className="h-5 w-4 rounded-sm bg-amber-400" aria-hidden="true" />
        One lit window is {money(unit, isSaudi)} a month
      </div>
    </div>
  );
}
