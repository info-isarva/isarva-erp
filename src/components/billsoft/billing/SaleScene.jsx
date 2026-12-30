'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, Mail, MessageCircle } from 'lucide-react';
import { useBeats } from './shared';

// One sale followed from quote to payment: customer on the left, shop on the right, and the same
// page between them. Drawn in 480 x 400 units. `phase` counts the beats inside the open step.
const SPRING = { type: 'spring', stiffness: 100, damping: 16 };
const SOFT = { duration: 0.4, ease: [0.22, 1, 0.36, 1] };

// Step numbers; same order as STEPS in BillingSales.jsx.
const ORDER = 2;
const CHALLAN = 3;
const INVOICE = 4;
const RETURN = 5;
const PAYMENT = 6;

// Row: [label, amount, beat it appears on]. Total: amount for each beat, the last one stays.
const DOCS = [
  { title: 'Quotation', rows: [['Rice × 10', '₹4,000', 0], ['Oil × 5', '₹1,000', 0]], label: 'Total', totals: ['₹5,000'], done: ['Approved', 2] },
  { title: 'Proforma', rows: [['Rice × 10', '₹4,000', 0], ['Oil × 5', '₹1,000', 0], ['GST 5%', '₹250', 1]], label: 'Total', totals: ['₹5,000', '₹5,250'], done: ['Details kept', 2] },
  { title: 'Sales Order', rows: [['Rice × 10', '₹4,000', 0], ['Oil × 5', '₹1,000', 0], ['GST 5%', '₹250', 0]], label: 'Total', totals: ['₹5,250'], done: ['Packed', 3], ticks: true },
  { title: 'Delivery Challan', rows: [['Rice', '10 of 10', 0], ['Oil', '5 of 5', 0]], label: 'Invoice', totals: ['Later'], done: ['Stock updated', 2] },
  { title: 'Tax Invoice', rows: [['Rice × 10', '₹4,000', 1], ['Oil × 5', '₹1,000', 1], ['GST 5%', '₹250', 2]], label: 'Total', totals: ['', '₹5,000', '₹5,250'], done: ['Sent', 3] },
  { title: 'Sales Return', rows: [['Bill', '₹5,250', 0], ['Oil × 1 back', '−₹200', 1], ['GST', '−₹10', 1]], label: 'Balance', totals: ['₹5,250', '₹5,250', '₹5,040'], done: ['Stock +1', 2] },
  { title: 'Payment In', rows: [['Bill', '₹5,040', 0], ['Received', '₹3,000', 1, '₹5,040']], label: 'Due', totals: ['₹5,040', '₹2,040', '₹2,040', '₹0'] },
];

const BEATS = [
  [700, 1500],
  [900, 1700],
  [700, 1400, 2100],
  [700, 1500],
  [900, 1700, 2500],
  [900, 1700],
  [900, 1500, 2300],
];

/* ---------- People and shop ---------- */

function Customer({ happy }) {
  return (
    <motion.g animate={{ y: happy ? [0, -8, 0] : 0 }} transition={{ duration: 0.5 }}>
      <path d="M32 214 q-6 -52 32 -52 q38 0 32 52 l2 32 H30 Z" className="fill-slate-800" />
      <path d="M12 332 q0 -76 52 -76 q52 0 52 76 Z" className="fill-emerald-500" />
      <path d="M52 236 h24 v20 q-12 14 -24 0 Z" className="fill-orange-300" />
      <circle cx="64" cy="212" r="27" className="fill-orange-200" />
      <path d="M36 210 q2 -34 30 -32 q26 0 26 30 q-20 -2 -30 -16 q-8 14 -26 18 Z" className="fill-slate-800" />
      <Face x={66} y={214} />
    </motion.g>
  );
}

function Shopkeeper({ happy }) {
  return (
    <motion.g animate={{ y: happy ? [0, -8, 0] : 0 }} transition={{ duration: 0.5 }}>
      <path d="M362 332 q0 -76 54 -76 q54 0 54 76 Z" className="fill-sky-300" />
      <path d="M390 332 V282 h52 v50 Z M396 284 l4 -26 h6 l-2 26 Z M436 284 l-4 -26 h-6 l2 26 Z" className="fill-billsoft" />
      <path d="M404 236 h24 v20 q-12 14 -24 0 Z" className="fill-orange-400" />
      <circle cx="416" cy="212" r="27" className="fill-orange-300" />
      <path d="M388 206 q0 -32 28 -32 q28 0 28 32 q-28 -16 -56 0 Z" className="fill-billsoft-dark" />
      <path d="M382 207 q20 -14 42 -9 l-2 5 q-20 -2 -40 4 Z" className="fill-billsoft-dark" />
      <Face x={412} y={216} moustache />
    </motion.g>
  );
}

