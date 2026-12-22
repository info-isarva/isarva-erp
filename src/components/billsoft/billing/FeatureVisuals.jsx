'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Building2,
  Check,
  CheckCheck,
  CornerDownLeft,
  FileText,
  Mail,
  Mic,
  MousePointer2,
  Package,
  Plus,
  RefreshCw,
  Search,
  ShoppingCart,
  Truck,
  User,
  Wallet,
  FileCheck2,
  Printer,
  Sparkles,
  Store,
  CircleX,
} from 'lucide-react';
import { useLoop } from './shared';

// Small looping demos for the Unique Features cards. All decorative except ThemeVisual.

const stage = 'relative flex h-40 items-center sm:h-48 justify-center overflow-hidden';

const SPRING = { type: 'spring', stiffness: 260, damping: 24 };

// Counts 0..count-1 while the card is on screen.
function useStep(count, ms) {
  const [ref, looping] = useLoop();
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!looping) return undefined;
    const timer = setInterval(() => setStep((v) => (v + 1) % count), ms);
    return () => clearInterval(timer);
  }, [looping, count, ms]);
  return [ref, looping, step];
}

const QUICK_ITEMS = [
  { icon: ShoppingCart, name: 'Sale' },
  { icon: Truck, name: 'Purchase' },
  { icon: FileText, name: 'Quotation' },
  { icon: Wallet, name: 'Payment' },
];

