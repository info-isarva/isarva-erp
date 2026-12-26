'use client';

import React, { useEffect, useState } from 'react';
import { Gift, ReceiptText, Star } from 'lucide-react';
import { SectionHead, useLoop } from '../billsoft/billing/shared';

// One example bill for four guests, paid in two ways: [how, amount] for each guest
const BILLS = {
  IN: {
    money: (n) => `₹${n.toLocaleString('en-IN')}`,
    equal: [['Card', 300], ['Cash', 300], ['Online', 300], ['Card', 300]],
    own: [['Voucher', 200], ['Gift card', 500], ['Points', 100], ['Cash', 400]],
  },
  SA: {
    money: (n) => `SAR ${n.toLocaleString('en-US')}`,
    equal: [['Card', 60], ['Cash', 60], ['Online', 60], ['Card', 60]],
    own: [['Voucher', 40], ['Gift card', 100], ['Points', 20], ['Cash', 80]],
  },
};
const WAYS = [
  { id: 'equal', tab: 'Split equally', title: 'Four guests, four equal parts', text: 'Choose how many are paying and the bill is divided. Each guest can still pay in a different way.' },
  { id: 'own', tab: 'Mix payments', title: 'Every guest pays differently', text: 'Type any amount for each payment. What is left to pay is always on the screen.' },
];
const EXTRAS = [
  [Gift, 'Vouchers and gift cards', 'Take them for part of the bill. The rest is paid in any other way.'],
  [Star, 'Loyalty points', 'Regular guests spend the points they earned, and can get a treat on their birthday or after a number of visits.'],
  [ReceiptText, 'Nothing left unpaid', 'The bill stays open until the balance is zero.'],
];

// Places on the table, seen from above: the guest, the plate, the payment, and where it lands on the tray
const SEATS = [
  { x: 100, y: 34, shirt: '#0d9488', hair: '#3b2417', plate: 52, spot: [140, 108], land: [73, 187, -4], button: 'left-0 top-0' },
  { x: 300, y: 34, shirt: '#7c3aed', hair: '#1e293b', plate: 348, spot: [260, 108], land: [150, 188, 3], button: 'right-0 top-0' },
  { x: 100, y: 386, shirt: '#ea580c', hair: '#1e293b', plate: 52, spot: [140, 312], land: [73, 236, 3], button: 'bottom-0 left-0' },
  { x: 300, y: 386, shirt: '#2563eb', hair: '#6b3f1d', plate: 348, spot: [260, 312], land: [150, 236, -4], button: 'bottom-0 right-0' },
];
const COLOURS = { Card: '#1d4ed8', Cash: '#047857', Online: '#6d28d9', Voucher: '#c2410c', 'Gift card': '#be123c', Points: '#92400e' };

function Guest({ seat: { x, y, shirt, hair }, paid }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-40" y={y < 200 ? -32 : 8} width="80" height="24" rx="10" fill="#78350f" />
      <ellipse rx="46" ry="21" fill={shirt} />
      <circle r="20" fill={hair} />
      <g className={`transition-opacity duration-500 ${paid ? 'opacity-100' : 'opacity-0'}`}>
        <circle cx="42" cy="0" r="14" fill="#047857" stroke="#ffffff" strokeWidth="3" />
        <path d="M36 0 l4 5 l8 -9" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
}

