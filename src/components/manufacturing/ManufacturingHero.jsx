'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Cog,
  Factory,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const STATIONS = [
  {
    id: 'bom',
    step: '01',
    title: 'Multi-Level BOM',
    metric: '5+ Levels',
    status: 'Materials Exploded',
    ticker: 'BOM v2.4 • 18 sub-assemblies allocated with 0.4% wastage norm',
    progress: 92,
    icon: Layers,
    accent: 'text-emerald-300',
    glow: 'from-emerald-400 to-teal-300',
    pill: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/35',
  },
  {
    id: 'workcenter',
    step: '02',
    title: 'Work Centers',
    metric: '94% Load',
    status: 'CNC & Assembly Active',
    ticker: 'MO-2048 • 390 / 500 units completed across 6 active work centers',
    progress: 78,
    icon: Cog,
    accent: 'text-teal-300',
    glow: 'from-teal-400 to-cyan-300',
    pill: 'bg-teal-500/20 text-teal-200 border-teal-400/35',
  },
  {
    id: 'jobwork',
    step: '03',
    title: 'Job-Work Sync',
    metric: 'ITC-04',
    status: 'Vendor Challans Live',
    ticker: 'Challan #JW-408 • 380 pcs returned from vendor with auto TDS/GST',
    progress: 86,
    icon: Factory,
    accent: 'text-amber-300',
    glow: 'from-amber-400 to-orange-300',
    pill: 'bg-amber-500/20 text-amber-200 border-amber-400/35',
  },
  {
    id: 'qc',
    step: '04',
    title: 'QC & Dispatch',
    metric: '99.6% Yield',
    status: 'E-Way Bill Synced',
    ticker: 'QC Gate #884 Passed • Finished stock posted & GST IRN ready',
    progress: 99,
    icon: ClipboardCheck,
    accent: 'text-emerald-300',
    glow: 'from-emerald-400 to-lime-300',
    pill: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/35',
  },
];

