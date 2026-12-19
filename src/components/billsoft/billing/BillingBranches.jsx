'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, KeyRound, Network, Store, User, UserCog } from 'lucide-react';
import { Reveal, SectionHead, useLoop } from './shared';

const STEP_MS = 2800;
const SPRING = { type: 'spring', stiffness: 320, damping: 24 };

// Small pictures beside each point. `on` plays them while their card is highlighted.
function PermissionSwitches({ on }) {
  return (
    <span className="flex w-24 items-center justify-end gap-1.5">
      {[true, false, true].map((allowed, i) => {
        const enabled = on ? allowed : !allowed;
        return (
          <span key={i} className={`flex h-4 w-7 items-center rounded-full p-0.5 transition-colors duration-300 ${enabled ? 'bg-billsoft' : 'bg-slate-300'}`}>
            <motion.span
              initial={false}
              animate={{ x: enabled ? 12 : 0 }}
              transition={{ ...SPRING, delay: on ? i * 0.18 : 0 }}
              className="h-3 w-3 rounded-full bg-white"
            />
          </span>
        );
      })}
    </span>
  );
}

function BranchIcons({ on, step }) {
  return [0, 1, 2].map((i) => (
    <motion.span
      key={i}
      initial={false}
      animate={{ scale: on ? [1, 1.25, 1] : 1 }}
      transition={{ duration: 0.4, delay: on ? 0.35 + i * step : 0 }}
      className={`flex h-5 w-5 items-center justify-center rounded-md transition-colors duration-300 ${on ? 'bg-billsoft text-white' : 'bg-blue-100 text-billsoft'}`}
      style={{ transitionDelay: on ? `${0.35 + i * step}s` : '0s' }}
    >
      <Store size={12} />
    </motion.span>
  ));
}

function LinkedBranches({ on, icon: Icon, step }) {
  return (
    <span className="flex w-24 items-center justify-end">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
        <Icon size={16} />
      </span>
      <svg viewBox="0 0 36 68" className="w-9 shrink-0" style={{ height: 68 }} fill="none">
        {['M2 34 C 20 34, 14 10, 34 10', 'M2 34 L 34 34', 'M2 34 C 20 34, 14 58, 34 58'].map((d, i) => (
          <g key={d} strokeWidth="2" strokeLinecap="round">
            <path d={d} className="stroke-blue-200" />
            <motion.path
              d={d}
              className="stroke-billsoft"
              initial={false}
              animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
              transition={{ duration: on ? 0.45 : 0.2, delay: on ? i * step : 0 }}
            />
          </g>
        ))}
      </svg>
      <span className="flex shrink-0 flex-col gap-1">
        <BranchIcons on={on} step={step} />
      </span>
    </span>
  );
}

const POINTS = [
  { icon: KeyRound, text: 'Role-based permissions', visual: (on) => <PermissionSwitches on={on} /> },
  { icon: UserCog, text: 'Assign users to multiple branches', visual: (on) => <LinkedBranches on={on} icon={User} step={0.4} /> },
  { icon: Network, text: 'True multi-branch operations from one login', visual: (on) => <LinkedBranches on={on} icon={KeyRound} step={0} /> },
];

// Paths follow the golden links in the illustration (800 x 600), hub to branch.
const LINKS = [
  'M412 283 C 380 262, 350 245, 318 222',
  'M412 283 C 440 268, 475 245, 528 222',
  'M412 283 C 395 315, 345 335, 290 347',
  'M412 283 C 420 330, 455 355, 525 380',
];

export default function BillingBranches({ onOpenDemoModal }) {
  const [ref, looping] = useLoop();
  const [listRef, listLooping] = useLoop();
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!listLooping || hovering) return undefined;
    const timer = setTimeout(() => setActive((i) => (i + 1) % POINTS.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [listLooping, hovering, active]);

  // Mouse only: a hovered card plays its picture and holds the highlight.
  const handleEnter = (event, i) => {
    if (event.pointerType !== 'mouse') return;
    setHovering(true);
    setActive(i);
  };

  return (
    <section id="branches" className="scroll-mt-20 border-y border-slate-200 bg-indigo-50 section-padding-sm !py-10 lg:!py-14">
      <div className="site-container">
        <SectionHead
          label="Users & Multi-Branch"
          title="Right Access. Every Branch."
          tagline="Give each user only what they need — across all locations."
        />

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="text-left lg:col-span-5">
            <Reveal>
              <p className="mb-6">
                Control who can see and do what with a clear permission page. Assign one user to multiple branches and
                run your full multi-branch setup from a single system.
              </p>
            </Reveal>
            <ul ref={listRef} onPointerLeave={() => setHovering(false)} className="mb-6 space-y-3">
              {POINTS.map(({ icon: Icon, text, visual }, i) => {
                const isActive = i === active;
                return (
                  <Reveal key={text} as="li" delay={i * 0.1} y={16}>
                    <div
                      onPointerEnter={(event) => handleEnter(event, i)}
                      data-active={isActive}
                      className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border bg-white px-4 py-3 card-shadow-blue"
                    >
                      <motion.span
                        initial={false}
                        animate={{ opacity: isActive ? 1 : 0 }}
                        transition={{ duration: 0.5 }}
                        className="absolute inset-0 bg-gradient-to-r from-blue-100 via-white to-white"
                        aria-hidden="true"
                      />
                      <motion.span
                        initial={false}
                        animate={{ scale: isActive ? 1.06 : 1 }}
                        transition={SPRING}
                        className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-500 ${
                          isActive ? 'bg-billsoft text-white' : 'bg-blue-100 text-billsoft'
                        }`}
                      >
                        <Icon size={22} className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
                      </motion.span>
                      <span className="relative grow text-base font-semibold text-slate-900">{text}</span>
                      <span className="relative hidden h-16 shrink-0 items-center sm:flex" aria-hidden="true">
                        {visual(isActive)}
                      </span>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
            <button type="button" onClick={onOpenDemoModal} className="billsoft-primary-btn-blue w-full sm:w-auto">
              <span>Set Up Your Team</span>
              <ArrowRight size={17} className="shrink-0" />
            </button>
          </div>

          <Reveal className="order-first lg:order-none lg:col-span-7">
            <div ref={ref} className="relative overflow-hidden rounded-3xl" style={{ aspectRatio: 4 / 3 }}>
              <Image
                src="/home-draft/ind-multibranch.webp"
                alt="Four branches linked to one central system"
                fill
                sizes="(min-width: 1024px) 58vw, 92vw"
                className="object-cover"
              />
              {looping && (
                <svg viewBox="0 0 800 600" className="absolute inset-0 h-full w-full" aria-hidden="true">
                  {LINKS.map((d, i) => (
                    <motion.path
                      key={d}
                      d={d}
                      fill="none"
                      className="stroke-indigo-600"
                      strokeWidth="6"
                      strokeLinecap="round"
                      initial={{ pathLength: 0.14, pathOffset: 0, opacity: 0 }}
                      animate={{ pathOffset: [0, 0.86], opacity: [0, 1, 1, 0] }}
                      transition={{ duration: 1.6, delay: i * 0.45, repeat: Infinity, repeatDelay: 0.8, ease: 'easeInOut' }}
                    />
                  ))}
                  <motion.circle
                    cx="412"
                    cy="283"
                    fill="none"
                    className="stroke-indigo-600"
                    strokeWidth="3"
                    initial={{ r: 14, opacity: 0.8 }}
                    animate={{ r: 46, opacity: 0 }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
                  />
                </svg>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
