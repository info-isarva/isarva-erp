'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

// Scroll-in reveal. Vertical only, so nothing sits outside the viewport at 375px.
export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={className}
    >
      {children}
    </Tag>
  );
}

// BillSoft dotted page background with soft blue light, used by the hero only.
export function DotBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(#2563eb 0.75px, transparent 0.75px), radial-gradient(#2563eb 0.75px, transparent 0.75px)',
          backgroundSize: '30px 30px',
          backgroundPosition: '0 0, 15px 15px',
        }}
      />
      <div className="absolute left-1/4 top-12 h-72 w-1/3 rounded-full bg-billsoft/10 blur-3xl" />
      <div className="absolute right-10 top-20 h-72 w-1/4 rounded-full bg-sky-600/10 blur-3xl" />
    </div>
  );
}

// Hero badge: pill label with a live dot.
export function Badge({ children, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-3 rounded-full border border-blue-300/60 bg-blue-50 px-5 py-2 ${className}`}>
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full rounded-full bg-billsoft opacity-75 motion-safe:animate-ping" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-billsoft" />
      </span>
      <span className="section-eyebrow !text-billsoft">{children}</span>
    </span>
  );
}

// `intro`: a paragraph follows, so the heading sits closer to it.
export function SectionHead({ label, title, tagline, intro = false }) {
  return (
    <Reveal className={`section-header ${intro ? '!mb-3' : '!mb-6 lg:!mb-8'}`}>
      <span className="section-eyebrow">{label}</span>
      <h2>{title}</h2>
      <p>{tagline}</p>
    </Reveal>
  );
}

// Decorative picture that is added to the page shortly before it scrolls into view, so its markup is not
// part of the server HTML. `className` / `ratio` reserve the space the picture will take.
export function LazyVisual({ children, className = '', ratio }) {
  const ref = useRef(null);
  const near = useInView(ref, { once: true, margin: '800px 0px' });
  return (
    <div ref={ref} className={className} style={near || !ratio ? undefined : { aspectRatio: ratio }}>
      {near && children}
    </div>
  );
}

// True only while the element is on screen and the visitor allows motion.
export function useLoop() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-80px 0px' });
  const reduced = useReducedMotion();
  return [ref, inView && !reduced];
}

// Counts the beats of the open step while the scene is on screen; `beats` holds the times (ms) of
// each step. With reduced motion every scene shows its finished picture.
export function useBeats(step, beats) {
  const [ref, playing] = useLoop();
  const reduced = useReducedMotion();
  const [beat, setBeat] = useState({ step: 0, phase: 0 });

  useEffect(() => {
    if (reduced) {
      setBeat({ step, phase: 9 });
      return undefined;
    }
    if (!playing) return undefined;
    setBeat({ step, phase: 0 });
    const timers = beats[step].map((ms, i) => setTimeout(() => setBeat({ step, phase: i + 1 }), ms));
    return () => timers.forEach(clearTimeout);
  }, [step, playing, reduced, beats]);

  return [ref, beat.step === step ? beat.phase : 0, playing];
}

// Browser-style frame used around product screenshots.
export function ScreenFrame({ children, className = '' }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-slate-200 bg-white ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-100 px-4 py-2.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
      </div>
      {children}
    </div>
  );
}
