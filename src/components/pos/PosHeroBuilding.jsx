'use client';

import React, { useEffect, useState } from 'react';
import { Bike, ChefHat, ClipboardList, CreditCard, UtensilsCrossed } from 'lucide-react';
import { money } from './PosScreenParts';

const ROOMS = [
  { name: 'Dining', Icon: UtensilsCrossed, x: 20, y: 52, token: [128, 122] },
  { name: 'Kitchen', Icon: ChefHat, x: 244, y: 52, token: [374, 79] },
  { name: 'Billing', Icon: CreditCard, x: 20, y: 222, token: [150, 268] },
  { name: 'Delivery', Icon: Bike, x: 244, y: 222, token: [278, 268] },
];

function Person({ x, y, skin = '#c68642', hair = '#1e293b', shirt }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-19 58V30a19 17 0 0 1 38 0V58Z" fill={shirt} />
      <rect x="-5" y="6" width="10" height="12" fill={skin} />
      <circle r="12" fill={skin} />
      <path d="M-13 1A13 13 0 0 1 13 1C8-5-6-6-13 1Z" fill={hair} />
    </g>
  );
}

function DiningArea() {
  return (
    <>
      <rect width="216" height="160" fill="#fde68a" />
      <rect y="146" width="216" height="14" fill="#92400e" />
      <rect x="76" y="20" width="64" height="38" rx="3" fill="#7dd3fc" stroke="#fff" strokeWidth="5" />
      <path d="M108 20V58" stroke="#fff" strokeWidth="4" />
      {[36, 180].map((x) => <g key={x}><path d={`M${x} 0V22`} stroke="#78350f" strokeWidth="3" /><path d={`M${x - 16} 38L${x - 8} 22H${x + 8}L${x + 16} 38Z`} fill="#ea580c" /></g>)}
      <Person x={42} y={82} shirt="#0369a1" />
      <Person x={174} y={82} shirt="#be123c" skin="#e0ac69" hair="#451a03" />
      <rect x="62" y="112" width="92" height="9" rx="3" fill="#78350f" />
      <path d="M108 121V146M88 146H128" stroke="#78350f" strokeWidth="7" />
      <ellipse cx="82" cy="110" rx="13" ry="4" fill="#fff" /><ellipse cx="134" cy="110" rx="13" ry="4" fill="#fff" />
      <path d="M74 108a8 7 0 0 1 16 0Z" fill="#d97706" /><path d="M126 108a8 7 0 0 1 16 0Z" fill="#65a30d" />
    </>
  );
}

function KitchenArea() {
  return (
    <>
      <rect width="216" height="160" fill="#bae6fd" />
      <rect y="146" width="216" height="14" fill="#475569" />
      <path d="M34 0H78V16L96 40H16L34 16Z" fill="#64748b" />
      <rect x="12" y="100" width="92" height="46" rx="3" fill="#334155" />
      <rect x="24" y="112" width="68" height="24" rx="3" fill="#fb923c" />
      <path d="M44 98c-7-9 3-11 1-19 9 6 12 13 7 19ZM62 98c-6-7 2-10 1-16 8 5 10 11 6 16Z" fill="#f97316" />
      <path d="M32 78H82L77 92H37Z" fill="#0f172a" /><path d="M82 82H104" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
      <path d="M40 78a17 9 0 0 1 34 0Z" fill="#fbbf24" />
      <Person x={138} y={88} shirt="#fff" />
      <path d="M126 80V68a9 9 0 0 1 5-15 10 10 0 0 1 15 0 9 9 0 0 1 5 15V80Z" fill="#fff" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="108" y="120" width="108" height="26" fill="#94a3b8" /><rect x="104" y="115" width="112" height="7" fill="#e2e8f0" />
      <circle cx="190" cy="110" r="8" fill="#dc2626" /><circle cx="176" cy="111" r="7" fill="#65a30d" />
      <rect x="164" y="16" width="44" height="40" rx="4" fill="#0f172a" />
    </>
  );
}

function BillingArea() {
  return (
    <>
      <rect width="216" height="160" fill="#ddd6fe" />
      <rect y="146" width="216" height="14" fill="#5b21b6" />
      <rect x="14" y="36" width="84" height="6" fill="#6d28d9" />
      {[22, 40, 58, 76].map((x, i) => <rect key={x} x={x} y="18" width="12" height="18" rx="3" fill={['#ea580c', '#fbbf24', '#0f766e', '#be123c'][i]} />)}
      <Person x={56} y={76} shirt="#047857" hair="#451a03" skin="#e0ac69" />
      <Person x={184} y={88} shirt="#ea580c" />
      <rect x="10" y="106" width="134" height="40" fill="#92400e" /><rect x="4" y="100" width="146" height="8" rx="2" fill="#451a03" />
      <path d="M90 100L96 66H130L124 100Z" fill="#0f172a" /><path d="M98 94L102 72H124L120 94Z" fill="#34d399" />
      <path d="M170 116H150" stroke="#c68642" strokeWidth="8" strokeLinecap="round" /><rect x="136" y="108" width="20" height="13" rx="2" fill="#0284c7" />
    </>
  );
}