export default function ManufacturingHero({ onOpenModal }) {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STATIONS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isPaused]);

  const active = STATIONS[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section
      id="overview"
      className="pre-footer-cta-dark relative overflow-hidden bg-gradient-to-br from-[#092019] via-[#004731] to-[#007a55] pt-12 pb-28 sm:pt-16 sm:pb-32 lg:pt-20 lg:pb-36 scroll-mt-20"
    >
      {/* Bold Background Geometric Planes */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <polygon points="720,0 1440,0 1440,720 480,720" fill="#007a55" fillOpacity="0.28" />
        <polygon points="960,0 1440,0 1440,560 720,720" fill="#0d9488" fillOpacity="0.18" />
        <polygon points="460,720 735,0 765,0 495,720" fill="#34d399" fillOpacity="0.14" />
      </svg>

      {/* Subtle Emerald Dot-Grid Texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#6ee7b7 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center">
          {/* Left Column (5 cols): Hero Copy & CTAs */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 mb-6">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="section-eyebrow">
                ISARVA VERTICALS · MANUFACTURING ERP
              </span>
            </div>

            <h1 className="mb-5 w-full">
              Manufacturing Control from{' '}
              <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300 bg-clip-text text-transparent">
                Raw Material to Dispatch
              </span>
            </h1>

            <p className="mb-7 max-w-xl mx-auto lg:mx-0 w-full">
              Manage multi-level Bills of Materials, manufacturing orders, shop-floor job cards, vendor job-work, and stage-wise quality checks — synced directly with Isarva Billing Software for GST &amp; ZATCA accounting.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-8 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onOpenModal('demo', 'Manufacturing ERP')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#005a3e] font-bold text-sm hover:bg-emerald-50 transition-all hover:-translate-y-0.5 whitespace-nowrap w-full sm:w-auto cursor-pointer"
              >
                <span>Book a Manufacturing Demo</span>
                <ArrowRight size={16} className="shrink-0" />
              </button>

              <a
                href="#workflow"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-emerald-500/15 text-white border border-emerald-300/40 font-semibold text-sm hover:bg-emerald-500/25 transition-all hover:-translate-y-0.5 whitespace-nowrap w-full sm:w-auto"
              >
                <span>Explore Production Flow</span>
                <ArrowRight size={16} className="shrink-0" />
              </a>
            </div>

            {/* Trust Checkpoints */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-xs sm:text-sm font-medium text-emerald-100">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-emerald-300 shrink-0" />
                <span>Multi-Level BOM &amp; Job-Work</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={15} className="text-emerald-300 shrink-0" />
                <span>GST E-Way Bill, ITC-04 &amp; ZATCA Ready</span>
              </span>
            </div>
          </div>

          {/* Right Column (7 cols): Kinetic Animated Smart-Factory Orbit Hub */}
          <div
            className="lg:col-span-7 w-full"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="relative rounded-3xl border border-emerald-300/25 bg-[#061a13]/60 backdrop-blur-md p-5 sm:p-7 overflow-hidden card-shadow-dark-emerald">
              {/* Top Live Pulse Header */}
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 mb-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-xs font-semibold text-emerald-200">
                  <Activity size={13} className="text-emerald-300" />
                  <span>ISARVA Smart Factory Core</span>
                </div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-200/80">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Real-Time Shop-Floor Sync</span>
                </div>
              </div>

              {/* Interactive Spatial Circuit Area */}
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-4 items-center py-2">
                {/* Animated SVG Circuit Connectors (Desktop) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 600 300"
                  className="hidden md:block absolute inset-0 w-full h-full pointer-events-none"
                >
                  <defs>
                    <linearGradient id="pulseLine" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#34d399" stopOpacity="0.15" />
                      <stop offset="50%" stopColor="#5eead4" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>

                  {/* Top-Left to Center */}
                  <path
                    id="path-tl"
                    d="M 155 68 Q 230 70 285 135"
                    fill="none"
                    stroke="url(#pulseLine)"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                  {/* Bottom-Left to Center */}
                  <path
                    id="path-bl"
                    d="M 155 232 Q 230 230 285 165"
                    fill="none"
                    stroke="url(#pulseLine)"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                  {/* Top-Right to Center */}
                  <path
                    id="path-tr"
                    d="M 445 68 Q 370 70 315 135"
                    fill="none"
                    stroke="url(#pulseLine)"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                  {/* Bottom-Right to Center */}
                  <path
                    id="path-br"
                    d="M 445 232 Q 370 230 315 165"
                    fill="none"
                    stroke="url(#pulseLine)"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />

                  {!shouldReduceMotion && (
                    <>
                      <circle r="4" fill="#34d399">
                        <animateMotion dur="2.6s" repeatCount="indefinite">
                          <mpath href="#path-tl" />
                        </animateMotion>
                      </circle>
                      <circle r="4" fill="#fbbf24">
                        <animateMotion dur="3.1s" repeatCount="indefinite" begin="0.7s">
                          <mpath href="#path-bl" />
                        </animateMotion>
                      </circle>
                      <circle r="4" fill="#5eead4">
                        <animateMotion dur="2.8s" repeatCount="indefinite" begin="0.3s">
                          <mpath href="#path-tr" />
                        </animateMotion>
                      </circle>
                      <circle r="4" fill="#6ee7b7">
                        <animateMotion dur="2.4s" repeatCount="indefinite" begin="1.1s">
                          <mpath href="#path-br" />
                        </animateMotion>
                      </circle>
                    </>
                  )}
                </svg>

                {/* Left Pair of Orbital Stations (01 & 03) */}
                <div className="md:col-span-4 flex flex-col gap-4 relative z-10">
                  {[STATIONS[0], STATIONS[2]].map((station) => {
                    const idx = STATIONS.findIndex((s) => s.id === station.id);
                    const isActive = idx === activeIndex;
                    const Icon = station.icon;
                    return (
                      <button
                        key={station.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`relative rounded-2xl p-3.5 text-left border transition-all cursor-pointer ${
                          isActive
                            ? 'bg-emerald-950/90 border-emerald-300/70'
                            : 'bg-[#092019]/75 border-emerald-400/20 hover:border-emerald-300/45'
                        }`}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="mfgStationHalo"
                            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                            className="absolute inset-0 rounded-2xl ring-2 ring-emerald-300/60 bg-emerald-400/10 pointer-events-none"
                          />
                        )}
                        <div className="relative z-10 flex items-center justify-between gap-2 mb-2">
                          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center shrink-0">
                            <Icon size={17} className={station.accent} />
                          </div>
                          <span className={`px-2 py-0.5 rounded-full border text-xs font-bold ${station.pill}`}>
                            {station.metric}
                          </span>
                        </div>
                        <div className="relative z-10 text-sm font-bold text-white">
                          {station.title}
                        </div>
                        <div className="relative z-10 text-xs text-emerald-100/75 mt-0.5">
                          {station.status}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Centerpiece: Rotating Precision Kinetic Core Hub */}
                <div className="md:col-span-4 flex items-center justify-center py-4 relative z-10">
                  <div className="relative w-48 h-48 sm:w-52 sm:h-52 flex items-center justify-center">
                    {/* Outer Rotating Precision Dashed Ring */}
                    <motion.div
                      aria-hidden="true"
                      animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                      transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-0 rounded-full border-2 border-dashed border-emerald-300/35"
                    />

                    {/* Middle Counter-Rotating Segmented Ring */}
                    <motion.div
                      aria-hidden="true"
                      animate={shouldReduceMotion ? undefined : { rotate: -360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-3 rounded-full border-2 border-t-amber-300/75 border-r-emerald-300/45 border-b-teal-300/65 border-l-transparent"
                    />

                    {/* Breathing Pulse Aura */}
                    <motion.div
                      aria-hidden="true"
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { scale: [1, 1.07, 1], opacity: [0.35, 0.65, 0.35] }
                      }
                      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-7 rounded-full bg-emerald-400/20 blur-md"
                    />

                    {/* Core Center Dial */}
                    <div className="relative z-10 w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-[#092019]/95 border border-emerald-300/45 flex flex-col items-center justify-center text-center p-4 shadow-inner">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={active.id}
                          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9, y: 6 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.9, y: -6 }}
                          transition={{ duration: 0.28 }}
                          className="flex flex-col items-center"
                        >
                          <div className="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-300/40 flex items-center justify-center mb-1.5">
                            <ActiveIcon size={17} className={active.accent} />
                          </div>
                          <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                            Stage {active.step}
                          </span>
                          <span className="text-sm font-extrabold text-white font-heading leading-tight mt-0.5">
                            {active.title}
                          </span>
                          <span className="text-xs font-semibold text-amber-300 mt-1">
                            {active.progress}% Synced
                          </span>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                {/* Right Pair of Orbital Stations (02 & 04) */}
                <div className="md:col-span-4 flex flex-col gap-4 relative z-10">
                  {[STATIONS[1], STATIONS[3]].map((station) => {
                    const idx = STATIONS.findIndex((s) => s.id === station.id);
                    const isActive = idx === activeIndex;
                    const Icon = station.icon;
                    return (
                      <button
                        key={station.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`relative rounded-2xl p-3.5 text-left border transition-all cursor-pointer ${
                          isActive
                            ? 'bg-emerald-950/90 border-emerald-300/70'
                            : 'bg-[#092019]/75 border-emerald-400/20 hover:border-emerald-300/45'
                        }`}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="mfgStationHalo"
                            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                            className="absolute inset-0 rounded-2xl ring-2 ring-emerald-300/60 bg-emerald-400/10 pointer-events-none"
                          />
                        )}
                        <div className="relative z-10 flex items-center justify-between gap-2 mb-2">
                          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center shrink-0">
                            <Icon size={17} className={station.accent} />
                          </div>
                          <span className={`px-2 py-0.5 rounded-full border text-xs font-bold ${station.pill}`}>
                            {station.metric}
                          </span>
                        </div>
                        <div className="relative z-10 text-sm font-bold text-white">
                          {station.title}
                        </div>
                        <div className="relative z-10 text-xs text-emerald-100/75 mt-0.5">
                          {station.status}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Kinetic Live Telemetry Strip */}
              <div className="relative z-20 mt-4 pt-4 border-t border-emerald-400/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-400/35 shrink-0">
                    <Sparkles size={14} className="text-amber-300" />
                  </span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={active.id}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                      className="text-xs sm:text-sm font-medium text-emerald-50 text-left"
                    >
                      {active.ticker}
                    </motion.span>
                  </AnimatePresence>
                </div>

                {/* Progress Indicator Dots */}
                <div className="flex items-center gap-1.5 shrink-0">
                  {STATIONS.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-label={`Show ${s.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === activeIndex ? 'w-6 bg-amber-300' : 'w-2 bg-emerald-400/35 hover:bg-emerald-300/60'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bold Angled Architectural V-Fold Cutout Shape at Bottom */}
      <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-20">
        <svg
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="w-full h-16 sm:h-24 block"
        >
          <polygon points="0,32 560,88 1440,6 1440,96 0,96" fill="#10b981" fillOpacity="0.28" />
          <polygon points="0,54 560,92 1440,24 1440,96 0,96" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
}