function Payment({ how, amount, seat, paid }) {
  const [x, y, turn] = paid ? seat.land : [...seat.spot, 0]; // smaller on the tray, so all four fit side by side
  return (
    <g className="transition-transform duration-700 ease-out" style={{ transform: `translate(${x}px, ${y}px) rotate(${turn}deg) scale(${paid ? 0.8 : 1})` }}>
      <rect x="-46" y="-27" width="92" height="58" rx="9" fill="#451a03" opacity="0.25" />
      <rect x="-46" y="-30" width="92" height="58" rx={how === 'Cash' ? 3 : 9} fill={COLOURS[how]} stroke="#ffffff" strokeWidth="2" />
      {how === 'Card' && <rect x="-45" y="-23" width="90" height="7" fill="#0f172a" opacity="0.55" />}
      {how === 'Cash' && <rect x="-41" y="-25" width="82" height="48" rx="2" fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.5" />}
      {how === 'Voucher' && <path d="M-45 -24 v46 M45 -24 v46" stroke="#fffbeb" strokeWidth="6" strokeLinecap="round" strokeDasharray="0.1 9" />}
      {how === 'Gift card' && <path d="M34 -29 v56" stroke="#fda4af" strokeWidth="7" />}
      <g textAnchor="middle" fill="#ffffff" fontWeight="700">
        <text x={how === 'Gift card' ? -7 : 0} y="0" fontSize="16">{how}</text>
        <text x={how === 'Gift card' ? -7 : 0} y="19" fontSize="17">{amount}</text>
      </g>
    </g>
  );
}

export default function GettingPaid({ country = 'IN' }) {
  const [stageRef, playing] = useLoop();
  const [way, setWay] = useState(0);
  const [paid, setPaid] = useState([false, false, false, false]);
  const [pinned, setPinned] = useState(false);

  const { money, ...bills } = BILLS[country] || BILLS.IN;
  const payments = bills[WAYS[way].id];
  const total = payments.reduce((sum, [, amount]) => sum + amount, 0);
  const left = payments.reduce((sum, [, amount], i) => (paid[i] ? sum - amount : sum), total);
  const done = left === 0;

  // Until the visitor takes over, the guests pay one after the other, first in one way and then in the other
  useEffect(() => {
    if (!playing || pinned) return undefined;
    const timer = setTimeout(() => {
      if (done) {
        setPaid(paid.map(() => false));
        setWay((now) => 1 - now);
      } else {
        const next = paid.indexOf(false);
        setPaid(paid.map((was, i) => was || i === next));
      }
    }, done ? 3600 : 1500);
    return () => clearTimeout(timer);
  }, [playing, pinned, done, paid]);

  const pay = (i) => {
    setPinned(true);
    setPaid(paid.map((was, n) => (n === i ? !was : was)));
  };
  const choose = (i) => {
    setPinned(true);
    setWay(i);
    setPaid(paid.map(() => false));
  };

  return (
    <section id="getting-paid" className="section-padding bg-amber-50">
      <div className="site-container">
        <SectionHead label="Getting Paid" title="Split the Bill Without the Maths" tagline="Four guests, four ways to pay, one bill that ends at zero." />

        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div ref={stageRef} className="mx-auto w-full max-w-lg">
            <div className="relative">
              <svg viewBox="0 0 400 420" className="block h-auto w-full" aria-hidden="true">
                {SEATS.map((seat, i) => <Guest key={seat.shirt} seat={seat} paid={paid[i]} />)}
                <rect x="8" y="58" width="384" height="316" rx="26" fill="#9a5b2b" />
                <rect x="8" y="52" width="384" height="314" rx="26" fill="#dda15e" />
                <path d="M34 146 h332 M34 272 h332" stroke="#c98a48" strokeWidth="2" />
                {SEATS.map(({ shirt, plate, spot: [, y] }) => (
                  <g key={shirt} transform={`translate(${plate} ${y})`}>
                    <circle r="31" fill="#ffffff" />
                    <circle r="21" fill="#f1f5f9" />
                    <path d="M-10 6 q8 -7 17 -2" stroke="#fdba74" strokeWidth="4" strokeLinecap="round" fill="none" />
                    <circle cx="6" cy="-7" r="2.5" fill="#84cc16" />
                  </g>
                ))}

                <rect x="24" y="153" width="174" height="116" rx="16" fill="#0f766e" />
                <rect x="31" y="160" width="160" height="102" rx="11" fill="#99f6e4" />

                <path d="M214 156 h166 v106 l-10.4 7 l-10.4 -7 l-10.4 7 l-10.4 -7 l-10.4 7 l-10.4 -7 l-10.4 7 l-10.4 -7 l-10.4 7 l-10.4 -7 l-10.4 7 l-10.4 -7 l-10.4 7 l-10.4 -7 l-10.4 7 l-10 -7 z" fill={done ? '#d1fae5' : '#ffffff'} className="transition-colors duration-500" />
                <g textAnchor="middle" fill="#0f172a">
                  <text x="297" y="182" fontSize="17" fontWeight="600" fill="#475569">Left to pay</text>
                  <text x="297" y="220" fontSize="34" fontWeight="700" fill={done ? '#065f46' : '#0f172a'}>{money(left)}</text>
                  <text x="297" y="247" fontSize="17" fontWeight="700" fill={done ? '#065f46' : '#475569'}>{done ? 'Bill closed' : `of ${money(total)}`}</text>
                </g>

                {payments.map(([how, amount], i) => (
                  <Payment key={SEATS[i].shirt} how={how} amount={money(amount)} seat={SEATS[i]} paid={paid[i]} />
                ))}
              </svg>
              {/* Each guest's part of the table can be tapped */}
              {payments.map(([how, amount], i) => (
                <button
                  key={SEATS[i].shirt}
                  type="button"
                  onClick={() => pay(i)}
                  aria-pressed={paid[i]}
                  aria-label={`Guest ${i + 1} pays ${money(amount)}, ${how}`}
                  className={`absolute h-1/3 w-1/2 rounded-3xl ${SEATS[i].button}`}
                />
              ))}
            </div>
            <span className="mt-4 block text-center text-sm font-semibold text-slate-700">An example bill. Tap a guest to pay, and tap again to take it back.</span>
            <span className="sr-only" aria-live={pinned ? 'polite' : 'off'}>{done ? 'Bill closed' : `${money(left)} left to pay`}</span>
          </div>

          <div className="text-left">
            <div className="grid grid-cols-2 gap-1 rounded-full bg-amber-200 p-1 sm:max-w-md">
              {WAYS.map(({ id, tab }, i) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => choose(i)}
                  aria-pressed={i === way}
                  className={`rounded-full px-2 py-2.5 text-sm font-bold transition-colors duration-300 sm:text-base ${i === way ? 'bg-brand-600 text-white' : 'text-slate-900 hover:bg-amber-100'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            {/* Both texts share one place, so the page does not jump when they change */}
            <div className="mt-6 grid">
              {WAYS.map(({ id, title, text }, i) => (
                <div key={id} className={`col-start-1 row-start-1 transition-opacity duration-300 ${i === way ? 'opacity-100' : 'invisible opacity-0'}`}>
                  <h3 className="mb-2">{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
            <ul className="mt-6 space-y-5 border-t border-amber-300 pt-6">
              {EXTRAS.map(([Icon, title, text]) => (
                <li key={title} className="flex gap-4">
                  <Icon size={24} className="mt-0.5 shrink-0 text-crm-dark" aria-hidden="true" />
                  <div className="min-w-0">
                    <h3 className="mb-1">{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
