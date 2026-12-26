'use client';

import React, { useState } from 'react';
import { ArrowUpRight, CalendarDays, Check, CheckCheck, FileText, Globe, Handshake, IndianRupee, Megaphone, MessageCircle, RotateCcw, Ticket, UserPlus, Users } from 'lucide-react';
import { money } from '../pos/PosScreenParts';

/* 01: leads flow from every source, through the CRM, to a sales rep */

const SOURCES = [
  { name: 'Website', Icon: Globe, count: 48, rep: 0, y: 12 },
  { name: 'Ads', Icon: Megaphone, count: 24, rep: 2, y: 37 },
  { name: 'Referrals', Icon: UserPlus, count: 36, rep: 1, y: 63 },
  { name: 'Events', Icon: Ticket, count: 12, rep: 0, y: 88 },
];
const REPS = [
  { name: 'Asha', y: 18, color: 'bg-emerald-600' },
  { name: 'Ravi', y: 50, color: 'bg-orange-600' },
  { name: 'Neha', y: 82, color: 'bg-violet-600' },
];

function LeadsFlow() {
  const [active, setActive] = useState(0);
  const source = SOURCES[active];
  const inPath = (y) => `M 12 ${y} C 34 ${y}, 30 50, 50 50`;
  const outPath = (y) => `M 50 50 C 70 50, 66 ${y}, 88 ${y}`;

  return (
    <div role="group" aria-label="Leads from each source going to a sales rep" className="relative h-80 w-full sm:h-96">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        {SOURCES.map((s) => <path key={s.name} d={inPath(s.y)} stroke="#bae6fd" strokeWidth="3" vectorEffect="non-scaling-stroke" />)}
        {REPS.map((r) => <path key={r.name} d={outPath(r.y)} stroke="#bae6fd" strokeWidth="3" vectorEffect="non-scaling-stroke" />)}
        {[inPath(source.y), outPath(REPS[source.rep].y)].map((d) => (
          <React.Fragment key={d}>
            <path d={d} stroke="#0284c7" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            <path d={d} stroke="#f97316" strokeWidth="8" strokeLinecap="round" strokeDasharray="1 34" vectorEffect="non-scaling-stroke" className="motion-reduce:hidden">
              <animate attributeName="stroke-dashoffset" from="35" to="0" dur="0.9s" repeatCount="indefinite" />
            </path>
          </React.Fragment>
        ))}
      </svg>

      {SOURCES.map(({ name, Icon, y }, i) => (
        <button
          key={name}
          type="button"
          aria-pressed={i === active}
          onClick={() => setActive(i)}
          style={{ top: `${y}%` }}
          className={`absolute left-0 flex w-16 -translate-y-1/2 flex-col items-center gap-1 rounded-2xl border-2 py-2 text-xs font-bold transition-colors sm:w-32 sm:flex-row sm:gap-2 sm:px-3 sm:text-sm ${i === active ? 'border-sky-700 bg-sky-700 text-white' : 'border-sky-200 bg-white text-slate-800 hover:border-sky-500'}`}
        >
          <Icon size={18} aria-hidden="true" />
          {name}
        </button>
      ))}

      <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-4 border-white bg-sky-950 text-center text-white ring-4 ring-sky-200 sm:h-32 sm:w-32" aria-live="polite">
        <span className="text-3xl font-extrabold sm:text-4xl">{source.count}</span>
        <span className="text-xs text-sky-100">leads</span>
      </div>

      {REPS.map(({ name, y, color }, i) => (
        <div key={name} style={{ top: `${y}%` }} className="absolute right-0 flex w-16 -translate-y-1/2 flex-col items-center gap-1 sm:w-20">
          <span className={`flex h-12 w-12 items-center justify-center rounded-full border-4 border-white text-lg font-extrabold text-white sm:h-14 sm:w-14 ${i === source.rep ? color : 'bg-slate-400'}`} aria-hidden="true">{name[0]}</span>
          <span className="text-xs font-bold text-slate-900 sm:text-sm">{name}</span>
        </div>
      ))}
    </div>
  );
}

/* 02: one deal climbs the stairs to Won */

