'use client';

import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useLoop } from '../billsoft/billing/shared';

// The picture is 1200 wide with a station every 240. Phones see a 900px wide picture that follows one chair.
const STATIONS = ['Material', 'Welding', 'Assembly', 'Quality check', 'Dispatch'];
const FIRST = 120;
const STEP = 240;
const PHONE_WIDTH = 900;
const BELT = 262;
const FLOOR = 336;

const MOVE = 'transform 1100ms cubic-bezier(0.45, 0, 0.25, 1)';
const stationX = (index) => FIRST + index * STEP;

// Fades in and drops the last few pixels into place
function Part({ shown, drop = 0, children }) {
  return (
    <g className="transition-all duration-500 ease-out" style={{ opacity: shown ? 1 : 0, transform: `translateY(${shown ? 0 : -drop}px)` }}>
      {children}
    </g>
  );
}

function Seat() {
  return (
    <>
      <path d="M-22 -72 L-28 -112" stroke="#ea580c" strokeWidth="11" strokeLinecap="round" />
      <rect x="-28" y="-66" width="58" height="11" rx="5" fill="#ea580c" />
    </>
  );
}

// `stage`: how many stations are finished with this chair
function Chair({ stage }) {
  return (
    <>
      <Part shown={stage < 2}>
        <path d="M-40 -4 h80 M-40 -11 h80 M-32 -18 h64" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
        <rect x="-24" y="-31" width="48" height="9" rx="2" fill="#fdba74" />
      </Part>
      <Part shown={stage >= 2}>
        <path d="M-25 -2 L-19 -58 L-28 -114 M27 -2 L22 -58 M-19 -58 H22 M-23 -24 H25" fill="none" stroke="#64748b" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </Part>
      <Part shown={stage >= 3} drop={34}>
        <Seat />
      </Part>
      <Part shown={stage >= 4} drop={14}>
        <circle cx="4" cy="-84" r="13" fill="#047857" />
        <path d="M-2 -84 l4 5 l8 -9" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </Part>
    </>
  );
}

function Worker({ x, shirt, skin, reach }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x="-19" y="172" width="38" height="96" rx="15" fill={shirt} />
      <path d="M-19 204 h38 M-19 218 h38" stroke="#fde68a" strokeWidth="6" />
      <circle cy="152" r="15" fill={skin} />
      <path d="M-17 149 a17 17 0 0 1 34 0 z" fill="#facc15" />
      <path d="M-21 149 h42" stroke="#eab308" strokeWidth="5" strokeLinecap="round" />
      <g style={{ transform: `rotate(${reach ? 0 : -38}deg)`, transformOrigin: '-12px 188px', transition: 'transform 450ms ease-out' }}>
        <path d="M-12 188 L-42 202" stroke={shirt} strokeWidth="12" strokeLinecap="round" />
        <circle cx="-46" cy="204" r="7" fill={skin} />
      </g>
    </g>
  );
}

function StoreRack() {
  return (
    <>
      <path d="M36 112 v150 M204 112 v150" stroke="#3b82f6" strokeWidth="7" />
      <path d="M32 150 h176 M32 204 h176" stroke="#f97316" strokeWidth="7" />
      {[50, 66, 82, 98].map((x) => <circle key={x} cx={x} cy="139" r="7" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="3" />)}
      {[58, 74, 90].map((x) => <circle key={x} cx={x} cy="126" r="7" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="3" />)}
      <path d="M124 142 h70 M124 132 h70 M130 122 h58" stroke="#fdba74" strokeWidth="8" />
      <rect x="48" y="172" width="42" height="28" rx="3" fill="#d6a15c" />
      <path d="M69 172 v28" stroke="#a16207" strokeWidth="3" />
      <rect x="148" y="176" width="44" height="24" rx="3" fill="#d6a15c" />
      <path d="M170 176 v24" stroke="#a16207" strokeWidth="3" />
    </>
  );
}

function WeldingArm({ working }) {
  const turn = (degrees, origin) => ({ transform: `rotate(${degrees}deg)`, transformOrigin: origin, transition: 'transform 500ms ease-in-out' });
  return (
    <>
      <rect x="420" y="222" width="52" height="40" rx="6" fill="#64748b" />
      <g style={turn(working ? 0 : 16, '446px 220px')}>
        <path d="M446 220 L440 128" stroke="#facc15" strokeWidth="20" strokeLinecap="round" />
        <g style={turn(working ? 0 : 20, '440px 128px')}>
          <path d="M440 128 L388 168" stroke="#facc15" strokeWidth="16" strokeLinecap="round" />
          <path d="M388 168 L380 192" stroke="#64748b" strokeWidth="8" strokeLinecap="round" />
        </g>
        <circle cx="440" cy="128" r="9" fill="#64748b" />
      </g>
      <circle cx="446" cy="220" r="11" fill="#475569" />
      <g className={working ? 'motion-safe:animate-pulse' : ''} style={{ opacity: working ? 1 : 0, transition: 'opacity 200ms' }}>
        <path d="M378 184 l4 12 l12 -4 l-6 11 l11 6 l-12 3 l3 12 l-10 -7 l-7 10 l-3 -12 l-12 2 l8 -10 l-10 -8 l13 -2 z" fill="#fb923c" />
        <circle cx="380" cy="205" r="7" fill="#fef9c3" />
      </g>
    </>
  );
}

