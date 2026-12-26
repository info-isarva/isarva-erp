'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, ChefHat, ClipboardList, CreditCard, Package } from 'lucide-react';
import { SectionHead, useLoop } from '../billsoft/billing/shared';

// One example order, followed from the table to the accounts.
const ORDERS = {
  IN: {
    money: (n) => `₹${n.toLocaleString('en-IN')}`,
    items: [['Butter chicken', 2, 420], ['Paneer tikka', 1, 320], ['Naan', 4, 60]],
    kitchen: [['Butter chicken', 'Curry'], ['Paneer tikka', 'Grill'], ['Naan', 'Bread']],
    stock: [['Chicken', '600 g'], ['Paneer', '250 g'], ['Flour', '480 g']],
    tax: ['GST', 5],
    paidBy: 'UPI',
  },
  SA: {
    money: (n) => `SAR ${n.toLocaleString('en-US')}`,
    items: [['Chicken kabsa', 2, 48], ['Mixed grill', 1, 72], ['Laban', 4, 8]],
    kitchen: [['Chicken kabsa', 'Kitchen'], ['Mixed grill', 'Grill'], ['Laban', 'Drinks']],
    stock: [['Chicken', '800 g'], ['Rice', '500 g'], ['Lamb', '350 g']],
    tax: ['VAT', 15],
    paidBy: 'mada',
  },
};

function slipsFor(country) {
  const { money, items, kitchen, stock, tax: [taxName, rate], paidBy } = ORDERS[country] || ORDERS.IN;
  const food = items.reduce((sum, [, qty, price]) => sum + qty * price, 0);
  const tax = (food * rate) / 100;
  return [
    {
      tab: 'Table', icon: ClipboardList, bar: 'bg-amber-400 text-slate-900', title: 'Order taken',
      rows: items.map(([name, qty]) => [name, `× ${qty}`]), foot: ['Guests', '4'],
      text: 'The waiter takes the order at the table on a tablet or phone. Guests can also order from the QR code on the table.',
    },
    {
      tab: 'Kitchen', icon: ChefHat, bar: 'bg-crm-dark text-white', title: 'Kitchen cooks',
      rows: kitchen, foot: ['Cooking for', '12 min'],
      text: 'Each dish goes to the right kitchen screen with a timer. If something runs out, the chef marks it sold out and staff can no longer order it.',
    },
    {
      tab: 'Bill', icon: CreditCard, bar: 'bg-brand-500 text-white', title: 'Guest pays',
      rows: [['Food', money(food)], [`${taxName} ${rate}%`, money(tax)], ['Paid by', paidBy]], foot: ['Total', money(food + tax)],
      text: 'The bill is ready with tax added. Split it by guest or by amount, and take any payment type.',
    },
    {
      tab: 'Stock', icon: Package, bar: 'bg-sky-700 text-white', title: 'Stock used',
      rows: stock.map(([name, used]) => [name, `− ${used}`]), foot: ['Taken from', 'Kitchen'],
      text: 'The recipe of each dish tells the system what was used, so ingredients come off your stock without anyone typing.',
    },
    {
      tab: 'Accounts', icon: BookOpen, bar: 'bg-slate-800 text-white', title: 'Accounts',
      rows: [['Sales', money(food)], [`${taxName} to pay`, money(tax)], ['Table', '7']], foot: [`${paidBy} received`, money(food + tax)],
      text: 'The sale is in the day’s figures. Export them to Zoho Books, QuickBooks or Excel in one click.',
    },
  ];
}

const LAST = 4;
const STAY = 3800;
const TILT = [-0.8, 0.6, -0.6, 0.8, -0.6];

