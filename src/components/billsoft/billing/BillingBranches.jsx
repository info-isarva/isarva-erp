'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, KeyRound, Network, UserCog } from 'lucide-react';
import BranchScene, { BRANCH_BEATS } from './BranchScene';
import { LazyVisual, Reveal, SectionHead, useBeats } from './shared';

const POINTS = [
  { icon: KeyRound, text: 'Role-based permissions' },
  { icon: UserCog, text: 'Assign users to multiple branches' },
  { icon: Network, text: 'True multi-branch operations from one login' },
];

const STAY = 4000; // ms each point stays open

export default function BillingBranches({ onOpenDemoModal }) {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [picked, setPicked] = useState(false);
  const [ref, phase, playing] = useBeats(active, BRANCH_BEATS);
  const moving = playing && !hovering && !picked;

  // Moves on by itself until a point is pointed at; a click or tap keeps that point open.
  useEffect(() => {
    if (!moving) return undefined;
    const timer = setTimeout(() => setActive((active + 1) % POINTS.length), STAY);
    return () => clearTimeout(timer);
  }, [moving, active]);

  return (
    <section id="branches" className="scroll-mt-20 bg-indigo-50 section-padding-sm !py-10 lg:!py-14">
      <div className="site-container">
        <SectionHead
          label="Users & Multi-Branch"
          title="Right Access. Every Branch."
          tagline="Give each user only what they need — across all locations."
        />

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="text-left lg:col-span-5">
            <Reveal>
              <p className="mb-6">
                Control who can see and do what with a clear permission page. Assign one user to multiple branches and
                run your full multi-branch setup from a single system.
              </p>
            </Reveal>

            <ul className="flex flex-col gap-3 lg:mb-6" onPointerLeave={() => setHovering(false)}>
              {POINTS.map(({ icon: Icon, text }, i) => {
                const isActive = i === active;
                return (
                  <li key={text}>
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onPointerEnter={(event) => {
                        if (event.pointerType !== 'mouse') return;
                        setHovering(true);
                        setActive(i);
                      }}
                      onClick={() => {
                        setPicked(true);
                        setActive(i);
                      }}
                      className={`relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border px-4 py-3.5 text-left transition-colors duration-300 ${isActive ? 'border-indigo-300 bg-white card-shadow-indigo' : 'border-transparent bg-white/60 hover:bg-white'}`}
                    >
                      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${isActive ? 'bg-indigo-600 text-white' : 'bg-indigo-100 text-indigo-600'}`}>
                        <Icon size={21} />
                      </span>
                      <span className={`grow text-base font-semibold transition-colors duration-300 ${isActive ? 'text-slate-900' : 'text-slate-600'}`}>{text}</span>
                      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors duration-300 ${isActive ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400'}`}>
                        {i + 1}
                      </span>
                      {isActive && (
                        <motion.span
                          key={moving ? 'running' : 'held'}
                          initial={{ scaleX: moving ? 0 : 1 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: moving ? STAY / 1000 : 0, ease: 'linear' }}
                          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-indigo-600"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="hidden lg:block">
              <TeamButton onClick={onOpenDemoModal} />
            </div>
          </div>

          <Reveal className="lg:col-span-7">
            <div ref={ref} className="mx-auto max-w-xl lg:max-w-none">
              <LazyVisual className="min-h-80">
                <BranchScene step={active} phase={phase} />
              </LazyVisual>
            </div>
          </Reveal>
        </div>

        {/* Phones and tablets: the button comes after the screen */}
        <div className="mt-6 flex justify-center lg:hidden">
          <TeamButton onClick={onOpenDemoModal} />
        </div>
      </div>
    </section>
  );
}

function TeamButton({ onClick }) {
  return (
    <button type="button" onClick={onClick} className="billsoft-primary-btn-blue w-full sm:w-auto">
      <span>Set Up Your Team</span>
      <ArrowRight size={17} className="shrink-0" />
    </button>
  );
}
