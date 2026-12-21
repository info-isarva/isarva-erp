'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Brain, ChevronDown, LineChart, ListChecks, PieChart, TrendingUp } from 'lucide-react';
import { PredictionCard, ProfitLossCard, RecentSalesCard, RevenueCard, TopCustomersCard } from './DashboardCards';
import { Reveal, ScreenFrame, SectionHead, useLoop } from './shared';

const STEP_MS = 4500;
// Revenue stays longer, so its graph can morph through daily, weekly and monthly.
const REVENUE_MS = 7000;

// `area` places the card on the dashboard (6 columns).
const VIEWS = [
  { icon: TrendingUp, text: 'Revenue trend graphs (daily / weekly / monthly)', Card: RevenueCard, area: 'order-1 col-span-3 xl:col-span-4' },
  { icon: ListChecks, text: 'Live transaction overview', Card: RecentSalesCard, area: 'order-3 col-span-2' },
  { icon: PieChart, text: 'P&L summary at a glance', Card: ProfitLossCard, area: 'order-2 col-span-3 xl:col-span-2' },
  { icon: Brain, text: 'AI predictions to plan ahead', Card: PredictionCard, area: 'order-4 col-span-2' },
  { icon: LineChart, text: 'Deep analytics for longer views, top customers, and performance splits', Card: TopCustomersCard, area: 'order-5 col-span-2' },
];

// Tablets and up show the whole dashboard; phones open one card under its point.
function useWide() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)');
    const update = () => setWide(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return wide;
}

