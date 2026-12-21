'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, Mail, MapPin, MessageCircle, RefreshCw } from 'lucide-react';

// One drawing, 480 x 420 units, shared by all five scenes. The bill stays on stage and moves
// between them; `phase` counts the beats inside the current scene.
const SPRING = { type: 'spring', stiffness: 90, damping: 17 };
const SOFT = { duration: 0.45, ease: [0.22, 1, 0.36, 1] };

const show = (on) => ({ opacity: on ? 1 : 0 });

const BILL_POSES = [
  { x: 212, y: 52, scale: 1 },
  { x: 125, y: 14, scale: 1 },
  { x: 8, y: 52, scale: 0.95 },
  { x: 246, y: 52, scale: 0.95 },
  { x: 24, y: 52, scale: 1 },
];

function Label({ children, size = 18, className = 'fill-slate-700 font-semibold', ...rest }) {
  return (
    <text fontSize={size} className={className} {...rest}>
      {children}
    </text>
  );
}

/* ---------- Loose shop papers ---------- */

const SCRIBBLE = 'q 6 -9 12 0 t 12 0 t 12 0 t 12 0 t 12 0';

function BillBook() {
  return (
    <>
      <rect x="-75" y="-90" width="150" height="180" rx="4" className="fill-amber-50 stroke-amber-200" />
      <path d="M-52 -90 V90" className="stroke-red-300" />
      {[-44, -16, 12, 40, 68].map((y) => (
        <path key={y} d={`M-75 ${y} H75`} className="stroke-sky-200" />
      ))}
      <Label x="-42" y="-58">Bill book</Label>
      <g fill="none" strokeWidth="2.5" strokeLinecap="round" className="stroke-blue-900">
        <path d={`M-42 -22 ${SCRIBBLE}`} />
        <path d={`M-42 6 ${SCRIBBLE}`} />
        <path d="M-42 34 q 6 -9 12 0 t 12 0 t 12 0" />
        <path d="M34 -28 l10 -4 v14 M54 -30 q10 0 4 12 M36 2 q12 -6 8 8 M30 60 h32" />
      </g>
      <path d="M-46 8 L22 2" strokeWidth="2.5" className="stroke-red-500" />
    </>
  );
}

function StockRegister() {
  return (
    <>
      <rect x="-80" y="-75" width="160" height="150" rx="4" className="fill-emerald-50 stroke-emerald-200" />
      <Label x="-66" y="-50">Stock register</Label>
      <g className="stroke-emerald-300">
        {[-38, -12, 14, 40].map((y) => (
          <path key={y} d={`M-80 ${y} H80`} />
        ))}
        <path d="M-10 -38 V75 M36 -38 V75" />
      </g>
      <g fill="none" strokeWidth="2.5" strokeLinecap="round" className="stroke-slate-700">
        <path d="M-66 -20 q 6 -9 12 0 t 12 0 t 12 0 M-66 6 q 6 -9 12 0 t 12 0 M-66 32 q 6 -9 12 0 t 12 0 t 12 0" />
        <path d="M8 -32 v14 M16 -30 q10 0 2 12 M6 -4 h12 M54 -30 l-6 10 h12 M50 24 q14 -4 6 10" />
      </g>
    </>
  );
}

function PurchaseSlip() {
  return (
    <>
      <path d="M-65 -70 H65 V62 l-13 9 l-13 -9 l-13 9 l-13 -9 l-13 9 l-13 -9 l-13 9 l-13 -9 l-13 9 l-13 -9 Z" className="fill-rose-50 stroke-rose-200" />
      <Label x="-50" y="-42">Purchase</Label>
      <g strokeWidth="3" strokeDasharray="7 5" className="stroke-rose-300">
        <path d="M-50 -20 H14 M32 -20 H50 M-50 2 H4 M32 2 H50 M-50 24 H20 M32 24 H50" />
      </g>
      <path d="M-50 46 H50" strokeWidth="2" className="stroke-rose-400" />
    </>
  );
}

function PaymentNote() {
  return (
    <>
      <path d="M-58 -55 H58 V36 L38 56 H-58 Z" className="fill-yellow-200" />
      <path d="M58 36 H38 V56 Z" className="fill-yellow-300" />
      <Label x="-44" y="-26">Payment</Label>
      <g fill="none" strokeWidth="2.5" strokeLinecap="round" className="stroke-slate-700">
        <path d={`M-44 4 ${SCRIBBLE}`} />
        <path d="M-44 30 q 6 -9 12 0 t 12 0" />
      </g>
    </>
  );
}