const STEPS = [
  { name: 'New', chance: 10, height: 17, color: 'bg-sky-200 text-sky-950' },
  { name: 'Qualified', chance: 40, height: 33, color: 'bg-sky-300 text-sky-950' },
  { name: 'Proposal', chance: 70, height: 49, color: 'bg-sky-500 text-sky-950' },
  { name: 'Won', chance: 100, height: 65, color: 'bg-emerald-600 text-white' },
];

function DealStairs() {
  const [step, setStep] = useState(1);
  const value = 240000;
  const last = step === STEPS.length - 1;

  return (
    <div role="group" aria-label="A deal moving up the sales stages" className="w-full">
      <div className="relative h-80 w-full sm:h-96">
        <div className="absolute left-0 top-0" aria-live="polite">
          <span className="block text-4xl font-extrabold text-slate-900 sm:text-5xl">{STEPS[step].chance}%</span>
          <span className="block text-xs font-semibold text-slate-600 sm:text-sm">chance of winning</span>
        </div>
        <div className="absolute inset-0 flex items-end">
          {STEPS.map(({ name, height, color }, i) => (
            <div key={name} style={{ height: `${height}%` }} className={`flex flex-1 items-end justify-center rounded-t-lg pb-3 text-xs font-bold sm:text-sm ${color}`}>
              {name}
            </div>
          ))}
        </div>
        <div
          style={{ left: `calc((100% - 7rem) * ${step / 3})`, bottom: `${STEPS[step].height}%` }}
          className="absolute w-28 pb-1 text-center transition-all duration-700 ease-out motion-reduce:transition-none"
        >
          <span className="block rounded-xl border-2 border-orange-500 bg-white px-1 py-2">
            <span className="block text-xs font-bold text-slate-700">Meeting tables</span>
            <span className="block text-base font-extrabold text-slate-900">{money(value)}</span>
          </span>
          <span className="mx-auto block h-3 w-0.5 bg-orange-500" aria-hidden="true" />
        </div>
      </div>
      <button type="button" onClick={() => setStep(last ? 0 : step + 1)} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-sky-950 py-3 text-sm font-bold text-white transition-colors hover:bg-sky-800">
        {last ? <RotateCcw size={16} aria-hidden="true" /> : <ArrowUpRight size={16} aria-hidden="true" />}
        {last ? 'Start Again' : `Move to ${STEPS[step + 1].name}`}
      </button>
    </div>
  );
}

/* 03: a paper quotation, sent on WhatsApp */

const LINES = [['Office Chair x40', 180000], ['Delivery', 5000], ['Discount 5%', -9250], ['GST 18%', 31635]];

function QuotePaper() {
  const [sent, setSent] = useState(false);

  return (
    <div role="group" aria-label="A quotation sent on WhatsApp" className="mx-auto w-full max-w-md px-3 py-4">
      <div className="relative">
        <div className="absolute inset-0 rotate-3 bg-sky-200" aria-hidden="true" />
        <div className="card-shadow-blue relative -rotate-1 bg-white px-5 pb-16 pt-6 text-left sm:px-8">
          <div className="flex items-start justify-between gap-3 border-b-4 border-sky-700 pb-4">
            <span>
              <span className="block text-2xl font-extrabold text-slate-900 sm:text-3xl">Quotation</span>
              <span className="block text-xs text-slate-600">No. 218, version 2</span>
            </span>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-sky-700 text-white" aria-hidden="true"><FileText size={22} /></span>
          </div>
          <div className="py-3 text-sm text-slate-800">
            {LINES.map(([name, amount]) => (
              <div key={name} className="flex justify-between gap-3 border-b border-slate-200 py-2.5">
                <span>{name}</span>
                <span className="font-semibold">{amount < 0 ? `- ${money(-amount)}` : money(amount)}</span>
              </div>
            ))}
          </div>
          <div className="flex items-end justify-between gap-3">
            <span className="text-sm font-bold text-slate-900">Total</span>
            <span className="text-2xl font-extrabold text-slate-900 sm:text-3xl">{money(207385)}</span>
          </div>
        </div>
      </div>
      <div className="relative -mt-9 ml-auto w-56 sm:-mr-4" aria-live="polite">
        {sent ? (
          <div className="rounded-2xl rounded-br-none bg-emerald-100 p-3 text-left ring-4 ring-white">
            <span className="flex items-center gap-2 text-sm font-bold text-slate-900"><FileText size={18} className="shrink-0 text-emerald-700" aria-hidden="true" />Quotation 218.pdf</span>
            <span className="mt-1 flex items-center justify-end gap-1 text-xs text-slate-700">Sent <CheckCheck size={14} className="text-sky-700" aria-hidden="true" /></span>
          </div>
        ) : (
          <button type="button" onClick={() => setSent(true)} className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-700 py-3.5 text-sm font-bold text-white ring-4 ring-white transition-colors hover:bg-emerald-800">
            <MessageCircle size={18} aria-hidden="true" />
            Send on WhatsApp
          </button>
        )}
      </div>
    </div>
  );
}

