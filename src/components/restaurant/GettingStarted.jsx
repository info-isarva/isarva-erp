'use client';

import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { SectionHead, useLoop } from '../billsoft/billing/shared';

// Each step adds its part to the restaurant in the picture
const STEPS = [
  ['Add your restaurant', 'Your company, your branches and your tax details.'],
  ['Build the menu', 'Groups, dishes, prices and add-ons.'],
  ['Set up your tables', 'Create your dining areas and add the tables with their seats.'],
  ['Add your staff', 'Give each person a role and a PIN.'],
  ['Connect printers, enter stock', 'Printers for bills and kitchen orders, then suppliers and ingredients.'],
  ['Try one order, then open', 'Take a test order from table to payment, and start.'],
];
const LAST = STEPS.length - 1;

// A dashed outline marks the place until the part is there
function Part({ shown, outline, children }) {
  return (
    <>
      {outline && <path d={outline} fill="none" stroke="#6ee7b7" strokeWidth="2" strokeDasharray="5 5" strokeLinecap="round" className={`transition-opacity duration-500 ${shown ? 'opacity-0' : 'opacity-100'}`} />}
      <g className="transition-all duration-500 ease-out" style={{ opacity: shown ? 1 : 0, transform: `translateY(${shown ? 0 : -16}px)` }}>{children}</g>
    </>
  );
}

function Crate({ x, y, fruit }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[9, 23, 37].map((cx) => <circle key={cx} cx={cx} cy="2" r="8" fill={fruit} />)}
      <rect width="46" height="24" y="4" rx="2" fill="#d6a15c" />
      <path d="M0 12 h46 M0 20 h46" stroke="#a16207" strokeWidth="2" />
    </g>
  );
}

function Worker({ x, shirt, skin, hair, chef }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M-7 214 v26 M7 214 v26" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
      <rect x="-14" y="182" width="28" height="40" rx="11" fill={shirt} />
      <circle cy="170" r="11" fill={skin} />
      {chef ? (
        <path d="M-10 166 v-8 q-7 -10 4 -12 q6 -7 12 0 q11 2 4 12 v8 z" fill="#ffffff" stroke="#cbd5e1" />
      ) : (
        <path d="M-11 170 a11 11 0 0 1 22 0 q-11 -8 -22 0" fill={hair} />
      )}
      {!chef && <path d="M-9 200 h18 v20 h-18 z" fill="#ffffff" />}
    </g>
  );
}

