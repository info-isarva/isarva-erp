'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Brain, LineChart, ListChecks, PieChart, TrendingUp } from 'lucide-react';
import { PredictionCard, ProfitLossCard, RecentSalesCard, TopCustomersCard } from './DashboardCards';
import { Reveal, ScreenFrame, SectionHead, useLoop } from './shared';

const HOME = { src: '/images/billsoft/hero-billsoft.png', w: 1151, h: 858 };
const STEP_MS = 4500;
const CARD_SIZES = "(min-width: 1024px) 1600px, 800px";

// `crop` cuts a card out of a real screenshot: [x, y, width, height] in image pixels.
// `Card` is a drawn card, used where the only screenshots show SAR amounts.
const VIEWS = [
  { icon: TrendingUp, text: 'Revenue trend graphs (daily / weekly / monthly)', image: HOME, crop: [21, 387, 594, 317], width: '88%' },
  { icon: ListChecks, text: 'Live transaction overview', Card: RecentSalesCard, width: '88%' },
  { icon: PieChart, text: 'P&L summary at a glance', Card: ProfitLossCard, width: '90%' },
  { icon: Brain, text: 'AI predictions to plan ahead', Card: PredictionCard, width: '90%' },
  { icon: LineChart, text: 'Deep analytics for longer views, top customers, and performance splits', Card: TopCustomersCard, width: '90%' },
];

// Shows one card cut out of a full screenshot.
function ScreenshotCard({ image, crop, alt }) {
  const [x, y, w, h] = crop;
  return (
    <div className="relative overflow-hidden rounded-xl bg-white sm:rounded-2xl" style={{ aspectRatio: w / h }}>
      <Image
        src={image.src}
        alt={alt}
        width={image.w}
        height={image.h}
        quality={90}
        sizes={CARD_SIZES}
        loading="eager"
        className="absolute max-w-none"
        style={{ width: `${(image.w / w) * 100}%`, height: 'auto', left: `${(-x / w) * 100}%`, top: `${(-y / h) * 100}%` }}
      />
    </div>
  );
}

export default function BillingDashboard({ onOpenLightbox }) {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const [ref, looping] = useLoop();
  const reduced = useReducedMotion();
  const stageRef = useRef(null);
  const playing = looping && !touched;
  const view = VIEWS[active];

  // Pointer parallax: the lifted card moves more than the screen behind it.
  const px = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 });
  const py = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 });
  const backX = useTransform(px, (v) => v * -14);
  const backY = useTransform(py, (v) => v * -10);
  const cardX = useTransform(px, (v) => v * 26);
  const cardY = useTransform(py, (v) => v * 18);
  const cardRotateY = useTransform(px, (v) => v * 10);
  const cardRotateX = useTransform(py, (v) => v * -8);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setTimeout(() => setActive((i) => (i + 1) % VIEWS.length), STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, active]);

  const handlePick = (i) => {
    setTouched(true);
    setActive(i);
  };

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
    <section id="dashboard" className="scroll-mt-20 border-y border-slate-200 bg-blue-50 section-padding-sm !py-10 lg:!py-14">
      <div className="site-container">
        <SectionHead label="Smart Dashboard" title="See Your Business Clearly" tagline="One screen for sales, money, and trends — no guesswork." />

        <div ref={ref} className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="text-left lg:col-span-5">
            <Reveal>
              <p className="mb-6">
                Your dashboard shows what is happening in the business right now. Track revenue trends, daily
                transactions, P&amp;L summary, and AI predictions, then open deep analytics when you need a closer look.
              </p>
            </Reveal>

            <ul className="mb-6 space-y-1">
              {VIEWS.map(({ icon: Icon, text }, i) => {
                const isActive = i === active;
                return (
                  <li key={text}>
                    <button
                      type="button"
                      onClick={() => handlePick(i)}
                      aria-pressed={isActive}
                      className={`group relative flex w-full items-center gap-4 rounded-2xl p-3 text-left text-base transition-colors duration-300 ${
                        isActive ? 'font-semibold text-slate-900' : 'font-medium text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="billingDashboardActive"
                          transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                          className="absolute inset-0 overflow-hidden rounded-2xl border border-blue-200 bg-white"
                        >
                          {playing && (
                            <motion.span
                              key={active}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: STEP_MS / 1000, ease: 'linear' }}
                              className="absolute inset-x-0 bottom-0 h-1 origin-left bg-billsoft"
                            />
                          )}
                        </motion.span>
                      )}
                      <span
                        className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                          isActive ? 'bg-billsoft text-white' : 'bg-blue-100 text-billsoft'
                        }`}
                      >
                        <Icon size={20} />
                      </span>
                      <span className="relative">{text}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={() => onOpenLightbox(HOME.src, 'Isarva Billing Software dashboard')}
              className="billsoft-primary-btn-blue w-full sm:w-auto"
            >
              <span>Explore the Dashboard</span>
              <ArrowRight size={17} className="shrink-0" />
            </button>
          </div>

          <Reveal className="order-first lg:order-none lg:col-span-7">
            <div
              ref={stageRef}
              onPointerMove={handleMove}
              onPointerLeave={handleLeave}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500 via-billsoft-dark to-indigo-950"
              style={{ aspectRatio: 1.22, perspective: 1200 }}
            >
              {/* Loads the screenshot early so its card never appears blank */}
              <div className="pointer-events-none absolute inset-0 opacity-0" aria-hidden="true">
                <Image src={HOME.src} alt="" width={HOME.w} height={HOME.h} quality={90} sizes={CARD_SIZES} className="absolute inset-0 h-full w-full" />
              </div>

              {/* Full dashboard, set back and dimmed */}
              <motion.div style={{ x: backX, y: backY }} className="absolute left-12 top-12 w-full opacity-30" aria-hidden="true">
                <div style={{ transform: 'rotateX(8deg) rotateY(-12deg) rotateZ(2deg)' }}>
                  <ScreenFrame>
                    <Image src={HOME.src} alt="" width={HOME.w} height={HOME.h} sizes="(min-width: 1024px) 55vw, 92vw" className="h-auto w-full" />
                  </ScreenFrame>
                </div>
              </motion.div>

              {/* The matching card, lifted out of the screen */}
              <motion.div
                style={{ x: cardX, y: cardY, rotateX: cardRotateX, rotateY: cardRotateY, transformStyle: 'preserve-3d' }}
                className="absolute inset-0"
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, scale: 0.72, y: 50, rotateX: 24 }}
                    animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                    exit={{ opacity: 0, scale: 1.06, y: -36 }}
                    transition={{ type: 'spring', stiffness: 150, damping: 21 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="rounded-2xl bg-white/20 p-1.5 sm:rounded-3xl sm:p-2.5" style={{ width: view.width, boxShadow: '0 40px 80px -20px rgba(2, 6, 60, 0.65)' }}>
                      {view.Card ? (
                        <div className="overflow-hidden rounded-xl bg-white sm:rounded-2xl">
                          <view.Card label={view.text} />
                        </div>
                      ) : (
                        <ScreenshotCard image={view.image} crop={view.crop} alt={view.text} />
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