/* 04: wall calendar with a sticky note for the chosen day */

const EVENTS = {
  2: [['10:00', 'Call: Office chairs']],
  5: [['11:30', 'Meeting at their office'], ['4:00', 'Write meeting notes']],
  9: [['3:00', 'Follow up: Quote 218']],
  11: [['12:00', 'Call: Meeting tables'], ['5:30', 'Send new quote']],
  17: [['10:30', 'Team review']],
  19: [['9:30', 'Site visit: Showroom'], ['2:00', 'Call: School benches']],
  24: [['11:00', 'Demo: Storage racks']],
  30: [['4:30', 'Contract deadline']],
};

function WallCalendar() {
  const [day, setDay] = useState(11);

  return (
    <div role="group" aria-label="Month calendar with calls, meetings and deadlines" className="mx-auto w-full max-w-md">
      <div className="relative z-10 flex justify-around px-10" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((ring) => <span key={ring} className="h-7 w-2.5 rounded-full border-2 border-slate-500 bg-slate-200" />)}
      </div>
      <div className="card-shadow-orange -mt-3.5 overflow-hidden rounded-lg bg-white">
        <div className="flex items-end justify-between bg-orange-600 px-5 pb-3 pt-7 text-white">
          <span className="text-2xl font-extrabold sm:text-3xl">March</span>
          <span className="text-sm font-bold">2027</span>
        </div>
        <div className="grid grid-cols-7 gap-y-1 px-2 pb-20 pt-3 text-center text-sm sm:px-4">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((name, i) => <span key={i} className="pb-1 text-xs font-bold text-slate-500">{name}</span>)}
          {Array.from({ length: 31 }, (_, i) => i + 1).map((date) => (EVENTS[date] ? (
            <button
              key={date}
              type="button"
              aria-pressed={date === day}
              aria-label={`${date} March, ${EVENTS[date].length} planned`}
              onClick={() => setDay(date)}
              className={`mx-auto h-9 w-9 rounded-full font-extrabold transition-colors ${date === day ? 'bg-sky-950 text-white' : 'bg-orange-100 text-orange-900 hover:bg-orange-200'}`}
            >
              {date}
            </button>
          ) : (
            <span key={date} className="flex h-9 items-center justify-center text-slate-600">{date}</span>
          )))}
        </div>
      </div>
      <div className="relative -mt-16 ml-auto mr-3 min-h-28 w-60 rotate-2 bg-amber-200 p-4 text-left" aria-live="polite">
        <span className="mb-1 block text-sm font-extrabold text-slate-900">{day} March</span>
        {EVENTS[day].map(([time, title]) => (
          <span key={title} className="flex gap-2 py-0.5 text-sm text-slate-900"><span className="w-10 shrink-0 font-bold">{time}</span>{title}</span>
        ))}
      </div>
    </div>
  );
}

/* 05: everything about one customer, circling around them */

const ORBIT = [
  { name: 'Contacts', Icon: Users, big: '3', note: 'people', color: 'bg-violet-600' },
  { name: 'Meetings', Icon: CalendarDays, big: '5', note: 'held so far', color: 'bg-orange-600' },
  { name: 'Quotes', Icon: FileText, big: '2', note: 'versions sent', color: 'bg-sky-700' },
  { name: 'Deals', Icon: Handshake, big: '1', note: 'deal signed', color: 'bg-emerald-700' },
  { name: 'Payments', Icon: IndianRupee, big: 'Paid', note: money(207385), color: 'bg-rose-600' },
];