const PAPERS = [
  { Paper: BillBook, x: 105, y: 125, rotate: -11 },
  { Paper: StockRegister, x: 330, y: 98, rotate: 8 },
  { Paper: PurchaseSlip, x: 215, y: 305, rotate: 10 },
  { Paper: PaymentNote, x: 385, y: 285, rotate: -9 },
];

function LoosePapers({ loose }) {
  return PAPERS.map(({ Paper, x, y, rotate }, i) => (
    <motion.g
      key={x}
      initial={false}
      animate={loose ? { x, y, rotate, scale: 1, opacity: 1 } : { x: 327, y: 207, rotate: 0, scale: 0.7, opacity: 0 }}
      transition={{ ...SPRING, delay: i * 0.07, opacity: { duration: 0.3, delay: loose ? 0 : 0.35 + i * 0.07 } }}
      style={{ filter: 'drop-shadow(0 8px 10px rgba(30, 58, 138, 0.14))' }}
    >
      <Paper />
    </motion.g>
  ));
}

/* ---------- The bill ---------- */

function BillRow({ y, name, amount, on }) {
  return (
    <>
      <motion.g initial={false} animate={show(!on)} transition={SOFT} className="fill-slate-100">
        <rect x="18" y={y - 14} width="96" height="14" rx="7" />
        <rect x="164" y={y - 14} width="48" height="14" rx="7" />
      </motion.g>
      <motion.g initial={false} animate={{ opacity: on ? 1 : 0, x: on ? 0 : -14 }} transition={SOFT}>
        <Label x="18" y={y}>{name}</Label>
        <Label x="212" y={y} textAnchor="end" className="fill-slate-900 font-bold">{amount}</Label>
      </motion.g>
    </>
  );
}