function Face({ x, y, moustache }) {
  return (
    <g className="fill-slate-900">
      <circle cx={x - 9} cy={y - 2} r="2.6" />
      <circle cx={x + 9} cy={y - 2} r="2.6" />
      {moustache && <path d={`M${x - 11} ${y + 9} q11 -9 22 0 q-11 -2 -22 0 Z`} />}
      <path d={`M${x - 7} ${y + 11} q7 7 14 0`} fill="none" strokeWidth="2.4" strokeLinecap="round" className="stroke-slate-900" />
    </g>
  );
}

function Counter() {
  return (
    <>
      <rect x="6" y="342" width="468" height="54" rx="8" className="fill-blue-100" />
      <rect x="0" y="328" width="480" height="16" rx="8" className="fill-billsoft-dark" />
      <g fontSize="18" className="fill-slate-700 font-semibold">
        <text x="24" y="376">Customer</text>
        <text x="456" y="376" textAnchor="end">Your shop</text>
      </g>
    </>
  );
}

/* ---------- The page that changes ---------- */

function Page({ step, phase }) {
  const doc = DOCS[step];
  const total = doc.totals[Math.min(phase, doc.totals.length - 1)];
  const payment = step === PAYMENT;
  const paid = payment && phase >= 3;

  return (
    <motion.g
      key={step}
      initial={step === 0 ? { x: 316, y: 110, scale: 0.2, opacity: 0 } : { x: 138, y: 10, scaleX: 0, opacity: 1 }}
      animate={{ x: 138, y: 10, scale: 1, scaleX: 1, opacity: 1 }}
      transition={SPRING}
    >
      <rect x="-5" y="9" width="214" height="226" rx="16" className="fill-blue-900/10" />
      <rect width="204" height="228" rx="14" className="fill-white stroke-blue-100" />
      <path d="M0 14 A14 14 0 0 1 14 0 H190 A14 14 0 0 1 204 14 V44 H0 Z" className={paid ? 'fill-emerald-600' : 'fill-billsoft'} />
      <text x="16" y="29" fontSize="20" className="fill-white font-bold">{doc.title}</text>

      {doc.rows.map(([name, amount, beat, later], i) => {
        const on = phase >= beat;
        const y = 72 + i * 29;
        return (
          <g key={name} fontSize="18">
            {!on && <path d={`M16 ${y - 6} H96 M152 ${y - 6} H188`} strokeWidth="12" className="stroke-slate-100" />}
            <motion.g initial={{ opacity: on ? 1 : 0 }} animate={{ opacity: on ? 1 : 0, x: on ? 0 : -12 }} transition={SOFT}>
              <text x="16" y={y} className="fill-slate-700 font-semibold">{name}</text>
              <text x="188" y={y} textAnchor="end" className={`font-bold ${amount.startsWith('−') ? 'fill-red-600' : 'fill-slate-900'}`}>
                {later && phase >= 3 ? later : amount}
              </text>
            </motion.g>
            {doc.ticks && i < 2 && (
              <motion.g initial={{ scale: 0 }} animate={{ scale: phase > i ? 1 : 0 }} transition={SPRING}>
                <circle cx="105" cy={y - 6} r="8" className="fill-emerald-600" />
                <Check x={99} y={y - 12} width={12} height={12} strokeWidth={4} className="text-white" />
              </motion.g>
            )}
          </g>
        );
      })}

      <rect x="8" y="144" width="188" height="40" rx="9" className="fill-blue-50" />
      <text x="18" y="170" fontSize="18" className="fill-slate-900 font-bold">{doc.label}</text>
      <motion.text key={total} x="186" y="171" fontSize="22" textAnchor="end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={SOFT} className="fill-billsoft font-bold">
        {total}
      </motion.text>

      {payment ? <PaidBar phase={phase} /> : <Done text={doc.done[0]} on={phase >= doc.done[1]} />}
    </motion.g>
  );
}