function DeliveryArea() {
  return (
    <>
      <rect width="216" height="160" fill="#a7f3d0" />
      <rect y="146" width="216" height="14" fill="#64748b" />
      <rect x="12" y="66" width="46" height="80" fill="#065f46" /><rect x="18" y="72" width="34" height="34" fill="#d1fae5" /><circle cx="51" cy="116" r="3" fill="#fbbf24" />
      <rect x="66" y="96" width="52" height="38" rx="4" fill="#ea580c" /><path d="M66 110H118" stroke="#fff" strokeWidth="5" />
      <Person x={138} y={72} shirt="#1e293b" />
      <path d="M124 72a14 14 0 0 1 28 0V75H124Z" fill="#fbbf24" />
      <path d="M96 134H164L176 92H190" fill="none" stroke="#be123c" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M144 98L178 98" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" />
      <path d="M140 124L158 132" stroke="#0f172a" strokeWidth="11" strokeLinecap="round" />
      <path d="M176 100L190 138" stroke="#be123c" strokeWidth="7" />
      {[88, 190].map((x) => <g key={x}><circle cx={x} cy="138" r="14" fill="#0f172a" /><circle cx={x} cy="138" r="5" fill="#e2e8f0" /></g>)}
    </>
  );
}

const AREAS = [DiningArea, KitchenArea, BillingArea, DeliveryArea];

/** Banner picture: a restaurant cut open, with one order moving from room to room. */
export default function PosHeroBuilding({ isSaudi }) {
  const [room, setRoom] = useState(0);
  const [touring, setTouring] = useState(true);

  // Walks through the rooms once, then rests on the first one.
  useEffect(() => {
    if (!touring || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setTimeout(() => {
      setRoom((room + 1) % ROOMS.length);
      if (room === ROOMS.length - 1) setTouring(false);
    }, 2600);
    return () => clearTimeout(timer);
  }, [room, touring]);

  const choose = (index) => {
    setTouring(false);
    setRoom(index);
  };

  const notes = [
    'The order is taken at the table',
    'The kitchen screen shows it right away',
    `The counter prints the bill: ${isSaudi ? money(138, true) : money(945)}`,
    isSaudi ? 'HungerStation, Jahez and Keeta orders join in' : 'Swiggy and Zomato orders join in',
  ];
  const [tokenX, tokenY] = ROOMS[room].token;

  return (
    <div role="group" aria-label="A restaurant with its dining, kitchen, billing and delivery areas connected" className="w-full">
      <svg viewBox="0 0 480 400" className="block w-full" aria-hidden="true">
        <rect x="142" y="0" width="196" height="40" rx="6" fill="#003324" />
        <text x="240" y="28" textAnchor="middle" fontSize="23" fontWeight="800" fill="#fff">Restaurant</text>
        <rect x="4" y="36" width="472" height="18" rx="4" fill="#9a3412" />
        <rect x="12" y="50" width="456" height="338" fill="#fff" />
        {ROOMS.map(({ name, x, y }, i) => {
          const Area = AREAS[i];
          return (
            <g key={name} transform={`translate(${x} ${y})`} onClick={() => choose(i)} className="cursor-pointer">
              <Area />
              {i === 1 && [0, 1, 2].map((t) => <rect key={t} x={169 + t * 12} y="22" width="10" height={[26, 18, 22][t]} rx="1.5" fill={t === 0 && room === 1 ? '#fb923c' : '#e2e8f0'} />)}
              <rect width="216" height="160" fill="#fff" className="transition-opacity duration-700 motion-reduce:transition-none" opacity={i === room ? 0 : 0.5} />
            </g>
          );
        })}
        {Array.from({ length: 19 }, (_, i) => <path key={i} d={`M${12 + i * 24} 212h24v18a12 9 0 0 1-24 0Z`} fill={i % 2 ? '#fff' : '#ea580c'} />)}
        <rect x="0" y="384" width="480" height="14" rx="4" fill="#475569" />
        <g className="transition-transform duration-1000 ease-in-out motion-reduce:transition-none" style={{ transform: `translate(${tokenX}px, ${tokenY}px)` }}>
          <circle r="21" fill="#ea580c" stroke="#fff" strokeWidth="4" />
          <ClipboardList x="-12" y="-12" width="24" height="24" color="#fff" />
        </g>
      </svg>
      <div className="mt-4 grid grid-cols-4 gap-1">
        {ROOMS.map(({ name, Icon }, i) => (
          <button key={name} type="button" aria-pressed={i === room} onClick={() => choose(i)} className={`flex flex-col items-center gap-1 border-b-4 pb-2 text-xs font-bold transition-colors sm:text-sm ${i === room ? 'border-orange-600 text-slate-900' : 'border-transparent text-slate-600 hover:text-slate-900'}`}>
            <Icon size={20} aria-hidden="true" />
            {name}
          </button>
        ))}
      </div>
      <span className="mt-3 block text-center text-sm font-semibold text-slate-800 sm:text-base">{notes[room]}</span>
    </div>
  );
}