// A pointer visits each shortcut and presses it.
export function QuickCreateVisual() {
  const [ref, , step] = useStep(QUICK_ITEMS.length, 1300);
  return (
    <div ref={ref} className={`${stage} bg-gradient-to-br from-blue-200 to-sky-100 px-4`} aria-hidden="true">
      <div className="relative grid w-full max-w-xs grid-cols-2 gap-2.5">
        {QUICK_ITEMS.map(({ icon: Icon, name }, i) => {
          const isActive = i === step;
          return (
            <motion.span
              key={name}
              initial={false}
              animate={{ scale: isActive ? [1, 0.94, 1.04] : 1 }}
              transition={{ duration: 0.45, delay: isActive ? 0.4 : 0 }}
              className={`flex h-14 items-center gap-2 rounded-2xl px-2.5 text-sm font-semibold transition-colors duration-300 ${
                isActive ? 'bg-billsoft text-white delay-500' : 'bg-white text-slate-900'
              }`}
            >
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 ${isActive ? 'bg-white/20 delay-500' : 'bg-blue-100 text-billsoft'}`}>
                {isActive ? <Plus size={17} /> : <Icon size={17} />}
              </span>
              {name}
            </motion.span>
          );
        })}
        <motion.span
          initial={false}
          animate={{ left: step % 2 ? '90%' : '38%', top: step > 1 ? '82%' : '30%' }}
          transition={{ type: 'spring', stiffness: 150, damping: 20 }}
          className="absolute"
        >
          <MousePointer2 size={24} className="fill-slate-900 text-white" />
        </motion.span>
      </div>
    </div>
  );
}

const MODULES = [
  { icon: ShoppingCart, name: 'Sales' },
  { icon: Truck, name: 'Purchase' },
  { icon: Package, name: 'Products' },
  { icon: BarChart3, name: 'Reports' },
  { icon: RefreshCw, name: 'Tally' },
];
const QUERIES = ['', 'p', 'pr', 'pro', 'pro', '', 't', 'ta', 'tal', 'tal', '', 's', 'sa', 'sal', 'sal'];

export function SearchVisual() {
  const [ref, looping] = useLoop();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!looping) return undefined;
    const timer = setInterval(() => setTick((t) => (t + 1) % QUERIES.length), 520);
    return () => clearInterval(timer);
  }, [looping]);

  const query = QUERIES[tick];
  const results = MODULES.filter(({ name }) => name.toLowerCase().startsWith(query)).slice(0, 3);

  return (
    <div ref={ref} className={`${stage} items-start bg-gradient-to-br from-blue-900 via-slate-900 to-indigo-950 pt-5`} aria-hidden="true">
      <span className="absolute -top-10 left-1/3 h-40 w-1/3 rounded-full bg-blue-500/40 blur-3xl" />
      <div className="relative w-full max-w-md px-5">
        <div className="overflow-hidden rounded-2xl bg-white text-left ring-4 ring-white/10">
          <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3">
            <Search size={17} className="shrink-0 text-billsoft" />
            <span className="h-5 flex-1 text-sm font-medium leading-5 text-slate-900">
              {query}
              <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 bg-billsoft" />
            </span>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">Ctrl K</span>
          </div>
          {results.map(({ icon: Icon, name }, i) => (
            <div key={name} className={`flex items-center gap-3 px-4 py-1.5 text-sm font-semibold ${i === 0 ? 'bg-blue-50 text-blue-800' : 'text-slate-700'}`}>
              <span className={`flex h-6 w-6 items-center justify-center rounded-md ${i === 0 ? 'bg-billsoft text-white' : 'bg-slate-100'}`}>
                <Icon size={14} />
              </span>
              <span className="grow">{name}</span>
              {i === 0 && <CornerDownLeft size={15} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const THEMES = [
  { name: 'Blue', main: 'bg-blue-600', soft: 'bg-blue-100', stage: 'bg-blue-100' },
  { name: 'Green', main: 'bg-emerald-600', soft: 'bg-emerald-100', stage: 'bg-emerald-100' },
  { name: 'Amber', main: 'bg-orange-600', soft: 'bg-orange-100', stage: 'bg-orange-100' },
  { name: 'Pink', main: 'bg-pink-600', soft: 'bg-pink-100', stage: 'bg-pink-100' },
];
const THEME_BARS = [45, 70, 55, 90, 65, 80, 50, 100];
const THEME_MS = 2600;

// Miniature app screen, drawn in one theme colour.
function MiniApp({ main, soft }) {
  return (
    <div className="flex h-full w-full bg-white">
      <div className={`flex w-10 shrink-0 flex-col items-center gap-2 py-3 sm:w-12 ${main}`}>
        <span className="mb-1 h-4 w-4 rounded-md bg-white" />
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`h-1.5 w-5 rounded-full bg-white ${i === 0 ? '' : 'opacity-40'}`} />
        ))}
      </div>
      <div className="flex min-w-0 grow flex-col gap-2.5 p-3">
        <div className="flex items-center justify-between">
          <span className="h-2 w-16 rounded-full bg-slate-300" />
          <span className={`h-4 w-12 rounded-full ${main}`} />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <span key={i} className={`flex h-8 flex-col justify-center gap-1 rounded-lg px-2 ${soft}`}>
              <span className="h-1 w-1/2 rounded-full bg-slate-400" />
              <span className={`h-1.5 w-3/4 rounded-full ${main}`} />
            </span>
          ))}
        </div>
        <div className="flex min-h-0 grow items-end gap-1.5 border-b border-slate-200">
          {THEME_BARS.map((height, i) => (
            <span key={i} className={`grow rounded-t ${i % 2 ? main : soft}`} style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ThemeVisual() {
  const [ref, looping] = useLoop();
  // `run` gives every change its own key, so quick clicks never reuse a leaving screen.
  const [{ active, run }, setTheme] = useState({ active: 0, run: 0 });
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!looping || touched) return undefined;
    const timer = setInterval(() => setTheme((t) => ({ active: (t.active + 1) % THEMES.length, run: t.run + 1 })), THEME_MS);
    return () => clearInterval(timer);
  }, [looping, touched]);

  const handlePick = (i) => {
    setTouched(true);
    setTheme((t) => (t.active === i ? t : { active: i, run: t.run + 1 }));
  };

  return (
    <div ref={ref} className={`${stage} gap-3 px-5 transition-colors duration-700 sm:gap-5 ${THEMES[active].stage}`}>
      <div className="relative h-32 w-full max-w-md overflow-hidden rounded-xl bg-white sm:h-40" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.div
            key={run}
            initial={{ clipPath: 'circle(0% at 100% 50%)' }}
            animate={{ clipPath: 'circle(125% at 100% 50%)' }}
            exit={{ opacity: 0.99 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0"
          >
            <MiniApp {...THEMES[active]} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex shrink-0 flex-col rounded-full bg-white p-1">
        {THEMES.map(({ name, main }, i) => (
          <button
            key={name}
            type="button"
            onClick={() => handlePick(i)}
            aria-label={`${name} theme`}
            aria-pressed={i === active}
            className="group relative flex h-8 w-8 items-center justify-center rounded-full"
          >
            {i === active && (
              <motion.span
                layoutId="billingThemeRing"
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                className="absolute inset-0.5 rounded-full border-2 border-slate-900"
              />
            )}
            <span className={`h-5 w-5 rounded-full transition-transform duration-300 group-hover:scale-110 ${main}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

// The bill is sent, read, then answered.
export function WhatsAppVisual() {
  const [ref, looping, step] = useStep(5, 900);
  const sent = !looping || step > 0;
  const read = !looping || step > 1;
  const replied = !looping || step > 2;
  return (
    <div ref={ref} className={`${stage} bg-gradient-to-br from-emerald-200 to-teal-100 px-4`} aria-hidden="true">
      <div className="w-full max-w-64 overflow-hidden rounded-2xl bg-white">
        <div className="flex h-9 items-center gap-2 bg-emerald-700 px-3">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/25 text-white">
            <User size={14} />
          </span>
          <span className="h-1.5 w-16 rounded-full bg-white/70" />
        </div>
        <div className="flex h-28 flex-col justify-center gap-2 bg-emerald-50 px-3">
          <motion.div
            initial={false}
            animate={{ opacity: sent ? 1 : 0, y: sent ? 0 : 24, scale: sent ? 1 : 0.9 }}
            transition={SPRING}
            className="flex items-center gap-2.5 self-end rounded-xl rounded-br-none bg-emerald-200 p-2"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-700 text-white">
              <FileText size={17} />
            </span>
            <span className="text-sm font-bold text-slate-900">Invoice</span>
            <CheckCheck size={16} className={`self-end transition-colors duration-300 ${read ? 'text-blue-600' : 'text-slate-400'}`} />
          </motion.div>
          <motion.div
            initial={false}
            animate={{ opacity: replied ? 1 : 0, x: replied ? 0 : -16 }}
            transition={SPRING}
            className="flex items-center gap-2 self-start rounded-xl rounded-bl-none bg-white px-3 py-2"
          >
            <span className="h-1.5 w-12 rounded-full bg-slate-300" />
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-white">
              <Check size={11} strokeWidth={3} />
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// An envelope flies from the bill to the customer.
export function EmailVisual() {
  const [ref, looping] = useLoop();
  const times = [0, 0.15, 0.4, 0.65, 1];
  const trip = { duration: 3.4, times, repeat: Infinity, ease: 'easeInOut' };
  return (
    <div ref={ref} className={`${stage} bg-gradient-to-br from-sky-200 to-blue-100 px-4`} aria-hidden="true">
      <div className="relative h-32 w-full max-w-xs">
        <svg viewBox="0 0 320 128" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none">
          <path d="M44 84 C 110 8, 210 8, 276 84" className="stroke-sky-500" strokeWidth="2" strokeDasharray="5 7" strokeLinecap="round" />
        </svg>
        <span className="absolute bottom-1 left-0 flex h-20 w-16 flex-col gap-1.5 rounded-xl bg-white p-2.5">
          <span className="h-2.5 w-full rounded bg-sky-600" />
          <span className="h-1.5 w-3/4 rounded bg-slate-300" />
          <span className="h-1.5 w-1/2 rounded bg-slate-300" />
          <span className="mt-auto h-2 w-2/3 self-end rounded bg-sky-200" />
        </span>
        <span className="absolute bottom-3 right-0 flex h-16 w-16 items-center justify-center rounded-full bg-white text-sky-700">
          <User size={28} strokeWidth={1.8} />
          <motion.span
            initial={{ scale: 1 }}
            animate={looping ? { scale: [0, 0, 0, 1, 1] } : undefined}
            transition={{ ...trip, times: [0, 0.4, 0.63, 0.72, 1] }}
            className="absolute -right-0.5 -top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-white"
          >
            <Check size={14} strokeWidth={3} />
          </motion.span>
        </span>
        <motion.span
          initial={{ left: '50%', top: '22%' }}
          animate={
            looping
              ? {
                  left: ['12%', '12%', '50%', '86%', '86%'],
                  top: ['62%', '62%', '22%', '62%', '62%'],
                  scale: [0.4, 0.7, 1, 0.5, 0.5],
                  rotate: [0, -12, 0, 12, 12],
                  opacity: [0, 1, 1, 0, 0],
                }
              : undefined
          }
          transition={trip}
          className="absolute -ml-7 -mt-5 flex h-10 w-14 items-center justify-center rounded-xl bg-sky-700 text-white"
        >
          <Mail size={22} />
        </motion.span>
      </div>
    </div>
  );
}

const BARS = [3, 1, 2, 1, 4, 2, 1, 3, 1, 1, 4, 2, 1, 3, 2, 1, 4, 1, 2, 3];

// Every scan adds a line to the bill.
export function BarcodeVisual() {
  const [ref, looping, step] = useStep(5, 900);
  return (
    <div ref={ref} className={`${stage} gap-3 bg-gradient-to-br from-slate-300 to-slate-100 px-4`} aria-hidden="true">
      <div className="relative flex h-32 w-32 shrink-0 items-center justify-center rounded-2xl bg-white">
        {['left-2 top-2 rounded-tl-lg border-l-2 border-t-2', 'right-2 top-2 rounded-tr-lg border-r-2 border-t-2', 'bottom-2 left-2 rounded-bl-lg border-b-2 border-l-2', 'bottom-2 right-2 rounded-br-lg border-b-2 border-r-2'].map((corner) => (
          <span key={corner} className={`absolute h-5 w-5 border-billsoft ${corner}`} />
        ))}
        <svg viewBox="0 0 80 44" preserveAspectRatio="none" className="h-16 w-20">
          {BARS.map((w, i) => (
            <rect key={i} x={i * 4} y="0" width={w * 0.8} height="44" className="fill-slate-900" />
          ))}
        </svg>
        <motion.span
          className="absolute inset-x-3 top-6 flex h-5 flex-col justify-end bg-gradient-to-t from-rose-500/40 to-transparent"
          animate={looping ? { y: [-6, 64, -6] } : { y: 30 }}
          transition={looping ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}
        >
          <span className="h-0.5 rounded-full bg-rose-600" />
        </motion.span>
      </div>
      <div className="flex w-28 flex-col gap-2 sm:w-32">
        {[0, 1, 2].map((i) => {
          const added = !looping || step > i;
          return (
            <motion.span
              key={i}
              initial={false}
              animate={{ opacity: added ? 1 : 0, x: added ? 0 : -24 }}
              transition={SPRING}
              className="flex h-9 items-center gap-2 rounded-xl bg-white px-2"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-100 text-billsoft">
                <Package size={14} />
              </span>
              <span className="h-1.5 grow rounded-full bg-slate-300" />
              <Check size={14} strokeWidth={3} className="shrink-0 text-emerald-600" />
            </motion.span>
          );
        })}
      </div>
    </div>
  );
}

// Speech fills in the customer.
export function VoiceVisual() {
  const [ref, looping, step] = useStep(4, 1000);
  const picked = !looping || step > 1;
  return (
    <div ref={ref} className={`${stage} flex-col gap-3 bg-gradient-to-br from-violet-200 to-fuchsia-100 px-4`} aria-hidden="true">
      <div className="flex items-center gap-1.5">
        <span className="relative mr-3 flex h-14 w-14 items-center justify-center">
          {looping &&
            [0, 1].map((i) => (
              <motion.span
                key={i}
                initial={{ scale: 1, opacity: 0.5 }}
                animate={{ scale: 1.7, opacity: 0 }}
                transition={{ duration: 2, delay: i, repeat: Infinity, ease: 'easeOut' }}
                className="absolute inset-0 rounded-full bg-violet-500"
              />
            ))}
          <span className="relative flex h-full w-full items-center justify-center rounded-full bg-violet-700 text-white">
            <Mic size={24} />
          </span>
        </span>
        {[0.4, 0.8, 0.55, 1, 0.65, 0.9, 0.45, 0.7, 0.35, 0.6, 0.3].map((level, i) => (
          <motion.span
            key={i}
            className={`h-12 w-1.5 rounded-full ${i % 2 ? 'bg-violet-500' : 'bg-violet-700'}`}
            style={{ scaleY: level }}
            animate={looping ? { scaleY: [level, 0.2, level] } : undefined}
            transition={{ duration: 0.9 + (i % 3) * 0.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.07 }}
          />
        ))}
      </div>
      <div className="flex h-11 w-56 items-center gap-3 rounded-xl bg-white px-2.5">
        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${picked ? 'bg-violet-700 text-white' : 'bg-slate-100 text-slate-400'}`}>
          <User size={15} />
        </span>
        <span className="h-2 grow overflow-hidden rounded-full bg-slate-100">
          <motion.span
            initial={false}
            animate={{ scaleX: picked ? 1 : 0 }}
            transition={{ duration: 0.5 }}
            className="block h-full w-3/4 origin-left rounded-full bg-violet-400"
          />
        </span>
        <motion.span
          initial={false}
          animate={{ scale: picked ? 1 : 0 }}
          transition={{ ...SPRING, delay: picked ? 0.4 : 0 }}
          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white"
        >
          <Check size={12} strokeWidth={3} />
        </motion.span>
      </div>
    </div>
  );
}

const TEMPLATES = [
  { main: 'bg-billsoft', soft: 'bg-blue-100', header: 'h-6 w-full' },
  { main: 'bg-emerald-600', soft: 'bg-emerald-100', header: 'mx-3 mt-3 h-4 w-8 rounded' },
  { main: 'bg-orange-600', soft: 'bg-orange-100', header: 'mx-auto mt-3 h-4 w-4 rounded-full' },
];
// Front, right and left places in the fan.
const TEMPLATE_POSES = [
  { x: 0, rotate: 0, scale: 1, zIndex: 3 },
  { x: 74, rotate: 10, scale: 0.84, zIndex: 2 },
  { x: -74, rotate: -10, scale: 0.84, zIndex: 1 },
];

// Three invoice designs take turns at the front.
export function TemplateVisual() {
  const [ref, , step] = useStep(TEMPLATES.length, 2000);
  return (
    <div ref={ref} className={`${stage} bg-gradient-to-br from-indigo-200 to-blue-100`} aria-hidden="true">
      {TEMPLATES.map(({ main, soft, header }, i) => (
        <motion.div
          key={main}
          initial={false}
          animate={TEMPLATE_POSES[(i - step + TEMPLATES.length) % TEMPLATES.length]}
          transition={{ type: 'spring', stiffness: 130, damping: 18 }}
          className="absolute flex h-36 w-28 flex-col overflow-hidden rounded-lg bg-white sm:h-40"
          style={{ boxShadow: '0 12px 28px -10px rgba(30, 58, 138, 0.45)' }}
        >
          <span className={`block shrink-0 ${header} ${main}`} />
          <span className="flex grow flex-col gap-1.5 p-3">
            <span className="h-1.5 w-3/4 rounded bg-slate-300" />
            <span className="mb-1 h-1.5 w-1/2 rounded bg-slate-200" />
            {[0, 1, 2].map((row) => (
              <span key={row} className={`flex h-3 items-center justify-between rounded px-1 ${row % 2 ? '' : soft}`}>
                <span className="h-1 w-8 rounded bg-slate-300" />
                <span className="h-1 w-4 rounded bg-slate-400" />
              </span>
            ))}
            <span className={`mt-auto h-3 w-12 self-end rounded ${main}`} />
          </span>
        </motion.div>
      ))}
    </div>
  );
}

// The screen mirrors itself when the language changes.
export function LanguageVisual() {
  const [ref, , step] = useStep(2, 2400);
  const arabic = step === 1;
  const side = arabic ? 'items-end' : 'items-start';
  return (
    <div ref={ref} className={`${stage} gap-3 bg-gradient-to-br from-teal-200 to-cyan-100 px-5 sm:gap-5`} aria-hidden="true">
      <div className={`flex h-32 w-full max-w-md overflow-hidden rounded-xl bg-white sm:h-40 ${arabic ? 'flex-row-reverse' : ''}`}>
        <motion.div layout transition={SPRING} className="flex w-10 shrink-0 flex-col items-center gap-2 bg-teal-700 py-3 sm:w-12">
          <span className="mb-1 h-4 w-4 rounded-md bg-white" />
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`h-1.5 w-5 rounded-full bg-white ${i ? 'opacity-40' : ''}`} />
          ))}
        </motion.div>
        <div className={`flex min-w-0 grow flex-col justify-center gap-2 px-4 ${side}`}>
          <motion.span layout="position" transition={SPRING} className="relative flex h-9 items-center">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={arabic ? 'ar' : 'en'}
                lang={arabic ? 'ar' : 'en'}
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -18, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="font-heading text-xl font-bold text-slate-900 sm:text-2xl"
              >
                {arabic ? 'العربية' : 'English'}
              </motion.span>
            </AnimatePresence>
          </motion.span>
          {['w-3/4', 'w-1/2'].map((width) => (
            <motion.span key={width} layout transition={SPRING} className={`h-2 rounded-full bg-slate-200 ${width}`} />
          ))}
          <motion.span layout transition={SPRING} className="mt-1 h-6 w-20 rounded-full bg-teal-700" />
        </div>
      </div>
      <div className="flex shrink-0 flex-col gap-1 rounded-full bg-white p-1 text-sm font-bold">
        {['En', 'ع'].map((label, i) => (
          <span key={label} className={`relative flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-300 ${i === step ? 'text-white' : 'text-slate-600'}`}>
            {i === step && <motion.span layoutId="billingLanguageDot" transition={SPRING} className="absolute inset-0 rounded-full bg-teal-700" />}
            <span className="relative">{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

const BRANCH_PATHS = ['M112 2 C 112 24, 28 10, 28 34', 'M112 2 L 112 34', 'M112 2 C 112 24, 196 10, 196 34'];

// One user opens each branch in turn.
export function BranchVisual() {
  const [ref, , step] = useStep(3, 1300);
  return (
    <div ref={ref} className={`${stage} flex-col bg-gradient-to-br from-indigo-200 to-violet-100`} aria-hidden="true">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-700 text-white ring-4 ring-white">
        <User size={20} />
      </span>
      <svg viewBox="0 0 224 36" className="h-9 w-56" fill="none" strokeWidth="2.5" strokeLinecap="round">
        {BRANCH_PATHS.map((d, i) => (
          <g key={d}>
            <path d={d} className="stroke-white" />
            <motion.path
              d={d}
              className="stroke-indigo-700"
              initial={false}
              animate={{ pathLength: i === step ? 1 : 0, opacity: i === step ? 1 : 0 }}
              transition={{ duration: i === step ? 0.4 : 0.2 }}
            />
          </g>
        ))}
      </svg>
      <div className="flex w-56 justify-between">
        {BRANCH_PATHS.map((d, i) => (
          <motion.span
            key={d}
            initial={false}
            animate={{ y: i === step ? -2 : 0, scale: i === step ? 1.08 : 1 }}
            transition={{ ...SPRING, delay: i === step ? 0.25 : 0 }}
            className={`relative flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-300 ${i === step ? 'bg-indigo-700 text-white' : 'bg-white text-indigo-700'}`}
          >
            <Building2 size={25} strokeWidth={1.8} />
            <motion.span
              initial={false}
              animate={{ scale: i === step ? 1 : 0 }}
              transition={{ ...SPRING, delay: i === step ? 0.4 : 0 }}
              className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white"
            >
              <Check size={12} strokeWidth={3} />
            </motion.span>
          </motion.span>
        ))}
      </div>
    </div>
  );
}

function Ledger({ name, main, soft, active }) {
  return (
    <span className="relative w-28 shrink-0 overflow-hidden rounded-xl bg-white sm:w-44">
      <span className={`block px-3 py-2 font-heading text-sm font-bold text-white sm:text-base ${main}`}>{name}</span>
      <span className="flex flex-col gap-1 p-2">
        {[0, 1, 2].map((row) => (
          <span key={row} className={`flex h-6 items-center justify-between rounded-md px-2 transition-colors duration-300 ${row === active ? soft : ''}`}>
            <span className="h-1.5 w-1/2 rounded-full bg-slate-300" />
            <span className={`h-1.5 w-1/5 rounded-full transition-colors duration-300 ${row === active ? main : 'bg-slate-300'}`} />
          </span>
        ))}
      </span>
    </span>
  );
}

// Entries pass between the two books, row by row.
export function TallyVisual() {
  const [ref, looping, step] = useStep(6, 900);
  const row = Math.floor(step / 2);
  const arrived = step % 2 === 1;
  return (
    <div ref={ref} className={`${stage} bg-gradient-to-br from-blue-900 via-slate-900 to-indigo-950 px-4`} aria-hidden="true">
      <span className="absolute left-1/3 top-1/4 h-28 w-1/3 rounded-full bg-blue-500/30 blur-3xl" />
      <Ledger name="Isarva" main="bg-billsoft" soft="bg-blue-100" active={row} />
      <span className="relative flex h-12 w-16 items-center justify-center sm:w-36">
        <span className="absolute inset-x-1 top-1/2 border-t-2 border-dashed border-slate-500" />
        {looping && !arrived && (
          <motion.span
            key={step}
            initial={{ left: '0%', opacity: 0 }}
            animate={{ left: '90%', opacity: [0, 1, 1, 0] }}
            transition={{ duration: 0.85, ease: 'easeInOut' }}
            className="absolute top-1/2 -mt-1 h-2.5 w-2.5 rounded-full bg-blue-300"
          />
        )}
        <motion.span
          animate={looping ? { rotate: 360 } : undefined}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'linear' }}
          className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white text-billsoft"
        >
          <RefreshCw size={19} />
        </motion.span>
      </span>
      <Ledger name="TallyPrime" main="bg-emerald-600" soft="bg-emerald-100" active={arrived ? row : -1} />
    </div>
  );
}

const EINVOICE_STEPS = [
  { icon: FileCheck2, label: 'Generate IRN', status: 'IRN generated', detail: 'IRN 6f1e…a90b · QR signed' },
  { icon: Truck, label: 'E-Way Bill', status: 'E-Way Bill created', detail: 'EWB 1812 4407 3391' },
  { icon: RefreshCw, label: 'Part-B', status: 'Vehicle updated', detail: 'Part-B · KA 01 AB 1234' },
  { icon: Printer, label: 'Print', status: 'Ready to print', detail: 'Invoice + E-Way Bill' },
  { icon: CircleX, label: 'Cancel', status: 'Cancel allowed', detail: 'Within the permitted window' },
];

// One sales invoice goes through IRN, E-Way Bill, Part-B, print and cancel without leaving the screen.
export function EInvoiceVisual() {
  const [ref, , step] = useStep(EINVOICE_STEPS.length, 1800);
  const current = EINVOICE_STEPS[step];
  return (
    <div ref={ref} className={`${stage} gap-3 bg-gradient-to-br from-orange-200 to-amber-100 px-4 sm:gap-5`} aria-hidden="true">
      <div className="w-full max-w-56 rounded-xl bg-white p-3 sm:p-4">
        <span className="flex items-center justify-between text-xs font-bold text-slate-900">
          Sales Invoice
          <span className="text-slate-400">INV-2048</span>
        </span>
        <span className="mt-2 block h-1.5 w-3/4 rounded-full bg-slate-200" />
        <span className="mt-1.5 block h-1.5 w-1/2 rounded-full bg-slate-200" />
        <span className="mt-2 flex justify-between text-xs font-bold text-slate-900">
          Total <span>₹23,600</span>
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={current.status}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="mt-3 block rounded-lg bg-orange-50 px-2 py-1.5"
          >
            <span className="flex items-center gap-1 text-xs font-bold text-orange-700">
              <Check size={12} className="shrink-0" />
              {current.status}
            </span>
            <span className="block truncate text-xs text-slate-500">{current.detail}</span>
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="hidden shrink-0 flex-col gap-1.5 sm:flex">
        {EINVOICE_STEPS.map(({ icon: Icon, label }, i) => (
          <span
            key={label}
            className={`flex items-center gap-2 rounded-lg px-2.5 py-1 text-xs font-bold transition-colors duration-300 ${i === step ? 'bg-orange-600 text-white' : 'bg-white/80 text-slate-600'}`}
          >
            <Icon size={13} />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

const ASSISTANT_CHATS = [
  { ask: 'What are this month’s sales?', answer: '₹4,82,300 so far, up 12% on last month' },
  { ask: 'Who owes me money?', answer: 'Metro Retail ₹38,400 and 4 more customers' },
  { ask: 'What do I owe vendors?', answer: '₹1,26,900 to 5 suppliers, 2 due this week' },
];

// A question in plain words, a short wait, then the answer from the business data.
export function AssistantVisual() {
  const [ref, , step] = useStep(ASSISTANT_CHATS.length * 2, 1700);
  const chat = ASSISTANT_CHATS[Math.floor(step / 2)];
  const answered = step % 2 === 1;
  return (
    <div ref={ref} className={`${stage} bg-gradient-to-br from-violet-200 to-fuchsia-100 px-4`} aria-hidden="true">
      <div className="flex w-full max-w-sm flex-col gap-2">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={chat.ask}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="ml-auto flex items-center gap-1.5 rounded-2xl rounded-br-sm bg-violet-700 px-3 py-2 text-sm font-semibold text-white"
          >
            <User size={13} className="shrink-0" />
            {chat.ask}
          </motion.span>
        </AnimatePresence>
        <span className="flex items-start gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-violet-700">
            <Sparkles size={15} />
          </span>
          <span className="min-h-10 rounded-2xl rounded-tl-sm bg-white px-3 py-2 text-sm font-semibold text-slate-800">
            {answered ? (
              <motion.span key={chat.answer} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                {chat.answer}
              </motion.span>
            ) : (
              <span className="flex h-5 items-center gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="h-1.5 w-1.5 rounded-full bg-violet-400"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                  />
                ))}
              </span>
            )}
          </span>
        </span>
      </div>
    </div>
  );
}

const SUPPLIER_ROWS = [
  { doc: 'RFQ-112', what: 'Request for quote', done: 'Quote sent' },
  { doc: 'PO-845', what: 'Purchase order', done: 'Accepted' },
  { doc: 'INV-S77', what: 'Supplier invoice', done: 'Submitted' },
];

// The supplier's own login: each document gets its reply in turn.
export function SupplierPortalVisual() {
  const [ref, , step] = useStep(SUPPLIER_ROWS.length + 1, 1400);
  return (
    <div ref={ref} className={`${stage} bg-gradient-to-br from-emerald-200 to-teal-100 px-4`} aria-hidden="true">
      <div className="w-full max-w-xs overflow-hidden rounded-xl bg-white">
        <span className="flex items-center gap-2 bg-emerald-700 px-3 py-2 text-xs font-bold text-white">
          <Store size={14} />
          Supplier Portal
          <span className="ml-auto font-medium opacity-80">Sharma Supplies</span>
        </span>
        <span className="flex flex-col divide-y divide-slate-100 px-3">
          {SUPPLIER_ROWS.map(({ doc, what, done }, i) => {
            const replied = i < step;
            return (
              <span key={doc} className="flex items-center gap-2 py-2">
                <span className="min-w-0 grow">
                  <span className="block text-xs font-bold text-slate-900">{doc}</span>
                  <span className="block truncate text-xs text-slate-500">{what}</span>
                </span>
                <span className={`flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-xs font-bold transition-colors duration-300 ${replied ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-400'}`}>
                  {replied ? <Check size={12} /> : null}
                  {replied ? done : 'Open'}
                </span>
              </span>
            );
          })}
        </span>
      </div>
    </div>
  );
}
