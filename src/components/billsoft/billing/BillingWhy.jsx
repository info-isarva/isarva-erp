'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import PapersToBill from './PapersToBill';
import { LazyVisual, Reveal, SectionHead, useLoop } from './shared';

// `beats`: when each part of the point's scene plays (ms). `length`: how long the scene stays.
const POINTS = [
  { text: 'Easy billing with GST, barcode, and ready invoice templates', beats: [1500, 2900, 4300, 5300], length: 7800 },
  { text: 'Full sales and purchase flow — from quote to payment', beats: [1200, 2600], length: 5200 },
  { text: 'Live stock and multi-branch control', beats: [900, 1600, 2400], length: 5200 },
  { text: 'Clear dashboard with trends, P&L, and AI insights', beats: [600, 1500, 2300], length: 5400 },
  { text: 'Share invoices on Email and WhatsApp; sync with Tally when needed', beats: [600, 1400, 2200], length: 5400 },
];
const LAST_BEAT = 9;

export default function BillingWhy() {
  const [ref, playing] = useLoop();
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [picked, setPicked] = useState(false);
  const moving = playing && !hovering && !picked;

  useEffect(() => {
    if (reduced) setPhase(LAST_BEAT);
  }, [reduced]);

  // Beats inside the current scene.
  useEffect(() => {
    if (!playing) return undefined;
    setPhase(0);
    const timers = POINTS[step].beats.map((ms, i) => setTimeout(() => setPhase(i + 1), ms));
    return () => timers.forEach(clearTimeout);
  }, [playing, step]);

  // Moves on by itself until the visitor points at a line; a click keeps that point open.
  useEffect(() => {
    if (!moving) return undefined;
    const timer = setTimeout(() => goTo((step + 1) % POINTS.length), POINTS[step].length);
    return () => clearTimeout(timer);
  }, [moving, step]);

  function goTo(next) {
    if (next === step) return;
    setStep(next);
    setPhase(reduced ? LAST_BEAT : 0);
  }

  return (
    <section id="why-isarva" className="scroll-mt-20 bg-white section-padding-sm !py-10 lg:!py-14">
      <div className="site-container">
        <SectionHead
          label="Why Isarva Billing Software"
          title="Why Isarva Is the Smart Choice for Small Businesses"
          tagline="Simple to start, strong enough to grow with you."
        />

        <div ref={ref} className="grid grid-cols-1 gap-x-10 gap-y-5 lg:grid-cols-2">
          <Reveal className="text-left lg:self-end">
            <p>
              Isarva Billing Software helps small and mid-size businesses manage daily billing without confusion. You
              get sales, purchase, stock, payments, and reports in one place — so your team spends less time on
              paperwork and more time on customers.
            </p>
          </Reveal>

          <div className="mx-auto w-full max-w-lg lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <LazyVisual ratio="480 / 420">
              <PapersToBill step={step} phase={phase} />
            </LazyVisual>
          </div>

          <div className="text-left">
            <ul className="mb-6" onPointerLeave={() => setHovering(false)}>
              {POINTS.map((point, i) => {
                const active = i === step;
                return (
                  <li key={point.text} className="relative border-b border-slate-200">
                    <button
                      type="button"
                      aria-current={active ? 'true' : undefined}
                      onPointerEnter={(event) => {
                        if (event.pointerType !== 'mouse') return;
                        setHovering(true);
                        goTo(i);
                      }}
                      onClick={() => {
                        setPicked(true);
                        goTo(i);
                      }}
                      className={`block w-full py-3 text-left text-base font-semibold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-billsoft sm:text-lg ${
                        active ? 'text-billsoft' : 'text-slate-600'
                      }`}
                    >
                      {point.text}
                    </button>
                    {active && (
                      <motion.span
                        key={moving ? 'running' : 'held'}
                        initial={{ scaleX: moving ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: moving ? point.length / 1000 : 0, ease: 'linear' }}
                        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-billsoft"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                );
              })}
            </ul>

            <Link href="/why-choose-us" className="btn-brand-outline">
              <span>See Why Businesses Choose Isarva</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