export default function BillingDashboard({ onOpenLightbox }) {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  // How often each card was spotlighted again; a new number replays that card.
  const [plays, setPlays] = useState(() => VIEWS.map(() => 0));
  const reduced = useReducedMotion();
  const [ref, looping] = useLoop();
  const wide = useWide();
  // Phones never auto-advance: opening a card there would push the page around.
  const playing = looping && wide && !touched;

  const stepMs = active === 0 ? REVENUE_MS : STEP_MS;

  const spotlight = useCallback((i) => {
    setActive(i);
    if (!reduced) setPlays((list) => list.map((n, at) => (at === i ? n + 1 : n)));
  }, [reduced]);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setTimeout(() => spotlight((active + 1) % VIEWS.length), stepMs);
    return () => clearTimeout(timer);
  }, [playing, active, stepMs, spotlight]);

  const handlePick = (i) => {
    setTouched(true);
    if (i !== active) spotlight(i);
  };

  // The revenue graph morphs by itself; the other cards start again from a fresh mount.
  const renderCard = (Card, i) =>
    i === 0 ? <Card playing={looping && active === 0} /> : <Card key={plays[i]} replay={plays[i] > 0} />;

  return (
    <section
      id="dashboard"
      className="relative overflow-hidden scroll-mt-20 bg-gradient-to-b from-white via-emerald-50/70 to-white section-padding-sm !py-10 lg:!py-14"
    >
      {/* Option 1: Emerald/Teal Blueprint Grid & Analytics Flow — distinct from the blue/violet AI Assistant section */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Soft emerald & teal center-right mesh glow (kept away from top/bottom edges so sections blend seamlessly) */}
        <div className="absolute top-6 right-1/4 h-80 w-80 rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="absolute top-1/2 right-12 h-80 w-80 -translate-y-1/2 rounded-full bg-teal-200/35 blur-3xl" />
        <div className="absolute top-1/3 left-1/3 h-72 w-72 rounded-full bg-emerald-100/45 blur-3xl" />

        {/* Architectural blueprint grid, masked cleanly toward edges */}
        <div
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(5, 150, 105, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(5, 150, 105, 0.08) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            maskImage: 'radial-gradient(ellipse 85% 75% at 62% 50%, black 25%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 62% 50%, black 25%, transparent 100%)',
          }}
        />

        {/* Subtle glowing data-flow contour curves sweeping across the right */}
        <svg
          viewBox="0 0 1200 520"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="dashFlowLine1" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
              <stop offset="45%" stopColor="#059669" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0d9488" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="dashFlowLine2" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0" />
              <stop offset="55%" stopColor="#0d9488" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <path
            d="M 280 480 C 480 430, 620 260, 820 230 S 1050 130, 1220 60"
            fill="none"
            stroke="url(#dashFlowLine1)"
            strokeWidth="2.5"
          />
          <path
            d="M 360 510 C 560 450, 700 310, 900 280 S 1100 180, 1240 120"
            fill="none"
            stroke="url(#dashFlowLine2)"
            strokeWidth="1.5"
          />
        </svg>

        {/* Top & bottom white fade masks so adjacent sections meet seamlessly with zero hard edge */}
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
      </div>

      <div className="site-container relative z-10">
        <SectionHead label="Smart Dashboard" title="See Your Business Clearly" tagline="One screen for sales, money, and trends — no guesswork." />

        <div ref={ref} className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="text-left lg:col-span-4">
            <Reveal>
              <p className="mb-5">
                Your dashboard shows what is happening in the business right now. Track revenue trends, daily
                transactions, P&amp;L summary, and AI predictions, then open deep analytics when you need a closer look.
              </p>
            </Reveal>

            <ul className="mb-6 space-y-2 md:grid md:grid-cols-2 md:gap-2 md:space-y-0 lg:block lg:space-y-1">
              {VIEWS.map(({ icon: Icon, text, Card }, i) => {
                const isActive = i === active;
                return (
                  <li
                    key={text}
                    className={`relative overflow-hidden rounded-2xl border transition-colors md:last:col-span-2 duration-300 ${
                      isActive ? 'border-blue-300 bg-white' : 'border-slate-200 bg-white/60 hover:bg-white lg:border-transparent lg:bg-transparent'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handlePick(i)}
                      aria-pressed={isActive}
                      className={`flex w-full items-center gap-3 p-3 text-left text-base transition-colors duration-300 ${
                        isActive ? 'font-semibold text-slate-900' : 'font-medium text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                          isActive ? 'bg-billsoft text-white' : 'bg-blue-100 text-billsoft'
                        }`}
                      >
                        <Icon size={19} />
                      </span>
                      <span className="min-w-0 flex-1 leading-snug">{text}</span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-slate-500 transition-transform duration-300 md:hidden ${isActive ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    {playing && isActive && (
                      <motion.span
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: stepMs / 1000, ease: 'linear' }}
                        className="absolute inset-x-0 bottom-0 h-1 origin-left bg-billsoft"
                        aria-hidden="true"
                      />
                    )}

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="md:hidden"
                        >
                          <div className="border-t border-slate-200 p-4">
                            {renderCard(Card, i)}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={() => onOpenLightbox('/images/billsoft/hero-billsoft.png', 'Isarva Billing Software dashboard')}
              className="billsoft-primary-btn-blue w-full sm:w-auto"
            >
              <span>Explore the Dashboard</span>
              <ArrowRight size={17} className="shrink-0" />
            </button>
          </div>

          {/* The whole dashboard, with the chosen card in the spotlight */}
          <Reveal className="hidden md:order-first md:block lg:order-none lg:col-span-8">
            <div className="rounded-2xl" style={{ boxShadow: '0 30px 60px -24px rgba(37, 99, 235, 0.35)' }}>
              <ScreenFrame>
                <div className="grid grid-cols-6 gap-3 bg-slate-50 p-4 text-left">
                  {VIEWS.map(({ text, Card, area }, i) => {
                    const isActive = i === active;
                    return (
                      <motion.div
                        key={text}
                        onClick={() => handlePick(i)}
                        initial={false}
                        animate={{
                          scale: isActive ? 1.025 : 1,
                          boxShadow: isActive ? '0 18px 36px -12px rgba(37, 99, 235, 0.4)' : '0 1px 2px 0 rgba(15, 23, 42, 0.05)',
                        }}
                        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                        className={`relative min-w-0 cursor-pointer rounded-xl border bg-white p-4 outline outline-2 transition-colors duration-300 ${area} ${
                          isActive ? 'z-10 border-transparent outline-billsoft' : 'border-slate-200 outline-transparent hover:border-blue-300'
                        }`}
                      >
                        <div className={`h-full transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-85'}`}>
                          {renderCard(Card, i)}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </ScreenFrame>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
