'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Moon, Pause, Play, Sun, Sunset } from 'lucide-react';
import { useLoop } from '../billsoft/billing/shared';

// One example day. Hours run 0–24; the night shift passes midnight.
const SHIFTS = [
  { name: 'Morning', hours: '6 am – 2 pm', start: 6, staff: 140, icon: Sun, color: '#f59e0b', text: 'text-amber-700' },
  { name: 'Evening', hours: '2 pm – 10 pm', start: 14, staff: 180, icon: Sunset, color: '#ea580c', text: 'text-crm-dark' },
  { name: 'Night', hours: '10 pm – 6 am', start: 22, staff: 120, icon: Moon, color: '#004731', text: 'text-brand-800' },
];
const SLOTS = 48; // half hours
const DAY_MS = 30000;
const HOLD_MS = 6000; // how long a clicked shift stays before the clock moves on

const shiftAt = (hour) => (hour >= 6 && hour < 14 ? 0 : hour >= 14 && hour < 22 ? 1 : 2);

// In the first half hour of a shift the outgoing team is still handing over.
const FLOOR = Array.from({ length: SLOTS }, (_, i) => {
  const hour = i / 2;
  const shift = shiftAt(hour);
  const handover = hour === SHIFTS[shift].start;
  const outgoing = (shift + 2) % 3;
  return { shift, handover, outgoing, leaving: handover ? SHIFTS[outgoing].staff : 0, staff: SHIFTS[shift].staff };
});

// Noon sits at the top and midnight at the bottom, like the sun.
const angleOf = (hour) => (hour - 12) * 15;
const point = (hour, radius) => {
  const a = (angleOf(hour) * Math.PI) / 180;
  return [(200 + radius * Math.sin(a)).toFixed(2), (200 - radius * Math.cos(a)).toFixed(2)];
};
const arc = (from, radius) => {
  const [x1, y1] = point(from + 0.12, radius);
  const [x2, y2] = point(from + 7.88, radius);
  return `M${x1} ${y1} A${radius} ${radius} 0 0 1 ${x2} ${y2}`;
};
const BASE = 138;
const barEnd = (staff) => BASE + (staff / 320) * 56;

const timeLabel = (slot) => {
  const h = Math.floor(slot / 2);
  return `${h % 12 || 12}:${slot % 2 ? '30' : '00'} ${h < 12 ? 'am' : 'pm'}`;
};

export default function ShiftClock() {
  const [stageRef, playing] = useLoop();
  const handRef = useRef(null);
  const hourRef = useRef(12.5);
  const holdUntil = useRef(0);
  const [slot, setSlot] = useState(25);
  const [paused, setPaused] = useState(false);

  const moveTo = useCallback((hour) => {
    hourRef.current = hour;
    handRef.current?.setAttribute('transform', `rotate(${angleOf(hour).toFixed(2)} 200 200)`);
    setSlot(Math.floor(hour * 2) % SLOTS);
  }, []);

  useEffect(() => {
    if (!playing || paused) return undefined;
    let frame;
    let last = performance.now();
    const tick = (now) => {
      const step = Math.min(now - last, 100);
      last = now;
      // Slow down while two shifts share the floor, so the handover can be read.
      const pace = FLOOR[Math.floor(hourRef.current * 2) % SLOTS].handover ? 0.2 : 1;
      if (now >= holdUntil.current) moveTo((hourRef.current + (step / DAY_MS) * 24 * pace) % 24);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, paused, moveTo]);

  const pickShift = (i) => {
    holdUntil.current = performance.now() + HOLD_MS;
    moveTo((SHIFTS[i].start + 4) % 24);
  };

  const now = FLOOR[slot];
  const shift = SHIFTS[now.shift];

  return (
    <div ref={stageRef} className="mx-auto w-full max-w-md lg:max-w-lg">
      <div className="relative">
        <svg viewBox="0 0 400 400" className="block h-auto w-full" role="img" aria-label="A 24-hour clock showing how many people are on the floor in the morning, evening and night shifts.">
          <circle cx="200" cy="200" r="132" fill="#ffffff" />
          {FLOOR.map((s, i) => {
            const [x1, y1] = point(i / 2 + 0.25, BASE);
            const [x2, y2] = point(i / 2 + 0.25, barEnd(s.staff));
            const [x3, y3] = point(i / 2 + 0.25, barEnd(s.staff) + 3);
            const [x4, y4] = point(i / 2 + 0.25, barEnd(s.staff + s.leaving));
            return (
              <g key={i} strokeWidth={i === slot ? 13 : 9} opacity={s.shift === now.shift ? 1 : 0.35} className="transition-opacity duration-500">
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={SHIFTS[s.shift].color} />
                {s.handover && <line x1={x3} y1={y3} x2={x4} y2={y4} stroke={SHIFTS[s.outgoing].color} />}
              </g>
            );
          })}
          {SHIFTS.map((s, i) => (
            <path
              key={s.name}
              d={arc(s.start, 126)}
              fill="none"
              stroke={s.color}
              strokeWidth="5"
              strokeLinecap="round"
              opacity={i === now.shift ? 1 : 0.3}
              className="transition-opacity duration-500"
            />
          ))}
          {[['12 pm', 12], ['6 pm', 18], ['12 am', 0], ['6 am', 6]].map(([label, hour]) => {
            const [x, y] = point(hour, hour % 12 ? 98 : 108);
            return (
              <text key={label} x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize="13" fontWeight="600" fill="#475569">
                {label}
              </text>
            );
          })}
          <g ref={handRef} transform={`rotate(${angleOf(12.5)} 200 200)`}>
            <circle cx="200" cy="74" r="9" fill="#0f172a" stroke="#ffffff" strokeWidth="3" />
          </g>
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center" aria-hidden="true">
          <span className="font-heading text-2xl font-bold tabular-nums text-slate-900 sm:text-5xl">{timeLabel(slot)}</span>
          <span className="text-xs font-semibold tabular-nums text-slate-700 sm:mt-1 sm:text-lg">{now.staff + now.leaving} on the floor</span>
          <span className={`text-xs font-semibold tabular-nums sm:text-base ${shift.text}`}>{now.handover ? `${now.leaving} out, ${now.staff} in` : `${shift.name} shift`}</span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 border-t border-slate-300">
        {SHIFTS.map((s, i) => {
          const active = i === now.shift;
          const Icon = s.icon;
          return (
            <button
              key={s.name}
              type="button"
              onClick={() => pickShift(i)}
              aria-label={`Show the ${s.name.toLowerCase()} shift, ${s.hours}, ${s.staff} people`}
              className={`-mt-px flex min-w-0 flex-col items-start border-t-4 px-1 pt-3 text-left transition-colors duration-300 sm:px-3 ${active ? 'border-current' : 'border-transparent'} ${s.text}`}
            >
              <span className="flex items-center gap-1.5 text-sm font-bold text-slate-900 sm:text-base">
                <Icon size={16} className={`shrink-0 ${s.text}`} aria-hidden="true" />
                {s.name}
              </span>
              <span className="text-xs text-slate-600 sm:text-sm">{s.hours}</span>
              <span className="text-xs font-semibold text-slate-800 sm:text-sm">{s.staff} people</span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-slate-600">
        <span>Example of one working day</span>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Play the clock' : 'Pause the clock'}
          className="flex h-9 w-9 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-white motion-reduce:hidden"
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
    </div>
  );
}
