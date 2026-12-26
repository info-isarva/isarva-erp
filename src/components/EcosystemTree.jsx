'use client';

import React, { useState } from 'react';
import { Boxes, HeartHandshake, ReceiptText, Users, UtensilsCrossed } from 'lucide-react';

// `branch` runs from the roots to the product, in the 520 x 500 drawing.
const PRODUCTS = [
  { name: 'Billing', Icon: ReceiptText, color: '#1d4ed8', x: 128, y: 122, branch: 'M260 432V330C260 250 150 240 128 122' },
  { name: 'POS', Icon: UtensilsCrossed, color: '#c2410c', x: 260, y: 62, branch: 'M260 432V62' },
  { name: 'CRM', Icon: HeartHandshake, color: '#be123c', x: 392, y: 122, branch: 'M260 432V330C260 250 370 240 392 122' },
  { name: 'HRMS', Icon: Users, color: '#6d28d9', x: 76, y: 256, branch: 'M260 432V360C250 310 150 320 76 256' },
  { name: 'Inventory', Icon: Boxes, color: '#0f766e', x: 444, y: 256, branch: 'M260 432V360C270 310 370 320 444 256' },
];
const LEAVES = [[260, 86, 84], [146, 128, 92], [374, 128, 92], [88, 238, 78], [432, 238, 78], [260, 190, 108]];
const LIGHT_LEAVES = [[222, 60, 34], [106, 100, 32], [414, 98, 34], [60, 212, 26], [462, 212, 26], [198, 170, 30], [326, 176, 34]];

/** One tree, five products: data from the chosen product runs to the roots and out to the rest. */
export default function EcosystemTree() {
  const [active, setActive] = useState(1);
  const others = PRODUCTS.filter((_, i) => i !== active).map((product) => product.name);

  return (
    <div role="group" aria-label="A tree connecting all ISARVA products" className="mx-auto w-full max-w-lg lg:max-w-none">
      <div className="relative">
        <svg viewBox="0 0 520 500" className="block w-full" aria-hidden="true">
          <path d="M4 430C50 520 470 520 516 430Z" fill="#78350f" />
          <path d="M4 430C70 392 450 392 516 430C450 446 70 446 4 430Z" fill="#65a30d" />
          {LEAVES.map(([cx, cy, r]) => <circle key={cx + cy} cx={cx} cy={cy} r={r} fill="#047857" />)}
          {LIGHT_LEAVES.map(([cx, cy, r]) => <circle key={cx + cy} cx={cx} cy={cy} r={r} fill="#059669" />)}
          <path d="M226 424C246 380 242 330 244 262H276C278 330 274 380 294 424Z" fill="#92400e" />
          <g fill="none" strokeLinecap="round">
            {PRODUCTS.map(({ name, branch }) => <path key={name} d={branch} stroke="#92400e" strokeWidth="12" />)}
            <path d={PRODUCTS[active].branch} stroke="#fbbf24" strokeWidth="5" />
          </g>
          {PRODUCTS.map(({ name, branch }, i) => {
            const sending = i === active;
            const times = sending ? '0;0.4;1' : '0;0.45;0.9;1';
            return (
              <circle key={`${name}-${sending}`} r="8" fill="#fde047" stroke="#fff" strokeWidth="2.5" className="motion-reduce:hidden">
                <animateMotion path={branch} dur="3.6s" repeatCount="indefinite" calcMode="linear" keyPoints={sending ? '1;0;0' : '0;0;1;1'} keyTimes={times} />
                <animate attributeName="opacity" dur="3.6s" repeatCount="indefinite" calcMode="discrete" values={sending ? '1;0;0' : '0;1;0;0'} keyTimes={times} />
              </circle>
            );
          })}
          <rect x="112" y="440" width="296" height="40" rx="20" fill="#fde047" />
          <text x="260" y="468" textAnchor="middle" fontSize="23" fontWeight="800" fill="#422006">One connected platform</text>
        </svg>
        {PRODUCTS.map(({ name, Icon, color, x, y }, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
            style={{ left: `${x / 5.2}%`, top: `${y / 5}%` }}
          >
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-full border-4 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none sm:h-16 sm:w-16 ${i === active ? 'scale-110 border-yellow-300 text-white' : 'border-white bg-white'}`}
              style={i === active ? { backgroundColor: color } : { color }}
            >
              <Icon className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
            </span>
            <span className="mt-1 rounded-full bg-white px-2 py-0.5 text-xs font-bold text-slate-900 sm:text-sm">{name}</span>
          </button>
        ))}
      </div>
      <span className="mt-4 block text-center text-sm font-semibold text-slate-800 sm:text-base" aria-live="polite">
        {PRODUCTS[active].name} shares its data with {others.slice(0, -1).join(', ')} and {others.at(-1)}
      </span>
    </div>
  );
}
