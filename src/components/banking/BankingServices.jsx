'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Landmark } from 'lucide-react';
import { CorporateRoom, InvestmentRoom, Person, RetailRoom } from './BankFloors';

// From isarvait.com. Left out until confirmed: "major" retail banks and work on core banking systems.
const FLOORS = [
  {
    title: 'Investment Banking',
    text: 'We are equipped with a team of technology and domain experts who offer timely consulting and business planning. We have enabled Investment Bankers to restructure their existing outdated systems, evaluate and reduce risks, and deliver tailored services to customers.',
    Room: InvestmentRoom,
    back: 'bg-violet-100',
  },
  {
    title: 'Corporate Banking',
    text: 'We have rich experience working with Corporate Banking clientele. We worked with various corporate banking systems, like enhancement of existing systems, and implementation of off-the-shelf corporate banking products.',
    Room: CorporateRoom,
    back: 'bg-blue-100',
  },
  {
    title: 'Retail Banking',
    text: 'We are assisting retail banks with transforming their operations and offering different services to their clientele, by utilizing verified business models and approaches to give Application Consultation, Implementation, Transformation, and Testing services.',
    Room: RetailRoom,
    back: 'bg-emerald-100',
  },
];
const RIDE = 4000; // ms the lift stays on a floor

// A bank cut open: one service on every floor, and a lift that stops at each of them.
export default function BankingServices() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.3 });
  const calm = useReducedMotion();
  const [floor, setFloor] = useState(2);
  const [held, setHeld] = useState(false);
  const riding = inView && !held && !calm;

  useEffect(() => {
    if (!riding) return undefined;
    const timer = setTimeout(() => setFloor((now) => (now + FLOORS.length - 1) % FLOORS.length), RIDE);
    return () => clearTimeout(timer);
  }, [riding, floor]);

  return (
    <section id="services" className="scroll-mt-20 overflow-hidden bg-sky-50 section-padding-sm !py-10 lg:!py-14">
      <div className="site-container">
        <div className="section-header">
          <span className="section-eyebrow">Inside the bank</span>
          <h2>Our Banking Services</h2>
          <p>Specialized solutions for different banking segments</p>
        </div>

        <div ref={ref} className="mx-auto max-w-5xl">
          <div className="relative" aria-hidden="true">
            <svg viewBox="0 0 1000 110" preserveAspectRatio="none" className="block h-12 w-full sm:h-20 lg:h-24">
              <path d="M0 110 L500 0 L1000 110 Z" fill="#1d56c0" />
              <path d="M150 110 L500 32 L850 110 Z" fill="#f6ead2" />
            </svg>
            <Landmark className="absolute bottom-1 left-1/2 h-5 w-5 -translate-x-1/2 text-blue-700 sm:h-9 sm:w-9 lg:h-11 lg:w-11" />
          </div>
          <div className="h-4 rounded-sm bg-blue-700" aria-hidden="true" />

          <div className="relative mx-2 border-x-8 border-amber-200 bg-white sm:mx-4 lg:pl-24">
            {/* Lift, on wide screens */}
            <div className="absolute inset-y-0 left-0 hidden w-24 border-r-8 border-amber-200 bg-slate-200 lg:block" aria-hidden="true">
              <span className="absolute inset-y-0 left-1/2 w-0.5 bg-slate-400" />
              <motion.div
                className="absolute inset-x-2 flex h-1/3 items-end pb-3"
                initial={false}
                animate={{ top: `${(floor * 100) / FLOORS.length}%` }}
                transition={calm ? { duration: 0 } : { duration: 1, ease: 'easeInOut' }}
              >
                <svg viewBox="0 0 72 120" className="h-auto w-full">
                  <rect x="2" y="2" width="68" height="116" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="4" />
                  <Person x={34} y={40} shirt="#2563eb" skin={1} />
                </svg>
              </motion.div>
            </div>

            <ul className="grid text-left lg:auto-rows-fr">
              {FLOORS.map(({ title, text, Room, back }, i) => (
                <li
                  key={title}
                  onPointerEnter={(event) => {
                    if (event.pointerType !== 'mouse') return;
                    setHeld(true);
                    setFloor(i);
                  }}
                  onPointerLeave={() => setHeld(false)}
                  className={`grid items-center border-amber-200 lg:grid-cols-12 ${i ? 'border-t-8' : ''}`}
                >
                  <div className={`flex h-full items-end px-3 pt-3 lg:col-span-5 ${back}`}>
                    <Room lit={floor === i} />
                  </div>
                  <div className="p-5 sm:p-6 lg:col-span-7 lg:px-8">
                    <h3 className="mb-2">{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="h-3 rounded-sm bg-amber-300 sm:mx-2" aria-hidden="true" />
          <div className="h-3 rounded-sm bg-slate-300" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
