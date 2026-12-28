'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Activity, Fingerprint, MonitorCheck, Radio } from 'lucide-react';
import { SectionHead, useLoop } from '../billsoft/billing/shared';

// Example readings from one motor. `shake` moves the motor, `wave` is the height of the line
const STATES = [
  { name: 'Healthy', shake: 0.4, wave: 9, vibration: '1.8 mm/s', heat: 48, color: '#047857', text: 'text-emerald-700', on: 'bg-emerald-700 text-white', message: null },
  { name: 'Early sign', shake: 1.4, wave: 24, vibration: '5.2 mm/s', heat: 66, color: '#b45309', text: 'text-amber-800', on: 'bg-amber-400 text-amber-950', message: ['Motor 2', 'Shaking more than usual.', 'Check the bearing.'] },
  { name: 'Act now', shake: 3, wave: 44, vibration: '11.4 mm/s', heat: 88, color: '#be123c', text: 'text-rose-700', on: 'bg-rose-600 text-white', message: ['Motor 2', 'Vibration and heat are high.', 'Stop and repair.'] },
];

const DEVICES = [
  [Activity, 'Vibration sensors', 'Feel early bearing wear, and measure heat at the same spot.'],
  [Radio, 'Data loggers', 'Collect readings from machines and energy meters, and send SMS alerts.'],
  [MonitorCheck, 'Large displays', 'Show live readings where everyone on the floor can see them.'],
  [Fingerprint, 'Fingerprint access', 'Only approved operators can use a machine.'],
];

// Two equal halves, so the line can slide by one half without a jump
function wave(height) {
  const points = Array.from({ length: 97 }, (_, i) => {
    const t = (i % 48) / 48;
    const y = 60 - height * (Math.sin(t * Math.PI * 8) * 0.7 + Math.sin(t * Math.PI * 22) * 0.3);
    return `${i * 10} ${y.toFixed(1)}`;
  });
  return `M${points.join(' L')}`;
}

function Motor({ shake, color, moving }) {
  return (
    <svg viewBox="0 0 320 210" className="mx-auto block h-auto w-full max-w-md" aria-hidden="true">
      <rect x="20" y="184" width="280" height="12" rx="4" fill="#94a3b8" />
      <motion.g
        key={`${shake}-${moving}`}
        animate={moving ? { x: [-shake, shake, -shake] } : { x: 0 }}
        transition={moving ? { duration: 0.14, repeat: Infinity, ease: 'linear' } : { duration: 0 }}
      >
        <path d="M74 184 l14 -28 h118 l14 28 z" fill="#1d4ed8" />
        <rect x="70" y="66" width="154" height="96" rx="14" fill="#3b82f6" />
        {[84, 98, 112, 126].map((y) => <path key={y} d={`M96 ${y} h102`} stroke="#93c5fd" strokeWidth="5" strokeLinecap="round" />)}
        <rect x="108" y="46" width="54" height="22" rx="4" fill="#1d4ed8" />
        <rect x="50" y="78" width="22" height="72" rx="6" fill="#64748b" />
        <rect x="224" y="84" width="20" height="60" rx="5" fill="#64748b" />
        <rect x="244" y="106" width="46" height="16" rx="4" fill="#cbd5e1" />
        <rect x="222" y="56" width="26" height="28" rx="4" fill="#facc15" />
        <circle cx="235" cy="70" r="6" fill={color} />
      </motion.g>
      <g fill="none" stroke={color} strokeWidth="4" strokeLinecap="round">
        <path d="M252 46 q10 -12 0 -24 M264 52 q18 -20 0 -40" />
      </g>
    </svg>
  );
}

export default function MachineWatch() {
  const [ref, playing] = useLoop();
  const reduced = useReducedMotion();
  const [auto, setAuto] = useState(0);
  const [picked, setPicked] = useState(null);
  const now = picked ?? (reduced ? 1 : auto);
  const { name, shake, wave: height, vibration, heat, color, text, message } = STATES[now];

  useEffect(() => {
    if (!playing || picked !== null) return undefined;
    const timer = setTimeout(() => setAuto((auto + 1) % STATES.length), 4200);
    return () => clearTimeout(timer);
  }, [playing, picked, auto]);

  return (
    <section id="machines" className="section-padding scroll-mt-16 overflow-hidden bg-sky-50">
      <div className="site-container" ref={ref}>
        <SectionHead
          label="Machine Monitoring"
          title="Hear From a Machine Before It Stops"
          tagline="Small sensors watch how a machine shakes and heats up. You get a message while there is still time to act."
        />

        <div className="mx-auto flex max-w-md gap-1 rounded-full bg-white p-1">
          {STATES.map(({ name: label, on }, index) => (
            <button key={label} type="button" aria-pressed={now === index} onClick={() => setPicked(index)} className={`flex-1 rounded-full py-2 text-sm font-semibold transition-colors ${now === index ? on : 'text-slate-700 hover:bg-sky-100'}`}>
              {label}
            </button>
          ))}
        </div>

        <div className="mx-auto mt-6 grid max-w-5xl grid-cols-1 items-center gap-6 md:grid-cols-3">
          <div className="md:col-span-2">
            <Motor shake={shake} color={color} moving={playing} />
            <svg viewBox="0 0 480 120" preserveAspectRatio="none" className="mt-2 block h-24 w-full overflow-hidden" aria-hidden="true">
              <path d="M0 60 H480" stroke="#bae6fd" strokeWidth="2" />
              <motion.path
                key={`${now}-${playing}`}
                d={wave(height)}
                fill="none"
                stroke={color}
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
                animate={playing ? { x: [0, -480] } : { x: 0 }}
                transition={playing ? { duration: 5, repeat: Infinity, ease: 'linear' } : { duration: 0 }}
              />
            </svg>
            <div className="mt-3 flex flex-wrap items-baseline justify-center gap-x-8 gap-y-1">
              <span className="text-slate-700">Vibration <b className={`ml-1 text-xl tabular-nums ${text}`}>{vibration}</b></span>
              <span className="text-slate-700">Heat <b className={`ml-1 text-xl tabular-nums ${text}`}>{heat}°C</b></span>
              <span className="text-sm text-slate-600">Example readings</span>
            </div>
          </div>

          <div className="mx-auto w-56 rounded-3xl border-8 border-slate-400 bg-white px-3 pb-6 pt-3 text-left">
            <span className="mx-auto mb-5 block h-1.5 w-12 rounded-full bg-slate-300" aria-hidden="true" />
            <div className="min-h-32" aria-live={picked === null ? 'off' : 'polite'}>
              {message ? (
                <div className={`rounded-2xl rounded-tl-none px-4 py-3 ${now === 2 ? 'bg-rose-100' : 'bg-amber-100'}`}>
                  <span className="block font-bold text-slate-900">{message[0]}</span>
                  <span className="block text-slate-800">{message[1]}</span>
                  <span className="block font-semibold text-slate-900">{message[2]}</span>
                </div>
              ) : (
                <span className="block pt-8 text-center text-slate-600">No messages. {name === 'Healthy' && 'All is well.'}</span>
              )}
            </div>
          </div>
        </div>

        <ul className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-x-10 gap-y-6 text-left sm:grid-cols-2 lg:grid-cols-4">
          {DEVICES.map(([Icon, title, body]) => (
            <li key={title}>
              <Icon size={26} className="mb-2 text-sky-700" aria-hidden="true" />
              <h3 className="mb-1">{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ul>
        <span className="mt-8 block text-center text-sm text-slate-600">These devices are offered with our hardware partner, RDL.</span>
      </div>
    </section>
  );
}
