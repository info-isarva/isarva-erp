'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { ArrowRight, Boxes, Check, CheckCircle2, FileCheck2, HeartHandshake, Store, Users, Workflow } from 'lucide-react';

// One sale travelling through every ISARVA module. Static class strings only (Tailwind purge-safe).
const STEPS = [
  {
    module: 'POS',
    title: 'Sale billed',
    detail: 'Table 4 · ₹2,450',
    icon: Store,
    tile: 'bg-pos-light text-pos',
    on: 'border-pos/40 shadow-glow-pos',
    dot: 'bg-pos',
    label: 'text-pos'
  },
  {
    module: 'BillSoft',
    title: 'GST invoice created',
    detail: 'INV-2219 · e-invoice IRN',
    icon: FileCheck2,
    tile: 'bg-billsoft-light text-billsoft',
    on: 'border-billsoft/40 shadow-glow-billsoft',
    dot: 'bg-billsoft',
    label: 'text-billsoft'
  },
  {
    module: 'Inventory',
    title: 'Stock updated',
    detail: 'Recipe items deducted',
    icon: Boxes,
    tile: 'bg-brand-50 text-brand-700',
    on: 'border-brand-500/40 shadow-glow-brand',
    dot: 'bg-brand-600',
    label: 'text-brand-700'
  },
  {
    module: 'HRMS',
    title: 'Incentive logged',
    detail: 'Added to this month’s payroll',
    icon: Users,
    tile: 'bg-hrms-light text-hrms',
    on: 'border-hrms/40 shadow-glow-hrms',
    dot: 'bg-hrms',
    label: 'text-hrms'
  },
  {
    module: 'CRM',
    title: 'Customer profile updated',
    detail: 'Repeat guest · 6th visit',
    icon: HeartHandshake,
    tile: 'bg-crm-light text-crm',
    on: 'border-crm/40 shadow-glow-crm',
    dot: 'bg-crm',
    label: 'text-crm'
  }
];

// Zig-zag grid placement (2 cols × 5 rows) for sm+.
const PLACE = [
  'col-start-1 row-start-1 justify-self-start',
  'col-start-2 row-start-2 justify-self-end',
  'col-start-1 row-start-3 justify-self-start',
  'col-start-2 row-start-4 justify-self-end',
  'col-start-1 row-start-5 justify-self-start'
];

// S-curve through the card centres, built in real pixels so the SVG never stretches
// (a stretched SVG breaks the line-draw animation). Card centres sit at ~19% / 81% across, rows at 10–90%.
function buildPath(w, h) {
  const x = (v) => ((v / 100) * w).toFixed(1);
  const y = (v) => ((v / 100) * h).toFixed(1);
  let d = `M${x(19)} ${y(10)}`;
  for (let i = 0; i < 4; i++) {
    const [a, b] = i % 2 === 0 ? [19, 81] : [81, 19];
    const y1 = 10 + i * 20, y2 = y1 + 20;
    d += ` C${x(a === 19 ? 55 : 45)} ${y(y1)} ${x(a === 19 ? 45 : 55)} ${y(y2)} ${x(b)} ${y(y2)}`;
  }
  return d;
}

const CYCLE = 7000; // ms per loop
const TRAVEL = 0.75; // share of the loop spent travelling; the rest holds the "all synced" state