function Done({ text, on }) {
  return (
    <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.6 }} transition={SPRING}>
      <circle cx="28" cy="206" r="12" className="fill-emerald-600" />
      <Check x={20} y={198} width={16} height={16} strokeWidth={3.5} className="text-white" />
      <text x="48" y="212" fontSize="18" className="fill-emerald-700 font-bold">{text}</text>
    </motion.g>
  );
}

function PaidBar({ phase }) {
  const status = phase >= 3 ? 'Paid' : phase >= 1 ? 'Partly paid' : 'Due';
  const share = phase >= 3 ? 1 : phase >= 1 ? 0.6 : 0.04;
  return (
    <>
      <text x="16" y="128" fontSize="18" className={`font-bold ${phase >= 3 ? 'fill-emerald-700' : 'fill-amber-700'}`}>{status}</text>
      <rect x="16" y="199" width="172" height="14" rx="7" className="fill-slate-200" />
      <motion.rect
        x="16"
        y="199"
        height="14"
        rx="7"
        initial={{ width: 7 }}
        animate={{ width: 172 * share }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={phase >= 3 ? 'fill-emerald-600' : 'fill-amber-500'}
      />
    </>
  );
}

/* ---------- What happens on the counter ---------- */

function Sack() {
  return (
    <>
      <path d="M4 6 q22 -8 44 0 l4 10 v44 q0 8 -8 8 H8 q-8 0 -8 -8 V16 Z" className="fill-amber-400" />
      <path d="M4 6 q22 -8 44 0 l4 10 H0 Z" className="fill-amber-500" />
      <text x="26" y="46" fontSize="18" textAnchor="middle" className="fill-amber-950 font-bold">Rice</text>
    </>
  );
}

function Bottle() {
  return (
    <>
      <rect x="12" y="0" width="16" height="9" rx="2" className="fill-billsoft-dark" />
      <path d="M13 9 h14 v5 q13 6 13 19 v27 q0 8 -8 8 H8 q-8 0 -8 -8 V33 q0 -13 13 -19 Z" className="fill-yellow-300" />
      <text x="20" y="50" fontSize="18" textAnchor="middle" className="fill-amber-950 font-bold">Oil</text>
    </>
  );
}

function Goods({ step, phase }) {
  const packing = step === ORDER;
  const packed = step === CHALLAN || step === INVOICE;
  const boxX = step === INVOICE || (step === CHALLAN && phase >= 1) ? -84 : 0; // handed to the customer
  const inBox = (beat) => packed || (packing && phase >= beat);
  const place = (hidden, x) => (hidden ? { x: 214, y: 276, scale: 0.6, opacity: 0 } : { x, y: 262, scale: 1, opacity: step === PAYMENT ? 0 : 1 });
  const bottleX = step === RETURN ? (phase >= 1 ? 318 : 122) : packing ? 312 : 254;

  return (
    <>
      <motion.g initial={false} animate={{ ...place(inBox(1), packing ? 126 : 182), ...(step === RETURN && { opacity: 0 }) }} transition={{ duration: 0.5, ease: 'easeInOut' }}>
        <Sack />
      </motion.g>
      <motion.g initial={false} animate={place(inBox(2), bottleX)} transition={{ duration: 0.6, ease: 'easeInOut' }}>
        <Bottle />
      </motion.g>
      <motion.g initial={false} animate={{ x: boxX, y: packing || packed ? 0 : 20, opacity: packing || packed ? 1 : 0 }} transition={SPRING}>
        <rect x="196" y="272" width="88" height="56" rx="4" className="fill-amber-300" />
        <motion.path
          d="M196 272 H284 V282 H196 Z"
          initial={false}
          animate={{ opacity: packed || phase >= 3 ? 1 : 0 }}
          className="fill-amber-500"
        />
        <rect x="212" y="289" width="56" height="28" rx="3" className="fill-white" />
        <path d="M219 294 v18 M224 294 v18 M232 294 v18 M236 294 v18 M243 294 v18 M250 294 v18 M254 294 v18 M261 294 v18" strokeWidth="2.6" className="stroke-slate-900" />
      </motion.g>
    </>
  );
}

function Scan() {
  return (
    <motion.path
      d="M118 0 H194"
      strokeWidth="3.5"
      strokeLinecap="round"
      className="stroke-red-500"
      initial={{ y: 286, opacity: 0 }}
      animate={{ y: [286, 320, 286, 320], opacity: [0, 1, 1, 0] }}
      transition={{ duration: 1.1, ease: 'easeInOut' }}
    />
  );
}

function SentToCustomer({ sent }) {
  return (
    <>
      <motion.g
        initial={{ x: 200, y: 90, opacity: 0 }}
        animate={sent ? { x: [200, 120, 48], y: [90, 70, 150], opacity: [0, 1, 0] } : { x: 200, y: 90, opacity: 0 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      >
        <rect width="34" height="44" rx="5" strokeWidth="2.5" className="fill-white stroke-billsoft" />
        <path d="M8 13 H26 M8 22 H26 M8 31 H19" strokeWidth="3" strokeLinecap="round" className="stroke-blue-300" />
      </motion.g>
      {[
        { Icon: Mail, x: 38, fill: 'fill-billsoft' },
        { Icon: MessageCircle, x: 90, fill: 'fill-emerald-600' },
      ].map(({ Icon, x, fill }, i) => (
        <motion.g key={x} initial={{ scale: 0 }} animate={{ scale: sent ? 1 : 0 }} transition={{ ...SPRING, delay: sent ? 0.5 + i * 0.15 : 0 }}>
          <circle cx={x} cy="122" r="21" className={fill} />
          <Icon x={x - 11} y={111} width={22} height={22} className="text-white" />
        </motion.g>
      ))}
    </>
  );
}

// Bubble over a head: a tick when the customer agrees, the change in stock over the shopkeeper.
function Bubble({ x, on, children }) {
  return (
    <motion.g initial={{ scale: 0, opacity: 0 }} animate={{ scale: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={SPRING}>
      <path d={`M${x - 26} 106 h52 q10 0 10 10 v26 q0 10 -10 10 h-18 l-8 12 l-8 -12 h-18 q-10 0 -10 -10 v-26 q0 -10 10 -10 Z`} className="fill-white stroke-blue-200" strokeWidth="2" />
      {children}
    </motion.g>
  );
}

function Coins({ phase }) {
  return [0, 1, 2, 3, 4].map((i) => {
    const moved = phase >= (i < 3 ? 1 : 3);
    const y = 316 - i * 11;
    return (
      <motion.g
        key={i}
        initial={{ x: 146, y, opacity: 0 }}
        animate={moved ? { x: 316, y: [y, 250, y], opacity: 1 } : { x: 146, y, opacity: 1 }}
        transition={{ duration: 0.6, delay: moved ? (i % 3) * 0.1 : 0, ease: 'easeInOut' }}
      >
        <rect x="-24" width="48" height="12" rx="6" strokeWidth="1.5" className="fill-amber-400 stroke-amber-600" />
      </motion.g>
    );
  });
}

export default function SaleScene({ step }) {
  const [ref, phase] = useBeats(step, BEATS);
  const customerHappy = (step === 0 && phase >= 2) || (step === CHALLAN && phase >= 2) || (step === INVOICE && phase >= 3);
  const shopHappy = (step === RETURN && phase >= 2) || (step === PAYMENT && phase >= 3);

  return (
    <div ref={ref}>
      <svg viewBox="0 0 480 400" className="h-auto w-full overflow-visible" aria-hidden="true">
        <path
          d="M58 92 C 112 12, 236 26, 318 18 C 412 10, 476 78, 470 180 C 468 240, 470 300, 456 334 H24 C 6 270, 4 170, 58 92 Z"
          className="fill-blue-50"
        />
        <Customer happy={customerHappy} />
        <Shopkeeper happy={shopHappy} />
        <Counter />
        <Goods step={step} phase={phase} />
        <Page step={step} phase={phase} />
        <Bubble x={64} on={step === 0 && phase >= 2}>
          <Check x={50} y={115} width={28} height={28} strokeWidth={3.5} className="text-emerald-600" />
        </Bubble>
        <Bubble x={416} on={(step === CHALLAN || step === RETURN) && phase >= 2}>
          <text x="416" y="137" fontSize="22" textAnchor="middle" className={`font-bold ${step === CHALLAN ? 'fill-red-600' : 'fill-emerald-700'}`}>{step === CHALLAN ? '−15' : '+1'}</text>
        </Bubble>
        {step === INVOICE && phase < 2 && <Scan />}
        {step === INVOICE && <SentToCustomer sent={phase >= 3} />}
        {step === PAYMENT && <Coins phase={phase} />}
      </svg>
    </div>
  );
}