function Bill({ step, phase }) {
  const scanning = step === 0;
  const quote = step === 1 && phase < 1;
  const paid = step > 1 || (step === 1 && phase >= 2);
  const totalled = !scanning || phase >= 4;

  return (
    <motion.g
      initial={false}
      animate={{ ...BILL_POSES[step], opacity: scanning && phase < 1 ? 0 : 1 }}
      transition={{ ...SPRING, opacity: { duration: 0.35, delay: scanning && phase === 1 ? 0.3 : 0 } }}
      style={{ filter: 'drop-shadow(0 16px 20px rgba(30, 58, 138, 0.2))' }}
    >
      <rect width="230" height="310" rx="14" className="fill-white" />
      <path d="M0 14 A14 14 0 0 1 14 0 H216 A14 14 0 0 1 230 14 V52 H0 Z" className="fill-billsoft" />
      <motion.g initial={false} animate={show(quote)} transition={SOFT}>
        <Label x="18" y="33" size={20} className="fill-white font-bold">Quotation</Label>
      </motion.g>
      <motion.g initial={false} animate={show(!quote)} transition={SOFT}>
        <Label x="18" y="33" size={20} className="fill-white font-bold">Tax Invoice</Label>
      </motion.g>

      <BillRow y={88} name="Rice 5 kg" amount="₹400" on={!scanning || phase >= 2} />
      <BillRow y={122} name="Oil 1 L" amount="₹200" on={!scanning || phase >= 3} />
      <path d="M18 138 H212" strokeDasharray="4 4" className="stroke-slate-300" />
      <BillRow y={166} name="GST 5%" amount="₹30" on={totalled} />

      <rect x="10" y="182" width="210" height="46" rx="10" className="fill-blue-50" />
      <Label x="22" y="212" size={20} className="fill-slate-900 font-bold">Total</Label>
      <motion.g initial={false} animate={{ opacity: totalled ? 1 : 0, scale: totalled ? 1 : 0.6 }} transition={SPRING}>
        <Label x="208" y="213" size={24} textAnchor="end" className="fill-billsoft font-bold">₹630</Label>
      </motion.g>

      <g className="fill-slate-100">
        <rect x="18" y="248" width="84" height="10" rx="5" />
        <rect x="18" y="266" width="60" height="10" rx="5" />
      </g>
      <path
        d="M168 246h14v14h-14z M196 246h14v14h-14z M168 274h14v14h-14z M187 250h5v9h-5z M186 264h9v5h-9z M200 265h10v5h-10z M187 275h6v13h-6z M198 276h5v6h-5z M206 282h5v6h-5z"
        className="fill-slate-700"
      />
      <motion.g initial={false} animate={{ opacity: paid ? 1 : 0, scale: paid ? 1 : 1.8, rotate: -10 }} transition={SPRING}>
        <rect x="26" y="246" width="96" height="42" rx="8" strokeWidth="3.5" className="fill-white stroke-emerald-600" />
        <Label x="74" y="275" size={24} textAnchor="middle" className="fill-emerald-600 font-bold">PAID</Label>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Scene 1: scan ---------- */

const BARS = [0, 5, 13, 17, 26, 31, 40, 44, 53, 59, 66];

function Barcode({ x, y }) {
  return (
    <g>
      <rect x={x - 8} y={y - 6} width="86" height="48" rx="4" className="fill-white" />
      {BARS.map((bar, i) => (
        <rect key={bar} x={x + bar} y={y} width={i % 3 === 0 ? 4 : 2} height="36" className="fill-slate-900" />
      ))}
    </g>
  );
}

function ScanScene({ phase }) {
  const rice = phase === 1 || phase === 2;
  const oil = phase >= 3;
  const beam = phase >= 1 && phase <= 3;

  return (
    <>
      <motion.g initial={false} animate={{ opacity: rice ? 1 : 0, x: rice ? 0 : -50 }} transition={SOFT}>
        <path d="M44 122 q54 -14 108 0 l10 18 v148 q0 16 -16 16 H50 q-16 0 -16 -16 V140 Z" className="fill-amber-400" />
        <path d="M44 122 q54 -14 108 0 l10 18 H34 Z" className="fill-amber-500" />
        <Label x="98" y="178" size={26} textAnchor="middle" className="fill-amber-950 font-bold">Rice</Label>
        <Label x="98" y="202" textAnchor="middle" className="fill-amber-950 font-semibold">5 kg</Label>
      </motion.g>
      <motion.g initial={false} animate={{ opacity: oil ? 1 : 0, x: oil ? 0 : -50 }} transition={{ ...SOFT, delay: oil ? 0.15 : 0 }}>
        <rect x="80" y="98" width="36" height="20" rx="5" className="fill-billsoft-dark" />
        <path d="M84 118 h28 v14 q36 12 36 44 v112 q0 16 -16 16 H64 q-16 0 -16 -16 V176 q0 -32 36 -44 Z" className="fill-yellow-300" />
        <Label x="98" y="186" size={26} textAnchor="middle" className="fill-amber-950 font-bold">Oil</Label>
        <Label x="98" y="208" textAnchor="middle" className="fill-amber-950 font-semibold">1 L</Label>
      </motion.g>
      <motion.g initial={false} animate={show(phase >= 1)} transition={SOFT}>
        <Barcode x={63} y={236} />
      </motion.g>
      {beam && (
        <motion.path
          key={oil ? 'oil' : 'rice'}
          d="M46 0 H150"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="stroke-red-500"
          initial={{ y: 228, opacity: 0 }}
          animate={{ y: [228, 280, 228, 280], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
        />
      )}
    </>
  );
}

/* ---------- Scene 2: quote to paid ---------- */

function FlowScene({ phase }) {
  const at = Math.min(phase, 2);
  return (
    <>
      <path d="M90 360 H390" strokeWidth="5" strokeLinecap="round" className="stroke-blue-200" />
      <motion.path
        d="M90 360 H390"
        strokeWidth="5"
        strokeLinecap="round"
        className="stroke-billsoft"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: at / 2 }}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
      />
      {['Quote', 'Invoice', 'Paid'].map((name, i) => {
        const done = i <= at;
        return (
          <g key={name}>
            <motion.circle
              cx={90 + i * 150}
              cy="360"
              r="17"
              strokeWidth="4"
              initial={false}
              animate={{ scale: i === at ? 1.15 : 1 }}
              transition={{ ...SPRING, delay: done ? 0.35 : 0 }}
              className={`transition-colors duration-500 ${done ? 'fill-billsoft stroke-billsoft' : 'fill-white stroke-blue-200'}`}
            />
            {done && <Check x={81 + i * 150} y={351} width={18} height={18} strokeWidth={3.5} className="text-white" />}
            <Label x={90 + i * 150} y="403" size={20} textAnchor="middle" className={done ? 'fill-slate-900 font-bold' : 'fill-slate-500 font-semibold'}>
              {name}
            </Label>
          </g>
        );
      })}
    </>
  );
}

/* ---------- Scene 3: stock and branches ---------- */

function Box({ x = 0, y = 0 }) {
  return (
    <g>
      <rect x={x} y={y} width="46" height="42" rx="4" className="fill-amber-300" />
      <rect x={x + 18} y={y} width="10" height="42" className="fill-amber-500" />
    </g>
  );
}

function StockScene({ phase }) {
  const sold = phase >= 2;
  return (
    <>
      <Label x="262" y="62" size={20}>In stock</Label>
      <motion.text
        key={sold ? 'after' : 'before'}
        x="464"
        y="68"
        fontSize={44}
        textAnchor="end"
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SOFT}
        className="fill-slate-900 font-bold"
      >
        {sold ? 47 : 48}
      </motion.text>

      {[262, 314, 366].map((x) => <Box key={x} x={x} y={106} />)}
      {[262, 314, 366, 418].map((x) => <Box key={x} x={x} y={188} />)}
      <g className="fill-slate-700">
        <rect x="254" y="148" width="216" height="8" rx="4" />
        <rect x="254" y="230" width="216" height="8" rx="4" />
      </g>
      <motion.g
        initial={{ x: 418, y: 106 }}
        animate={phase >= 1 ? { x: [418, 330, 190], y: [106, 40, 150], scale: [1, 1, 0.4], opacity: [1, 1, 0] } : { x: 418, y: 106, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      >
        <Box />
      </motion.g>

      {[
        { x: 306, name: 'Main shop', count: sold ? 47 : 48 },
        { x: 418, name: 'Branch', count: 32 },
      ].map(({ x, name, count }, i) => {
        const lit = phase >= 3;
        return (
          <g key={name}>
            <motion.g initial={{ y: 0 }} animate={{ y: lit ? [0, -12, 0] : 0 }} transition={{ duration: 0.5, delay: i * 0.18 }}>
              <MapPin
                x={x - 20}
                y={272}
                width={40}
                height={40}
                className={`transition-colors duration-500 ${lit ? 'fill-billsoft text-white' : 'fill-slate-300 text-white'}`}
              />
            </motion.g>
            <Label x={x} y="338" textAnchor="middle">{name}</Label>
            <Label x={x} y="366" size={24} textAnchor="middle" className="fill-slate-900 font-bold">{count}</Label>
          </g>
        );
      })}
    </>
  );
}

/* ---------- Scene 4: dashboard ---------- */

const DAYS = [
  { day: 'M', h: 70 },
  { day: 'T', h: 98 },
  { day: 'W', h: 86 },
  { day: 'T', h: 128 },
  { day: 'F', h: 146 },
  { day: 'S', h: 196 },
];
const barX = (i) => 18 + i * 37;
const BASE = 336;
const TREND = DAYS.map(({ h }, i) => `${i ? 'L' : 'M'}${barX(i) + 13} ${BASE - h - 20}`).join(' ');

function GraphScene({ phase }) {
  return (
    <>
      <Label x="18" y="72" size={20}>Sales this week</Label>
      <path d={`M10 ${BASE} H238`} strokeWidth="3" strokeLinecap="round" className="stroke-slate-300" />
      {DAYS.map(({ day, h }, i) => {
        const today = i === DAYS.length - 1;
        const up = phase >= (today ? 2 : 1);
        return (
          <g key={i}>
            <motion.rect
              x={barX(i)}
              width="26"
              rx="6"
              initial={{ height: 0, y: BASE }}
              animate={{ height: up ? h : 0, y: up ? BASE - h : BASE }}
              transition={{ ...SPRING, delay: today ? 0 : i * 0.08 }}
              className={today ? 'fill-billsoft' : 'fill-blue-300'}
            />
            <Label x={barX(i) + 13} y="360" textAnchor="middle">{day}</Label>
          </g>
        );
      })}
      <motion.path
        d={TREND}
        fill="none"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-emerald-500"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: phase >= 3 ? 1 : 0, opacity: phase >= 3 ? 1 : 0 }}
        transition={{ duration: 0.9, ease: 'easeInOut', opacity: { duration: 0.1 } }}
      />
    </>
  );
}

// The bill's total leaves the bill and lands on today's bar.
function TotalToken({ phase }) {
  return (
    <motion.g
      initial={{ x: 382, y: 244, opacity: 0 }}
      animate={phase >= 1 ? { x: [382, 300, 178], y: [244, 170, 292], opacity: [0, 1, 0] } : { x: 382, y: 244, opacity: 0 }}
      transition={{ duration: 1, ease: 'easeInOut' }}
    >
      <rect width="76" height="36" rx="18" className="fill-billsoft" />
      <Label x="38" y="25" size={20} textAnchor="middle" className="fill-white font-bold">₹630</Label>
    </motion.g>
  );
}

/* ---------- Scene 5: share and sync ---------- */

const TARGETS = [
  { name: 'Email', icon: Mail, y: 68, fill: 'fill-billsoft' },
  { name: 'WhatsApp', icon: MessageCircle, y: 190, fill: 'fill-emerald-600' },
  { name: 'Tally', icon: RefreshCw, y: 312, fill: 'fill-slate-700' },
];

function ShareScene({ phase }) {
  return TARGETS.map(({ name, icon: Icon, y, fill }, i) => {
    const sent = phase > i;
    return (
      <g key={name}>
        <path d={`M262 207 C 310 207, 320 ${y}, 366 ${y}`} fill="none" strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round" className="stroke-blue-300" />
        <motion.g
          initial={{ x: 240, y: 185, opacity: 0 }}
          animate={sent ? { x: [240, 298, 384], y: [185, (207 + y) / 2 - 22, y - 22], opacity: [0, 1, 0] } : { x: 240, y: 185, opacity: 0 }}
          transition={{ duration: 0.75, ease: 'easeInOut' }}
        >
          <rect width="34" height="44" rx="5" className="fill-white stroke-billsoft" strokeWidth="2.5" />
          <path d="M8 13 H26 M8 22 H26 M8 31 H19" strokeWidth="3" strokeLinecap="round" className="stroke-blue-300" />
        </motion.g>
        <motion.g initial={{ scale: 1 }} animate={{ scale: sent ? [1, 1, 1.12, 1] : 1 }} transition={{ duration: 0.95 }}>
          <circle cx="404" cy={y} r="35" className={fill} />
          <Icon x={388} y={y - 16} width={32} height={32} className="text-white" />
        </motion.g>
        <motion.g initial={{ scale: 0, opacity: 0 }} animate={{ scale: sent ? 1 : 0, opacity: sent ? 1 : 0 }} transition={{ ...SPRING, delay: sent ? 0.7 : 0 }}>
          <circle cx="433" cy={y - 25} r="13" strokeWidth="3" className="fill-emerald-500 stroke-white" />
          <Check x={425} y={y - 33} width={16} height={16} strokeWidth={4} className="text-white" />
        </motion.g>
        <Label x="404" y={y + 57} size={20} textAnchor="middle">{name}</Label>
      </g>
    );
  });
}

export default function PapersToBill({ step, phase }) {
  return (
    <svg viewBox="0 0 480 420" className="h-auto w-full overflow-visible" aria-hidden="true">
      <path
        d="M66 78 C 130 8, 238 26, 318 20 C 412 14, 474 84, 470 190 C 467 288, 448 384, 346 398 C 248 412, 146 414, 72 372 C 2 332, 4 146, 66 78 Z"
        className="fill-blue-50"
      />
      <LoosePapers loose={step === 0 && phase < 1} />
      <motion.g key={step} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.1 }}>
        {step === 1 && <FlowScene phase={phase} />}
        {step === 2 && <StockScene phase={phase} />}
        {step === 3 && <GraphScene phase={phase} />}
        {step === 4 && <ShareScene phase={phase} />}
      </motion.g>
      <Bill step={step} phase={phase} />
      {step === 0 && <ScanScene phase={phase} />}
      {step === 3 && <TotalToken phase={phase} />}
    </svg>
  );
}