function StepCard({ step, active, index, compact = false }) {
  const Icon = step.icon;
  return (
    <div
      className={`relative flex items-center gap-3 rounded-2xl border bg-white text-left transition-all duration-500 ${
        compact ? 'p-3' : 'p-3 lg:p-3.5'
      } ${active ? step.on : 'border-slate-200'}`}
    >
      <span
        className={`flex items-center justify-center w-10 h-10 rounded-xl shrink-0 transition-all duration-500 ${step.tile} ${
          active ? '' : 'opacity-50 grayscale'
        }`}
      >
        <Icon size={20} aria-hidden="true" />
      </span>
      <span className={`min-w-0 transition-opacity duration-500 ${active ? '' : 'opacity-50'}`}>
        <span className={`block text-xs font-bold uppercase tracking-wide ${step.label}`}>
          {String(index + 1).padStart(2, '0')} · {step.module}
        </span>
        <span className="block text-sm font-bold text-slate-900">{step.title}</span>
        <span className="block text-xs text-slate-500">{step.detail}</span>
      </span>
      <span
        className={`absolute -top-2 -right-2 flex items-center justify-center w-5 h-5 rounded-full text-white ring-2 ring-white transition-all duration-300 ${
          step.dot
        } ${active ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}
        aria-hidden="true"
      >
        <Check size={12} strokeWidth={3} />
      </span>
    </div>
  );
}

export default function ErpFeaturesHero({ onOpenModal }) {
  const reduce = useReducedMotion();
  const pathRef = useRef(null);
  const boxRef = useRef(null);
  const [size, setSize] = useState({ w: 560, h: 384 });

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width && height) setSize({ w: Math.round(width), h: Math.round(height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const path = buildPath(size.w, size.h);
  const progress = useMotionValue(reduce ? 1 : 0);
  const dotX = useMotionValue(19);
  const dotY = useMotionValue(10);
  const dotLeft = useTransform(dotX, (v) => `${v}%`);
  const dotTop = useTransform(dotY, (v) => `${v}%`);
  const [reached, setReached] = useState(reduce ? STEPS.length : 1);
  const [synced, setSynced] = useState(!!reduce);

  // One clock drives the line, the travelling pulse and which modules are lit.
  useAnimationFrame((time) => {
    if (reduce) {
      // Reduced motion: show the finished journey, no movement
      progress.set(1);
      if (reached !== STEPS.length) setReached(STEPS.length);
      if (!synced) setSynced(true);
      return;
    }
    const t = (time % CYCLE) / CYCLE;
    const p = Math.min(t / TRAVEL, 1);
    progress.set(p);
    const el = pathRef.current;
    if (el) {
      const pt = el.getPointAtLength(p * el.getTotalLength());
      dotX.set((pt.x / size.w) * 100);
      dotY.set((pt.y / size.h) * 100);
    }
    const n = Math.min(STEPS.length, Math.floor(p * (STEPS.length - 1) + 0.02) + 1);
    if (n !== reached) setReached(n);
    const done = p >= 1;
    if (done !== synced) setSynced(done);
  });

  return (
    <section className="relative overflow-clip bg-gradient-to-br from-white via-white to-brand-50/70">
      {/* Soft mint circles (decorative) */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <span className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-brand-50" />
        <span className="absolute -bottom-32 left-1/3 w-72 h-72 rounded-full bg-billsoft-light" />
        <span className="hidden lg:block absolute -top-28 -right-24 w-96 h-96 rounded-full bg-brand-50" />
      </div>

      <div className="site-container section-padding-sm relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16 items-center">
          {/* ── Left: copy ── */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-6 max-w-xl mx-auto lg:mx-0">
            <span data-aos="fade-down" data-aos-duration="600" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50">
              <Workflow size={16} className="text-brand-700" aria-hidden="true" />
              <span className="section-eyebrow">ERP Software Features</span>
            </span>

            <h1 data-aos="fade-up" data-aos-delay="100" data-aos-duration="700">
              Everything your business needs,{' '}
              <span className="relative inline-block text-gradient-brand">
                All in One ERP
                <svg
                  className="absolute -bottom-3 left-1 w-1/2 h-3 text-amber-400"
                  viewBox="0 0 100 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M2 9 Q50 1 98 6" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p data-aos="fade-up" data-aos-delay="200" data-aos-duration="700" className="max-w-md">
              Finance, sales, inventory, HR, payroll and CRM on one connected platform. Every entry updates the rest
              of your business instantly: no re-entry, no spreadsheets, one source of truth.
            </p>

            <div data-aos="fade-up" data-aos-delay="300" data-aos-duration="700" className="flex flex-wrap gap-3 items-center justify-center lg:justify-start">
              <a href="#features" className="btn-brand-primary" id="erp-hero-explore-btn">
                Explore Features <ArrowRight size={16} aria-hidden="true" />
              </a>
              <button
                type="button"
                id="erp-hero-demo-btn"
                className="btn-brand-outline"
                onClick={() => onOpenModal?.('demo', 'ERP')}
              >
                Book a Demo
              </button>
            </div>

            <ul data-aos="fade-up" data-aos-delay="400" data-aos-duration="700" className="flex flex-col items-start sm:flex-row sm:items-center sm:flex-wrap justify-center lg:justify-start gap-2.5 sm:gap-5 pt-1">
              {['All-in-One Platform', 'Scalable for Growth', 'Trusted by Businesses'].map((label) => (
                <li key={label} className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700">
                  <CheckCircle2 size={16} className="text-brand-600 shrink-0" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          {/* ── Right: one sale, five modules ── */}
          <div data-aos="fade-left" data-aos-delay="150" data-aos-duration="800" className="w-full max-w-xl mx-auto">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-5">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-bold uppercase tracking-wide text-slate-700">
                <span className="relative flex w-2 h-2" aria-hidden="true">
                  <span className="absolute inset-0 rounded-full bg-brand-500 animate-ping motion-reduce:animate-none" />
                  <span className="relative w-2 h-2 rounded-full bg-brand-600" />
                </span>
                Example: one sale, every module
              </span>
              <span
                className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-600 text-xs font-bold text-white transition-all duration-500 ${
                  synced ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
                }`}
                aria-hidden={!synced}
              >
                <Check size={14} strokeWidth={3} aria-hidden="true" />
                5 modules synced · 0 re-entry
              </span>
            </div>

            {/* sm+: zig-zag journey with a travelling pulse */}
            <div ref={boxRef} className="relative hidden sm:grid grid-cols-2 grid-rows-5 gap-x-6 h-96">
              <svg
                className="absolute inset-0 w-full h-full overflow-visible"
                viewBox={`0 0 ${size.w} ${size.h}`}
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="erp-journey" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="currentColor" className="text-pos" />
                    <stop offset="30%" stopColor="currentColor" className="text-billsoft" />
                    <stop offset="55%" stopColor="currentColor" className="text-brand-600" />
                    <stop offset="78%" stopColor="currentColor" className="text-hrms" />
                    <stop offset="100%" stopColor="currentColor" className="text-crm" />
                  </linearGradient>
                </defs>
                <path
                  d={path}
                  fill="none"
                  className="text-slate-300"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="3 7"
                  strokeLinecap="round"
                />
                <motion.path
                  ref={pathRef}
                  d={path}
                  fill="none"
                  stroke="url(#erp-journey)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  style={{ pathLength: progress }}
                />
              </svg>

              {/* Travelling pulse at the head of the line */}
              {!reduce && (
                <motion.span
                  className="absolute z-10 -ml-2 -mt-2 flex w-4 h-4 pointer-events-none"
                  style={{ left: dotLeft, top: dotTop }}
                  aria-hidden="true"
                >
                  <span className="absolute inset-0 rounded-full bg-brand-400/50 animate-ping motion-reduce:animate-none" />
                  <span className="relative m-1 w-2 h-2 rounded-full bg-brand-600 ring-2 ring-white" />
                </motion.span>
              )}

              <ol className="contents">
                {STEPS.map((step, i) => (
                  <li key={step.module} className={`relative self-center w-4/5 ${PLACE[i]}`}>
                    <StepCard step={step} index={i} active={i < reached} />
                  </li>
                ))}
              </ol>
            </div>

            {/* Phones: vertical timeline */}
            <ol className="relative sm:hidden flex flex-col gap-3 pl-8">
              <span className="absolute left-3 top-4 bottom-4 w-0.5 rounded-full bg-slate-200" aria-hidden="true" />
              <motion.span
                className="absolute left-3 top-4 bottom-4 w-0.5 rounded-full bg-gradient-to-b from-pos via-billsoft to-crm origin-top"
                style={{ scaleY: progress }}
                aria-hidden="true"
              />
              {STEPS.map((step, i) => (
                <li key={step.module} className="relative">
                  <span
                    className={`absolute -left-6 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full ring-4 ring-white transition-colors duration-300 ${
                      i < reached ? step.dot : 'bg-slate-300'
                    }`}
                    aria-hidden="true"
                  />
                  <StepCard step={step} index={i} active={i < reached} compact />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
