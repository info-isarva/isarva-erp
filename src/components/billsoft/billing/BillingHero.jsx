'use client';

import React, { useCallback, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, Building2, FileText, PackageCheck, Send, Zap } from 'lucide-react';
import Scene3D from '../../scene3d/Scene3D';
import { Badge, DotBackground, Reveal, ScreenFrame, useLoop } from './shared';

const loadCounter = () => import('./billingCounter').then((scene) => scene.createBillingCounter);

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

// `pops` goes up each time the counter does what the badge says, and the badge jumps.
function FloatingBadge({ icon: Icon, title, text, className, delay, pops }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute ${className}`}
    >
      <motion.div
        key={pops}
        animate={pops ? { scale: [1, 1.12, 1], y: [0, -8, 0] } : undefined}
        transition={{ duration: 0.6, ease: 'easeOut' }}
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
  const [stageRef, looping] = useLoop();
  const [pops, setPops] = useState({ scan: 0, invoice: 0 });
  const handleEvent = useCallback((name) => setPops((all) => ({ ...all, [name]: all[name] + 1 })), []);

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

          <div ref={stageRef} className="relative mx-auto aspect-square w-full max-w-lg lg:col-span-5 lg:max-w-none">
            <span className="sr-only">A billing counter scanning products, adding up the bill and printing a GST invoice.</span>
            <Scene3D
              load={loadCounter}
              running={looping}
              onEvent={handleEvent}
              fallback={
                <div className="absolute inset-0 flex items-center">
                  <ScreenFrame className="card-shadow-blue">
                    <Image src="/images/billsoft/hero-billsoft.png" alt="" width={1151} height={858} sizes="(min-width: 1024px) 40vw, 92vw" className="h-auto w-full" />
                  </ScreenFrame>
                </div>
              }
            />
            <FloatingBadge icon={Send} title="Invoice Sent" text="Email & WhatsApp" delay={0.7} pops={pops.invoice} className="-top-3 right-0 sm:top-2" />
            <FloatingBadge icon={PackageCheck} title="Stock Updated" text="Live across branches" delay={0.95} pops={pops.scan} className="-bottom-6 left-0 sm:bottom-2" />
          </div>
        </div>
      </div>
    </section>
  );
}