function Restaurant({ step }) {
  const open = step === LAST;
  const glass = { fill: open ? '#fde68a' : '#dbeafe', transition: 'fill 500ms' };
  return (
    <svg viewBox="0 0 400 256" className="mx-auto block h-auto w-full max-w-sm lg:max-w-none" aria-hidden="true">
      <rect y="240" width="400" height="8" rx="4" fill="#6ee7b7" />

      <rect x="90" y="66" width="220" height="174" fill="#ffedd5" />
      <rect x="82" y="58" width="236" height="12" rx="3" fill="#fdba74" />
      <rect x="104" y="156" width="58" height="46" rx="3" stroke="#ffffff" strokeWidth="4" style={glass} />
      <rect x="238" y="156" width="58" height="46" rx="3" stroke="#ffffff" strokeWidth="4" style={glass} />
      <path d="M174 240 v-78 q0 -8 8 -8 h36 q8 0 8 8 v78 z" fill="#0f766e" />
      <rect x="183" y="164" width="34" height="38" rx="3" style={glass} />
      <circle cx="217" cy="214" r="3" fill="#fde68a" />

      <Part shown={step >= 0}>
        <rect x="104" y="78" width="192" height="36" rx="8" fill="#006c4b" />
        <text x="200" y="103" textAnchor="middle" fontSize="20" fontWeight="700" fill="#ffffff">Your Restaurant</text>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path key={i} d={`M${84 + i * 29} 122 h29 v16 a14.5 10 0 0 1 -29 0 z`} fill={i % 2 ? '#ffffff' : '#ea580c'} />
        ))}
      </Part>

      <Part shown={step >= 1} outline="M246 190 h46 l8 50 h-62 z">
        <path d="M246 190 h46 l8 50 h-62 z" fill="#0f766e" stroke="#d6a15c" strokeWidth="4" strokeLinejoin="round" />
        <text x="269" y="209" textAnchor="middle" fontSize="15" fontWeight="700" fill="#ffffff">Menu</text>
        <path d="M253 218 h22 M282 218 h4 M252 227 h18 M283 227 h4" stroke="#99f6e4" strokeWidth="3" strokeLinecap="round" />
      </Part>

      <Part shown={step >= 2} outline="M10 200 h64 M42 200 v38 M14 238 v-54 M70 238 v-54">
        <path d="M12 186 v52 M12 216 h16 v22 M72 186 v52 M72 216 h-16 v22" fill="none" stroke="#b45309" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M42 204 v34 M32 239 h20" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
        <rect x="16" y="198" width="52" height="7" rx="3" fill="#d6a15c" />
      </Part>

      <Part shown={step >= 3}>
        <Worker x={116} shirt="#7c3aed" skin="#e0ac7e" hair="#3b2417" />
        <Worker x={150} shirt="#f8fafc" skin="#c68642" chef />
      </Part>

      <Part shown={step >= 4} outline="M328 212 h60 v28 h-60 z M340 184 h46 v28 h-46 z">
        <path d="M34 184 v-14 h16 v14 z" fill="#ffffff" stroke="#cbd5e1" />
        <rect x="28" y="182" width="28" height="16" rx="3" fill="#2563eb" />
        <Crate x={324} y={212} fruit="#ef4444" />
        <Crate x={351} y={184} fruit="#84cc16" />
        <Crate x={372} y={212} fruit="#f59e0b" />
      </Part>

      <Part shown={open}>
        <path d="M82 60 Q50 74 6 34 M318 60 Q350 74 394 34" fill="none" stroke="#475569" strokeWidth="2" />
        {[[14, 41, '#ea580c'], [34, 55, '#2563eb'], [56, 63, '#f59e0b'], [344, 63, '#f59e0b'], [366, 55, '#2563eb'], [386, 41, '#ea580c']].map(([x, y, color]) => (
          <path key={x} d={`M${x - 8} ${y - 2} h16 l-8 17 z`} fill={color} />
        ))}
        <rect x="178" y="172" width="44" height="22" rx="5" fill="#ffffff" stroke="#006c4b" strokeWidth="2" />
        <text x="200" y="188" textAnchor="middle" fontSize="15" fontWeight="700" fill="#006c4b">Open</text>
        <path d="M18 96 h56 v56 l-7 5 l-7 -5 l-7 5 l-7 -5 l-7 5 l-7 -5 l-7 5 l-7 -5 l-7 5 z" fill="#ffffff" stroke="#a7f3d0" strokeWidth="2" />
        <text x="46" y="114" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">Order 1</text>
        <circle cx="46" cy="133" r="11" fill="#047857" />
        <path d="M41 133 l4 4 l7 -8" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </Part>
    </svg>
  );
}

export default function GettingStarted() {
  const [stageRef, playing] = useLoop();
  const reduced = useReducedMotion();
  const [picked, setPicked] = useState(null);
  const [auto, setAuto] = useState(0);
  const step = picked ?? (reduced ? LAST : auto);

  useEffect(() => {
    if (!playing || picked !== null) return undefined;
    const timer = setTimeout(() => setAuto(auto === LAST ? 0 : auto + 1), auto === LAST ? 5000 : 2200);
    return () => clearTimeout(timer);
  }, [playing, picked, auto]);

  return (
    <section id="getting-started" className="section-padding bg-brand-50">
      <div className="site-container">
        <SectionHead label="Getting Started" title="From Empty Screen to First Order" tagline="Six steps, in the order you will do them." />

        <div ref={stageRef} className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-4 lg:grid-cols-2 lg:gap-16">
          {/* On phones the picture stays in view above the steps */}
          <div className="sticky top-20 z-10 bg-brand-50 py-3 lg:static lg:py-0">
            <Restaurant step={step} />
          </div>

          <ol className="text-left">
            {STEPS.map(([title, text], i) => {
              const on = i === step;
              const done = i < step || step === LAST;
              return (
                <li key={title} className={`relative flex gap-4 rounded-xl p-3 transition-colors duration-300 ${on ? 'bg-white' : 'hover:bg-brand-100'}`}>
                  {i < LAST && <span className={`absolute -bottom-3 left-7 top-12 w-0.5 transition-colors duration-500 ${i < step ? 'bg-brand-600' : 'bg-brand-200'}`} aria-hidden="true" />}
                  <span className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors duration-500 ${on || done ? 'bg-brand-600 text-white' : 'bg-brand-200 text-slate-900'}`} aria-hidden="true">
                    {done ? <Check size={18} strokeWidth={3} /> : i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="mb-1">
                      <button type="button" aria-pressed={on} onClick={() => setPicked(i)} className="text-left after:absolute after:inset-0 after:rounded-xl">
                        {title}
                      </button>
                    </h3>
                    <p>{text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