function Slip({ slip, active, tilt }) {
  const Icon = slip.icon;
  return (
    <motion.span
      initial={{ opacity: 0, y: -40, rotate: tilt * 5 }}
      animate={{ opacity: 1, y: active ? 10 : 0, rotate: active ? 0 : tilt }}
      transition={{ type: 'spring', stiffness: 140, damping: 13 }}
      style={{ transformOrigin: '50% 0%' }}
      className={`relative -mt-4 block overflow-hidden rounded-b-lg bg-white text-left transition-shadow duration-300 ${active ? 'card-shadow-orange' : ''}`}
    >
      <span className={`flex items-center gap-2 px-4 pb-3 pt-7 text-base font-bold ${slip.bar}`}>
        <Icon size={18} className="shrink-0" aria-hidden="true" />
        {slip.title}
      </span>
      <span className="block space-y-2.5 px-4 pb-4 pt-4 text-sm text-slate-700">
        {slip.rows.map(([name, value]) => (
          <span key={name} className="flex items-baseline justify-between gap-2">
            <span>{name}</span>
            <span className="whitespace-nowrap font-semibold tabular-nums text-slate-900">{value}</span>
          </span>
        ))}
      </span>
      <span className="mx-4 flex items-baseline justify-between gap-2 border-t-2 border-dashed border-slate-300 py-3.5 text-sm font-bold text-slate-900">
        <span>{slip.foot[0]}</span>
        <span className="whitespace-nowrap text-base tabular-nums">{slip.foot[1]}</span>
      </span>
    </motion.span>
  );
}

export default function OrderJourney({ country = 'IN' }) {
  const [stageRef, playing] = useLoop();
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [filled, setFilled] = useState(false); // true once every slip has dropped in
  const [pinned, setPinned] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!playing || pinned || hovering) return undefined;
    const timer = setTimeout(() => {
      if (step === LAST - 1) setFilled(true);
      setStep((step + 1) % (LAST + 1));
    }, STAY);
    return () => clearTimeout(timer);
  }, [step, playing, pinned, hovering]);

  const pick = (i) => {
    setPinned(true);
    setFilled(true);
    setStep(i);
  };

  const slips = slipsFor(country);
  const isIn = (i) => filled || reduced || i <= step;

  return (
    <section id="one-order" className="section-padding bg-amber-50">
      <div className="site-container">
        <SectionHead
          label="One Order"
          title="Type It Once at the Table"
          tagline="The same order reaches the kitchen, the bill, your stock and your accounts."
        />

        <div ref={stageRef} onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}>
          <div className="grid grid-cols-5 lg:hidden">
            {slips.map(({ tab, icon: Icon }, i) => (
              <button
                key={tab}
                type="button"
                onClick={() => pick(i)}
                aria-pressed={i === step}
                className={`flex min-w-0 flex-col items-center gap-1.5 pb-3 pt-1 text-xs font-bold transition-colors duration-300 sm:text-sm ${i === step ? 'text-slate-900' : 'text-slate-600'}`}
              >
                <span className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 ${i === step ? slips[i].bar : 'bg-white text-slate-600'}`}>
                  <Icon size={18} aria-hidden="true" />
                </span>
                {tab}
              </button>
            ))}
          </div>

          <div className="relative z-10 h-3 rounded-full bg-slate-400" aria-hidden="true">
            <span className="absolute inset-x-2 top-0.5 h-1 rounded-full bg-slate-200" />
          </div>

          <div className="mx-auto min-h-60 max-w-xs lg:hidden">
            <Slip key={step} slip={slips[step]} active tilt={TILT[step]} />
          </div>

          <div className="hidden min-h-60 grid-cols-5 gap-4 px-3 lg:grid xl:gap-6">
            {slips.map((slip, i) => (
              <div key={slip.tab}>
                {isIn(i) && (
                  <button type="button" onClick={() => pick(i)} aria-pressed={i === step} className="block w-full">
                    <Slip slip={slip} active={i === step} tilt={TILT[i]} />
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="mx-auto mt-4 grid max-w-2xl text-center" aria-live={pinned ? 'polite' : 'off'}>
            {slips.map(({ tab, text }, i) => (
              <p key={tab} aria-hidden={i !== step} className={`col-start-1 row-start-1 transition-opacity duration-300 ${i === step ? '' : 'opacity-0'}`}>{text}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
