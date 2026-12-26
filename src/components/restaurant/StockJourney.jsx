'use client';

import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { SectionHead, useLoop } from '../billsoft/billing/shared';

// One example delivery: 20 kg ordered, 18 kg arrive, 5 kg go on to the kitchen
const STEPS = [
  { name: 'Order', text: 'Send the purchase order to your supplier by email or as a PDF: 20 kg of chicken.', store: 0, kitchen: 0 },
  { name: 'Receive', text: 'Only 18 kg arrive. Enter what came, and your stock goes up by exactly that.', store: 18, kitchen: 0 },
  { name: 'Store', text: 'Every place has its own count: main store, kitchen, bar, cold room or pastry.', store: 18, kitchen: 0 },
  { name: 'Kitchen', text: 'Move 5 kg to the kitchen. The store goes down, and the kitchen goes up.', store: 13, kitchen: 5 },
];
const LAST = STEPS.length - 1;
const RECIPES = [
  ['A recipe for every dish', 'Link the ingredients that go into one portion.'],
  ['Preparation loss counted', 'Whole chicken becomes cleaned chicken. Set how much is lost in trimming and cooking.'],
  ['Stock goes down by itself', 'Each dish sold takes its ingredients off your stock and keeps your food cost up to date.'],
];

const PICTURES = [
  // Supplier's van
  <g key="van">
    <path d="M6 18 h32 v26 h-32 z" fill="#ffffff" />
    <path d="M38 26 h11 l9 9 v9 h-20 z" fill="#fbbf24" />
    <path d="M42 29 h6 l6 6 h-12 z" fill="#bae6fd" />
    <circle cx="18" cy="46" r="6" fill="#334155" /><circle cx="18" cy="46" r="2.5" fill="#e2e8f0" />
    <circle cx="47" cy="46" r="6" fill="#334155" /><circle cx="47" cy="46" r="2.5" fill="#e2e8f0" />
    <path d="M12 28 h20 M12 35 h13" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" />
  </g>,
  // Crate on a scale
  <g key="scale">
    <path d="M18 14 h28 v16 h-28 z" fill="#d6a15c" /><path d="M18 22 h28" stroke="#a16207" strokeWidth="2" />
    <path d="M10 30 h44 v5 h-44 z" fill="#e2e8f0" />
    <path d="M18 35 h28 l5 18 h-38 z" fill="#ffffff" />
    <circle cx="32" cy="44" r="6.5" fill="#fed7aa" /><path d="M32 44 l3 -4" stroke="#c2410c" strokeWidth="2.5" strokeLinecap="round" />
  </g>,
  // Shelves
  <g key="shelf">
    <path d="M10 10 v44 M54 10 v44" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
    <path d="M10 28 h44 M10 48 h44" stroke="#ffffff" strokeWidth="4" />
    <path d="M16 14 h13 v12 h-13 z M34 34 h15 v12 h-15 z" fill="#fbbf24" />
    <circle cx="38" cy="20" r="5" fill="#fb7185" /><circle cx="47" cy="20" r="5" fill="#84cc16" />
    <path d="M16 34 h11 v12 h-11 z" fill="#7dd3fc" />
  </g>,
  // Pot on the stove
  <g key="pot">
    <path d="M24 8 q-5 5 0 9 M33 6 q-5 5 0 10 M42 8 q-5 5 0 9" stroke="#a7f3d0" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <path d="M14 24 h36 v14 q0 6 -6 6 h-24 q-6 0 -6 -6 z" fill="#ffffff" />
    <path d="M9 28 h5 M50 28 h5" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
    <path d="M12 21 h40" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
    <path d="M22 54 q-3 -5 2 -8 q5 4 2 8 z M37 54 q-3 -5 2 -8 q5 4 2 8 z" fill="#fb923c" />
  </g>,
];

export default function StockJourney() {
  const [ref, playing] = useLoop();
  const reduced = useReducedMotion();
  const [picked, setPicked] = useState(null);
  const [auto, setAuto] = useState(0);
  const step = picked ?? (reduced ? LAST : auto);

  useEffect(() => {
    if (!playing || picked !== null) return undefined;
    const timer = setTimeout(() => setAuto((auto + 1) % STEPS.length), 4200);
    return () => clearTimeout(timer);
  }, [playing, picked, auto]);

  const { store, kitchen } = STEPS[step];

  return (
    <section id="stock" className="section-padding pre-footer-cta-dark bg-brand-600">
      <div className="site-container">
        <SectionHead label="Stock and Recipes" title="Follow Every Kilo You Buy" tagline="From the supplier’s order to the kitchen, and down to each portion." />
        <div ref={ref} className="mx-auto max-w-4xl">
          <div className="relative">
            <span className="absolute inset-x-8 top-8 h-1 bg-brand-800 sm:inset-x-20 sm:top-12" aria-hidden="true">
              <span className="block h-full bg-amber-400 transition-all duration-700" style={{ width: `${(step / LAST) * 100}%` }} />
            </span>
            <div className="relative grid grid-cols-4">
              {STEPS.map(({ name }, i) => (
                <button key={name} type="button" onClick={() => setPicked(i)} aria-pressed={i === step} className="group flex min-w-0 flex-col items-center gap-2 text-sm font-bold text-white sm:text-lg">
                  <span className={`flex h-16 w-16 items-center justify-center rounded-full border-4 bg-brand-800 transition-colors duration-500 sm:h-24 sm:w-24 ${i === step ? 'border-amber-400' : i < step ? 'border-amber-500' : 'border-brand-300 group-hover:border-white'}`}>
                    <svg viewBox="0 0 64 60" className="w-9 sm:w-14" aria-hidden="true">{PICTURES[i]}</svg>
                  </span>
                  {name}
                </button>
              ))}
            </div>
          </div>

          {/* All texts share one place, so the page does not jump */}
          <div className="mx-auto mt-6 grid max-w-xl text-center">
            {STEPS.map(({ name, text }, i) => (
              <p key={name} aria-hidden={i !== step} className={`col-start-1 row-start-1 transition-opacity duration-300 ${i === step ? 'opacity-100' : 'invisible opacity-0'}`}>{text}</p>
            ))}
          </div>
          <dl className="mt-4 flex justify-center gap-10 text-center text-sm text-brand-100 sm:text-base">
            {[['Main store', store], ['Kitchen', kitchen]].map(([place, kilos]) => (
              <div key={place} className="flex flex-col-reverse">
                <dt>{place}</dt>
                <dd className="text-2xl font-bold tabular-nums text-white">{kilos} kg</dd>
              </div>
            ))}
          </dl>
          <span className="mt-3 block text-center text-sm text-brand-100">An example delivery</span>
        </div>

        <ul className="mx-auto mt-10 grid max-w-6xl gap-6 border-t border-brand-400 pt-10 text-left sm:grid-cols-3 sm:gap-8">
          {RECIPES.map(([title, text]) => (
            <li key={title}>
              <h3 className="mb-2">{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
