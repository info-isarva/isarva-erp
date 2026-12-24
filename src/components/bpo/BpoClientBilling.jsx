'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { SectionHead, useLoop } from '../billsoft/billing/shared';

const DUE = 30; // days to pay
const LAST_DAY = 42;
const AXIS = 45;
const DAY_MS = 230;
const HOLD_DAYS = 26; // how long the finished picture stays, counted in day ticks

// Example clients: monthly service charge by country, and the day each one pays.
const CLIENTS = [
  { name: 'Telecom client', IN: 800000, SA: 160000, paid: 18 },
  { name: 'Bank client', IN: 1200000, SA: 240000, paid: 29 },
  { name: 'Insurance client', IN: 650000, SA: 130000, paid: null },
  { name: 'Online store', IN: 450000, SA: 90000, paid: 36 },
];

const TAX = {
  IN: { name: 'GST', rate: 18, money: (n) => `₹${n.toLocaleString('en-IN')}` },
  SA: { name: 'VAT', rate: 15, money: (n) => `SAR ${n.toLocaleString('en-US')}` },
};

const plural = (n) => `${n} ${n === 1 ? 'day' : 'days'}`;

function statusOf(paid, day) {
  if (paid !== null && day >= paid) {
    return { state: 'paid', end: paid, text: paid > DUE ? `Paid ${plural(paid - DUE)} late` : `Paid on day ${paid}` };
  }
  if (day > DUE) return { state: 'late', end: day, text: `${plural(day - DUE)} late` };
  return { state: 'open', end: day, text: `Due in ${plural(DUE - day)}` };
}

const TONES = {
  open: { bar: 'bg-amber-300', text: 'text-amber-200' },
  paid: { bar: 'bg-brand-400', text: 'text-brand-200' },
  late: { bar: 'bg-rose-400', text: 'text-rose-200' },
};

// While it plays, the invoice below follows whoever has news.
const inTheNews = (day) => {
  if (day < 29) return 0;
  if (day < 36) return 1;
  return day < 40 ? 3 : 2;
};

export default function BpoClientBilling({ country = 'IN' }) {
  const [stageRef, playing] = useLoop();
  const reduced = useReducedMotion();
  const [tick, setTick] = useState(0);
  const [picked, setPicked] = useState(null);
  const hovering = useRef(false);

  useEffect(() => {
    if (!playing || picked !== null) return undefined;
    const timer = setInterval(() => {
      if (!hovering.current) setTick((t) => (t + 1) % (LAST_DAY + HOLD_DAYS));
    }, DAY_MS);
    return () => clearInterval(timer);
  }, [playing, picked]);

  const day = picked !== null || reduced ? LAST_DAY : Math.min(tick, LAST_DAY);
  const tax = TAX[country] || TAX.IN;
  const clients = CLIENTS.map((client) => {
    const charge = client[country] ?? client.IN;
    const taxAmount = (charge * tax.rate) / 100;
    return { ...client, charge, taxAmount, total: charge + taxAmount, status: statusOf(client.paid, day) };
  });
  const billed = clients.reduce((sum, c) => sum + c.total, 0);
  const received = clients.reduce((sum, c) => (c.status.state === 'paid' ? sum + c.total : sum), 0);
  const shown = picked ?? inTheNews(day);
  const invoice = clients[shown];

  return (
    <section id="client-billing" className="pre-footer-cta-dark section-padding bg-brand-900">
      <div className="site-container">
        <SectionHead
          label="Client Billing"
          title="Bill Every Client and See Who Has Paid"
          tagline={`Send monthly invoices with ${tax.name} and follow each payment against its due date.`}
        />

        <div
          ref={stageRef}
          onMouseEnter={() => { hovering.current = true; }}
          onMouseLeave={() => { hovering.current = false; }}
          className="mx-auto max-w-5xl text-left"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-white">
            <span className="text-xl font-bold tabular-nums sm:text-3xl">
              {tax.money(received)} <span className="text-base font-medium text-brand-200 sm:text-lg">received</span>
            </span>
            <span className="text-sm font-medium tabular-nums text-brand-100 sm:text-base">of {tax.money(billed)} billed</span>
          </div>

          <div className="relative mt-6">
            <div className="relative h-6 text-xs font-semibold text-brand-100 sm:text-sm" aria-hidden="true">
              <span className="absolute left-0">Invoice sent</span>
              <span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${(DUE / AXIS) * 100}%` }}>Due on day {DUE}</span>
            </div>
            <span className="absolute bottom-0 top-6 border-l-2 border-dashed border-brand-200/50" style={{ left: `${(DUE / AXIS) * 100}%` }} aria-hidden="true" />

            <ul>
              {clients.map(({ name, status }, i) => {
                const tone = TONES[status.state];
                const open = i === shown;
                return (
                  <li key={name}>
                    <button
                      type="button"
                      onClick={() => setPicked(i)}
                      aria-pressed={open}
                      className="group relative block w-full py-3 text-left"
                    >
                      <span className="flex items-center justify-between gap-3">
                        <span className={`text-sm font-bold sm:text-base ${open ? 'text-white underline decoration-brand-400 decoration-2 underline-offset-4' : 'text-brand-100 group-hover:text-white'}`}>{name}</span>
                        <span className={`bg-brand-900 pl-2 text-sm font-semibold tabular-nums sm:text-base ${tone.text}`}>{status.text}</span>
                      </span>
                      <span className="mt-2 block h-3 rounded-full bg-white/10 sm:h-4" aria-hidden="true">
                        <span
                          className={`relative block h-full rounded-full transition-all duration-200 ease-linear ${tone.bar}`}
                          style={{ width: `${(status.end / AXIS) * 100}%` }}
                        >
                          {status.state === 'paid' && (
                            <span className="absolute right-0 top-1/2 flex h-6 w-6 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full bg-white text-brand-700 sm:h-7 sm:w-7">
                              <Check size={15} strokeWidth={3} />
                            </span>
                          )}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-6 grid gap-5 rounded-lg bg-white px-5 py-5 sm:grid-cols-12 sm:items-center sm:px-7" aria-live={picked !== null ? 'polite' : 'off'}>
            <div className="sm:col-span-4">
              <span className="block text-lg font-bold text-slate-900">{invoice.name}</span>
              <span className="block text-sm text-slate-600">Example invoice, sent by email and WhatsApp</span>
            </div>
            <dl className="grid gap-2 text-sm text-slate-700 sm:col-span-8 sm:grid-cols-3 sm:gap-4">
              {[
                ['Monthly charge', invoice.charge],
                [`${tax.name} ${tax.rate}%`, invoice.taxAmount],
                ['Invoice total', invoice.total],
              ].map(([label, amount], i) => (
                <div key={label} className="flex items-baseline justify-between gap-3 sm:block">
                  <dt>{label}</dt>
                  <dd className={`whitespace-nowrap tabular-nums text-slate-900 ${i === 2 ? 'text-lg font-bold' : 'text-base font-semibold'}`}>{tax.money(amount)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