function CustomerOrbit() {
  const [active, setActive] = useState(3);
  const item = ORBIT[active];

  return (
    <div role="group" aria-label="Contacts, meetings, quotes, deals and payments around one customer" className="relative mx-auto aspect-square w-full max-w-md">
      <div className="absolute inset-0 rounded-full bg-violet-100/60" aria-hidden="true" />
      <div className="absolute inset-12 rounded-full border-2 border-dashed border-violet-300 sm:inset-16" aria-hidden="true" />
      <div className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-white text-center sm:h-44 sm:w-44" aria-live="polite">
        <span className="text-2xl font-extrabold text-slate-900 sm:text-4xl">{item.big}</span>
        <span className="text-xs font-semibold text-slate-600 sm:text-sm">{item.note}</span>
      </div>
      {ORBIT.map(({ name, Icon, color }, i) => {
        const angle = ((i * 72 - 90) * Math.PI) / 180;
        return (
          <button
            key={name}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            style={{ left: `${(50 + 37 * Math.cos(angle)).toFixed(2)}%`, top: `${(50 + 37 * Math.sin(angle)).toFixed(2)}%` }}
            className="absolute flex w-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 text-xs font-bold text-slate-900 sm:text-sm"
          >
            <span className={`flex h-12 w-12 items-center justify-center rounded-full text-white transition-transform sm:h-16 sm:w-16 ${color} ${i === active ? 'scale-110 ring-4 ring-white' : ''}`}>
              <Icon size={22} aria-hidden="true" />
            </span>
            {name}
          </button>
        );
      })}
    </div>
  );
}

/* 06: goal dial above a podium of sales reps */

const PODIUM = [
  { name: 'Asha', goal: 90, place: 2, height: 'h-20', color: 'bg-slate-300 text-slate-900' },
  { name: 'Neha', goal: 96, place: 1, height: 'h-28', color: 'bg-amber-400 text-slate-900' },
  { name: 'Ravi', goal: 72, place: 3, height: 'h-14', color: 'bg-orange-300 text-slate-900' },
];

function GoalPodium() {
  const [active, setActive] = useState(1);
  const rep = PODIUM[active];
  const arc = 'M 20 100 A 80 80 0 0 1 180 100';

  return (
    <div role="group" aria-label="Sales reps and how close each is to the goal" className="mx-auto w-full max-w-md">
      <div className="relative mx-auto max-w-xs">
        <svg viewBox="0 0 200 112" className="block w-full" fill="none" aria-hidden="true">
          <path d={arc} stroke="#e2e8f0" strokeWidth="20" strokeLinecap="round" />
          <path d={arc} pathLength="100" stroke="#059669" strokeWidth="20" strokeLinecap="round" strokeDasharray={`${rep.goal} 200`} className="transition-all duration-700 motion-reduce:transition-none" />
        </svg>
        <div className="absolute inset-x-0 bottom-0 text-center" aria-live="polite">
          <span className="block text-4xl font-extrabold text-slate-900 sm:text-5xl">{rep.goal}%</span>
          <span className="block text-xs font-semibold text-slate-600 sm:text-sm">of {rep.name}&apos;s goal</span>
        </div>
      </div>
      <div className="mt-8 flex items-end justify-center gap-1.5">
        {PODIUM.map(({ name, place, height, color }, i) => (
          <button key={name} type="button" aria-pressed={i === active} aria-label={`${name}, place ${place}`} onClick={() => setActive(i)} className="group flex flex-1 flex-col items-center">
            <span className={`mb-2 flex h-12 w-12 items-center justify-center rounded-full text-lg font-extrabold transition-colors ${i === active ? 'bg-emerald-700 text-white' : 'bg-slate-200 text-slate-800 group-hover:bg-slate-300'}`}>
              {i === active ? <Check size={20} strokeWidth={3} aria-hidden="true" /> : name[0]}
            </span>
            <span className="mb-1 text-sm font-bold text-slate-900">{name}</span>
            <span className={`flex w-full items-start justify-center rounded-t-xl pt-2 text-2xl font-extrabold ${height} ${color}`}>{place}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export { LeadsFlow, DealStairs, QuotePaper, WallCalendar, CustomerOrbit, GoalPodium };
