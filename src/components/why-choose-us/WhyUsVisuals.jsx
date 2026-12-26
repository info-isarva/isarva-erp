'use client';

import React, { useEffect, useState } from 'react';
import { Calculator, Flag, Handshake, Package, ShieldCheck, Store, Users } from 'lucide-react';
import FlagIcon from '../FlagIcon';

const GLIDE = 'transition-all duration-700 ease-out motion-reduce:transition-none';
const LINK = 'border-b-4 px-1 py-2 text-sm font-bold transition-colors';
const linkState = (on) => (on ? 'border-emerald-600 text-slate-900' : 'border-transparent text-slate-600 hover:text-slate-900');

/* Hero: separate tools join like a puzzle into one system */

const PIECES = [
  { name: 'POS', Icon: Store, fill: '#ea580c' },
  { name: 'Inventory', Icon: Package, fill: '#0369a1' },
  { name: 'Accounts', Icon: Calculator, fill: '#047857' },
  { name: 'Payroll', Icon: Users, fill: '#7c3aed' },
  { name: 'GST & VAT', Icon: ShieldCheck, fill: '#003324' },
  { name: 'CRM', Icon: Handshake, fill: '#be123c' },
];
const TILT = [-7, 5, 8, 6, -6, -8];

/** Outline of one 100 x 100 piece. Each side is 0 (flat), 1 (tab out) or -1 (notch in), clockwise from the top. */
const pieceOutline = (sides) => sides.reduce((path, side, i) => {
  const [x, y] = [[1, 0], [0, 1], [-1, 0], [0, -1]][i];
  if (!side) return `${path}l${100 * x} ${100 * y}`;
  return `${path}l${36 * x} ${36 * y}a15 15 0 1 ${side > 0 ? 1 : 0} ${28 * x} ${28 * y}l${36 * x} ${36 * y}`;
}, 'M0 0') + 'z';

const PUZZLE = PIECES.map((piece, i) => {
  const col = i % 3;
  const row = Math.floor(i / 3);
  const across = (c) => ((c + row) % 2 ? -1 : 1);
  const down = col % 2 ? -1 : 1;
  return { ...piece, col, row, outline: pieceOutline([row ? -down : 0, col < 2 ? across(col) : 0, row ? 0 : down, col ? -across(col - 1) : 0]) };
});