function CheckGate({ passed }) {
  const light = passed ? '#10b981' : '#fbbf24';
  return (
    <>
      <path d="M776 262 v-134 q0 -12 12 -12 h104 q12 0 12 12 v134" fill="none" stroke="#3b82f6" strokeWidth="14" />
      <rect x="796" y="74" width="88" height="40" rx="8" fill="#ffffff" stroke="#93c5fd" strokeWidth="4" />
      <circle cx="818" cy="94" r="9" style={{ fill: light, transition: 'fill 300ms' }} />
      <path d="M838 88 h32 M838 101 h20" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
      <path d="M790 134 h100" strokeWidth="5" strokeLinecap="round" style={{ stroke: light, transition: 'stroke 300ms' }} />
    </>
  );
}

// Drawn in two parts, so the chair stands on the truck and behind its side board
function TruckBack() {
  return (
    <>
      <path d="M1160 296 v-104 h46 q10 0 14 9 l24 48 q4 8 4 16 v31 z" fill="#2563eb" />
      <path d="M1178 208 h26 l19 38 h-45 z" fill="#dbeafe" />
      <rect x="1014" y="272" width="150" height="24" fill="#93c5fd" />
      <path d="M1164 272 v-52" stroke="#1d4ed8" strokeWidth="8" />
    </>
  );
}

function TruckFront() {
  return (
    <>
      <rect x="1010" y="276" width="154" height="30" rx="4" fill="#3b82f6" />
      <path d="M1022 291 h130" stroke="#bfdbfe" strokeWidth="4" />
      <rect x="1010" y="304" width="238" height="9" fill="#475569" />
      {[1052, 1204].map((x) => (
        <React.Fragment key={x}>
          <circle cx={x} cy="316" r="21" fill="#475569" />
          <circle cx={x} cy="316" r="9" fill="#e2e8f0" />
        </React.Fragment>
      ))}
    </>
  );
}

export default function AssemblyLine() {
  const [ref, playing] = useLoop();
  const reduced = useReducedMotion();
  // Every beat the belt moves one station on, then each station does its work
  const [beat, setBeat] = useState({ count: 0, worked: true });
  const { count } = beat;
  const worked = beat.worked || reduced;

  useEffect(() => {
    if (!playing) return undefined;
    const timer = beat.worked
      ? setTimeout(() => setBeat({ count: beat.count + 1, worked: false }), 1900)
      : setTimeout(() => setBeat({ count: beat.count, worked: true }), 1250);
    return () => clearTimeout(timer);
  }, [playing, beat]);

  const camera = count % STATIONS.length;
  const cameraX = (stationX(camera) * PHONE_WIDTH) / 1200;
  const made = 390 + (count % 111);

  return (
    <div ref={ref}>
      <div className="mx-auto w-full max-w-7xl" role="img" aria-label="A chair factory: steel and wood move along a belt, are welded, assembled and checked, and the finished chairs go onto a truck.">
        <div style={{ minWidth: PHONE_WIDTH, transform: `translateX(min(0px, max(100vw - ${PHONE_WIDTH}px, 50vw - ${cameraX}px)))`, transition: MOVE }}>
          <svg viewBox="0 40 1200 350" className="block h-auto w-full overflow-visible" aria-hidden="true">
            <rect x="-1500" y={FLOOR} width="4200" height="60" fill="#fed7aa" />
            <rect x="-1500" y={FLOOR} width="4200" height="5" fill="#fdba74" />

            <StoreRack />
            <WeldingArm working={worked} />
            <Worker x={664} shirt="#0f766e" skin="#c68642" reach={worked} />
            <CheckGate passed={worked} />
            <TruckBack />

            {[-1300, -1060, -820, -580, -340, -100, 60, 180, 300, 420, 540, 660, 780, 900, 975].map((x) => (
              <path key={x} d={`M${x} ${BELT + 18} V${FLOOR}`} stroke="#94a3b8" strokeWidth="9" />
            ))}
            <rect x="-1500" y={BELT} width="2492" height="24" rx="12" fill="#64748b" />
            <path d={`M-1500 ${BELT + 12} H984`} stroke="#cbd5e1" strokeWidth="6" strokeDasharray="6 24" style={{ strokeDashoffset: -count * STEP, transition: 'stroke-dashoffset 1100ms cubic-bezier(0.45, 0, 0.25, 1)' }} />

            {[5, 4, 3, 2, 1, 0].map((station) => {
              const id = count - station;
              const last = Math.min(station, 4);
              const waiting = station === 0 && !worked;
              return (
                <g
                  key={id}
                  style={{
                    transform: `translate(${stationX(last)}px, ${last === 4 ? BELT + 16 : BELT}px) translateY(${waiting ? -70 : 0}px)`,
                    opacity: station === 5 || waiting ? 0 : 1,
                    transition: `${MOVE}, opacity 400ms`,
                  }}
                >
                  <Chair stage={station + (worked ? 1 : 0)} />
                </g>
              );
            })}

            <TruckFront />

            {STATIONS.map((name, index) => (
              <text key={name} x={stationX(index)} y="372" textAnchor="middle" fontSize="21" fontWeight="700" fill="#7c2d12">{name}</text>
            ))}
          </svg>
        </div>
      </div>

      <div className="bg-orange-200 pb-8 pt-2">
        <div className="site-container">
          <div className="mx-auto max-w-md">
            <div className="flex items-baseline justify-between gap-4 text-sm font-semibold text-orange-900">
              <span>Example order: 500 chairs</span>
              <span className="tabular-nums">{made} made</span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full bg-white">
              <div className="h-full origin-left rounded-full bg-brand-600 transition-transform duration-500" style={{ transform: `scaleX(${made / 500})` }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
