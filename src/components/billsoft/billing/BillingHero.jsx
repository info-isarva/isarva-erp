'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, BarChart3, Building2, FileText, PackageCheck, Send, Zap } from 'lucide-react';
import { Badge, DotBackground, Reveal, ScreenFrame } from './shared';

const PILLS = [
  { text: 'Multi-Branch Ready', tone: 'border-emerald-200 bg-emerald-50 text-emerald-800', dot: 'bg-emerald-600' },
  { text: 'Smart Dashboard & AI Insights', tone: 'border-blue-200 bg-blue-50 text-blue-800', dot: 'bg-blue-600' },
  { text: 'Fast Billing & Barcode', tone: 'border-amber-200 bg-amber-50 text-amber-800', dot: 'bg-amber-600' },
  { text: 'GST, IGST & Cess Ready', tone: 'border-purple-200 bg-purple-50 text-purple-700', dot: 'bg-purple-600' },
  { text: 'E-Way Bill & E-Invoice', tone: 'border-sky-200 bg-sky-50 text-sky-800', dot: 'bg-sky-600' },
];

const TRUST = [
  { icon: BarChart3, title: 'Clear Insights', text: 'Revenue, P&L & AI Predictions' },
  { icon: Zap, title: 'Fast Billing', text: 'Barcode, templates & quick checkout' },
  { icon: Building2, title: 'Multi-Branch', text: 'One system for every location' },
];

function FloatingBadge({ icon: Icon, title, text, className, depth, delay, still }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ z: depth }}
      className={`absolute ${className}`}
    >
      <motion.div
        animate={still ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 5, delay, repeat: Infinity, ease: 'easeInOut' }}
        className="flex items-center gap-2.5 rounded-2xl border bg-white px-3 py-2.5 text-left card-shadow-blue sm:px-4 sm:py-3"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-billsoft text-white">
          <Icon size={17} />
        </span>
        <span>
          <span className="block text-sm font-bold text-slate-900">{title}</span>
          <span className="block text-xs text-slate-600">{text}</span>
        </span>
      </motion.div>
    </motion.div>
  );
}

export default function BillingHero({ onOpenDemoModal, onOpenBrochureModal }) {
  const reduced = useReducedMotion();
  const stageRef = useRef(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 90, damping: 18 };
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-15, -3]), spring);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [9, 1]), spring);

  const handleMove = (event) => {
    if (reduced || event.pointerType !== 'mouse') return;
    const box = stageRef.current.getBoundingClientRect();
    px.set((event.clientX - box.left) / box.width - 0.5);
    py.set((event.clientY - box.top) / box.height - 0.5);
  };

  const handleLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <section id="overview" className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-blue-50 via-slate-50 to-white section-padding-sm !py-10 lg:!py-14">
      <DotBackground />
      <div className="site-container relative">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <Badge className="mb-6">Next-Gen GST Billing &amp; Multi-Branch Platform</Badge>
            <h1 className="mb-5 max-w-2xl">
              Empower Your Business With{' '}
              <span className="bg-gradient-to-r from-billsoft via-billsoft-dark to-sky-600 bg-clip-text text-transparent">
                Isarva Billing Software
              </span>
            </h1>
            <p className="mb-6 max-w-xl">
              Run sales, purchase, inventory, and payments from one simple system. Track every branch, bill faster, and
              see clear business numbers — built for growing companies in India.
            </p>

            <ul className="mb-6 flex max-w-xl flex-wrap justify-center gap-2 lg:justify-start">
              {PILLS.map(({ text, tone, dot }, i) => (
                <motion.li
                  key={text}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.15 + i * 0.07 }}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-semibold ${tone}`}
                >
                  <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
                  {text}
                </motion.li>
              ))}
            </ul>

            <div className="flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row lg:justify-start">
              <button type="button" onClick={onOpenDemoModal} className="billsoft-primary-btn-blue w-full sm:w-auto">
                <span>Request Live Demo</span>
                <ArrowRight size={17} className="shrink-0" />
              </button>
              <button type="button" onClick={onOpenBrochureModal} className="btn-brand-secondary w-full sm:w-auto">
                <FileText size={17} className="shrink-0" />
                <span>Download Brochure</span>
              </button>
            </div>

            <div className="mt-6 grid w-full grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
              {TRUST.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 0.08} y={16}>
                  <div className="flex h-full items-center gap-3.5 rounded-2xl border bg-white p-3.5 text-left card-shadow-blue sm:p-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-billsoft">
                      <Icon size={20} />
                    </span>
                    <span>
                      <span className="block text-base font-bold text-slate-900">{title}</span>
                      <span className="block text-sm text-slate-600">{text}</span>
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div
            ref={stageRef}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
            className="relative w-full px-2 pb-10 pt-6 sm:px-8 lg:col-span-5 lg:px-0 lg:pl-2"
            style={{ perspective: 1300 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 60, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              style={{ rotateX: reduced ? 0 : rotateX, rotateY: reduced ? 0 : rotateY, transformStyle: 'preserve-3d' }}
              className="relative"
            >
              <div className="absolute inset-0 rounded-3xl bg-blue-300/50" style={{ transform: 'translate3d(22px, 26px, -70px)' }} aria-hidden="true" />
              <ScreenFrame className="card-shadow-blue">
                <Image
                  src="/images/billsoft/hero-billsoft.png"
                  alt="Isarva Billing Software dashboard with revenue, orders, tax and recent sales"
                  width={1151}
                  height={858}
                  priority
                  quality={85}
                  sizes="(min-width: 1024px) 40vw, 92vw"
                  className="h-auto w-full"
                />
              </ScreenFrame>
              <FloatingBadge icon={Send} title="Invoice Sent" text="Email & WhatsApp" depth={70} delay={0.7} still={reduced} className="-top-5 right-3 sm:-right-6" />
              <FloatingBadge icon={PackageCheck} title="Stock Updated" text="Live across branches" depth={110} delay={0.95} still={reduced} className="-bottom-7 left-4 sm:-left-6 lg:left-8" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