export function SystemPuzzle() {
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setJoined(true), 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div role="group" aria-label="Separate business tools joining into one system" className="mx-auto w-full max-w-lg lg:max-w-none">
      <svg viewBox="0 0 380 280" className="block w-full" aria-hidden="true">
        {PUZZLE.map(({ name, Icon, fill, col, row, outline }, i) => {
          const x = 90 + col * 100 + (joined ? 0 : (col - 1) * 28);
          const y = 90 + row * 100 + (joined ? 0 : (row ? 1 : -1) * 24);
          return (
            <g key={name} className={GLIDE} style={{ transform: `translate(${x}px, ${y}px) rotate(${joined ? 0 : TILT[i]}deg)` }}>
              <path d={outline} transform="translate(-50 -50)" fill={fill} stroke="#fff" strokeWidth="2.5" />
              <Icon x="-13" y="-24" width="26" height="26" color="#fff" />
              <text y="24" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">{name}</text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
        <button type="button" aria-pressed={!joined} onClick={() => setJoined(false)} className={`${LINK} ${linkState(!joined)}`}>Separate tools</button>
        <button type="button" aria-pressed={joined} onClick={() => setJoined(true)} className={`${LINK} ${linkState(joined)}`}>One system</button>
      </div>
    </div>
  );
}

/* Pillar 1: a rubber stamp for each country's tax rules */

const RULES = [['IN', 'India', 'GST'], ['SA', 'Saudi Arabia', 'ZATCA']];

function TaxStamp() {
  const [active, setActive] = useState(0);

  return (
    <div role="group" aria-label="Tax rules covered in India and Saudi Arabia">
      <svg viewBox="0 0 320 210" className="block w-full" aria-hidden="true">
        {RULES.map(([code, , rule], i) => (
          <g key={code} className={GLIDE} style={{ transform: `translate(${i ? 226 : 94}px, 120px) rotate(${i ? 9 : -9}deg) scale(${i === active ? 1 : 0.8})` }} color={i === active ? '#047857' : '#94a3b8'} fill="none" stroke="currentColor">
            <circle r="72" strokeWidth="6" />
            <circle r="60" strokeWidth="2" strokeDasharray="4 5" />
            <text y="9" textAnchor="middle" fontSize="32" fontWeight="800" fill="currentColor" stroke="none">{rule}</text>
            <text y="32" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor" stroke="none">READY</text>
          </g>
        ))}
        <g className={GLIDE} style={{ transform: `translate(${active ? 226 : 94}px, 0px)` }}>
          <circle cy="16" r="15" fill="#92400e" />
          <path d="M-8 26H8L14 54H-14Z" fill="#b45309" />
          <rect x="-34" y="52" width="68" height="13" rx="4" fill="#1e293b" />
        </g>
      </svg>
      <div className="mt-2 flex justify-center gap-6">
        {RULES.map(([code, country], i) => (
          <button key={code} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className={`flex items-center gap-2 ${LINK} ${linkState(i === active)}`}>
            <FlagIcon country={code} className="h-3.5 w-5" />
            {country}
          </button>
        ))}
      </div>
    </div>
  );
}

/* Pillar 2: a vault door that locks and unlocks */

function VaultDoor() {
  const [open, setOpen] = useState(false);

  return (
    <div role="group" aria-label="Vault that opens only for approved people">
      <svg viewBox="0 0 320 220" className="block w-full" aria-hidden="true">
        <rect x="52" y="4" width="216" height="212" rx="16" fill="#0c4a6e" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((turn) => (
          <g key={turn} transform={`translate(160 110) rotate(${turn})`}>
            <rect x="-9" y="-6" width="18" height="24" rx="3" fill="#fbbf24" className={GLIDE} style={{ transform: `translateY(${open ? -80 : -98}px)` }} />
          </g>
        ))}
        <circle cx="160" cy="110" r="82" fill="#bae6fd" stroke="#075985" strokeWidth="7" />
        <circle cx="160" cy="110" r="62" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="3" />
        <g className="transition-transform duration-1000 ease-in-out motion-reduce:transition-none" style={{ transform: `translate(160px, 110px) rotate(${open ? 180 : 0}deg)` }}>
          <path d="M0-46V46M-40-23L40 23M-40 23L40-23" stroke="#0c4a6e" strokeWidth="9" strokeLinecap="round" />
          <circle r="33" fill="none" stroke="#0c4a6e" strokeWidth="8" />
          <circle r="13" fill={open ? '#059669' : '#e11d48'} stroke="#fff" strokeWidth="3" />
        </g>
      </svg>
      <div className="mt-2 flex justify-center gap-6">
        <button type="button" aria-pressed={!open} onClick={() => setOpen(false)} className={`${LINK} ${linkState(!open)}`}>Unknown person</button>
        <button type="button" aria-pressed={open} onClick={() => setOpen(true)} className={`${LINK} ${linkState(open)}`}>Approved user</button>
      </div>
      <span className="mt-1 block text-center text-sm text-slate-700" aria-live="polite">{open ? 'Unlocked, and written to the audit trail' : 'Stays locked'}</span>
    </div>
  );
}

/* Pillar 3: two stacks of coins, 10 against 4 */

const STACKS = [
  { name: 'Legacy ERP', coins: 10, x: 92, top: '#cbd5e1', side: '#64748b' },
  { name: 'ISARVA ERP', coins: 4, x: 228, top: '#fcd34d', side: '#d97706' },
];

function CoinStacks() {
  return (
    <div role="group" aria-label="Three year cost: ISARVA ERP is 60 percent lower than legacy ERP">
      <svg viewBox="0 0 320 226" className="block w-full" aria-hidden="true">
        {STACKS.map(({ name, coins, x, top, side }) => (
          <g key={name}>
            {Array.from({ length: coins }, (_, i) => {
              const y = 176 - i * 16;
              return (
                <g key={i}>
                  <path d={`M${x - 48} ${y}v12a48 14 0 0 0 96 0v-12z`} fill={side} stroke="#fff" strokeWidth="1.5" />
                  <ellipse cx={x} cy={y} rx="48" ry="14" fill={top} stroke="#fff" strokeWidth="1.5" />
                </g>
              );
            })}
            <text x={x} y="222" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0f172a">{name}</text>
          </g>
        ))}
        <path d="M168 32H228V88M219 78L228 90L237 78" fill="none" stroke="#7c3aed" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="244" y="54" fontSize="28" fontWeight="800" fill="#6d28d9">60%</text>
        <text x="246" y="73" fontSize="14" fontWeight="700" fill="#6d28d9">lower</text>
      </svg>
      <span className="mt-2 block text-center text-sm text-slate-700">Total cost over 3 years</span>
    </div>
  );
}

/* Pillar 4: climbing to go-live in four steps */

const CLIMB = [
  { x: 52, y: 176, note: 'Your old data is cleaned and moved' },
  { x: 122, y: 136, note: 'Departments move over in phases' },
  { x: 178, y: 92, note: 'Old and new systems run side by side' },
  { x: 236, y: 48, note: 'Staff are trained and you are live' },
];

function GoLiveClimb() {
  const [step, setStep] = useState(3);

  return (
    <div role="group" aria-label="Four steps to going live">
      <svg viewBox="0 0 320 210" className="block w-full rounded-2xl bg-sky-100" aria-hidden="true">
        <circle cx="62" cy="48" r="24" fill="#fcd34d" />
        <path d="M0 210L88 112L132 150L236 40L320 142V210Z" fill="#d6d3d1" />
        <path d="M0 210L52 176L122 136L178 92L236 48L290 126L320 150V210Z" fill="#0f766e" />
        <path d="M236 48L208 69L224 74L238 66L252 80L258 80Z" fill="#fff" />
        <path d="M52 176L122 136L178 92L236 48" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="1 8" strokeLinecap="round" />
        {CLIMB.map(({ x, y }, i) => (
          <circle key={x} cx={x} cy={y} r="8" fill={i <= step ? '#ea580c' : '#fff'} stroke="#fff" strokeWidth="3" />
        ))}
        <g className={GLIDE} style={{ transform: `translate(${CLIMB[step].x}px, ${CLIMB[step].y}px)` }}>
          <Flag x="-4" y="-40" width="36" height="36" color="#c2410c" fill="#fb923c" />
        </g>
      </svg>
      <div className="mt-3 flex justify-center gap-2">
        {CLIMB.map(({ note }, i) => (
          <button key={note} type="button" aria-pressed={i === step} aria-label={`Step ${i + 1}: ${note}`} onClick={() => setStep(i)} className={`h-10 w-10 rounded-full text-sm font-bold transition-colors ${i === step ? 'bg-orange-700 text-white' : 'bg-slate-200 text-slate-800 hover:bg-slate-300'}`}>{i + 1}</button>
        ))}
      </div>
      <span className="mt-2 block text-center text-sm text-slate-700" aria-live="polite">{CLIMB[step].note}</span>
    </div>
  );
}

export const PILLAR_VISUALS = [TaxStamp, VaultDoor, CoinStacks, GoLiveClimb];
