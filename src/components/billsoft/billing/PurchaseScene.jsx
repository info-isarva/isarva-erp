'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, Truck, Zap } from 'lucide-react';

// `overflow-visible` lets the street run to the screen edges; the section clips it.
// One street: suppliers on the left, your shop on the right, the purchase page between them.
// Desktop shows all of it; phones see a 480-wide window that follows the action.
const SPRING = { type: 'spring', stiffness: 100, damping: 17 };
const SOFT = { duration: 0.4, ease: [0.22, 1, 0.36, 1] };

export const PURCHASE_BEATS = [
  [500, 1000, 1500],
  [500, 1500],
  [500, 1000, 1700],
  [900, 1800],
  [600, 1300, 2100],
  [300, 2100, 2900],
  [500, 1300, 2900],
  [700, 1500, 2300],
  [700, 1500, 2300],
];

// Row: [label, amount, beat it appears on]. An amount can be a list, one entry per beat.
const PAGES = [
  { title: 'Suppliers', rows: [['Supplier A', '✓', 1], ['Supplier B', '✓', 2], ['Supplier C', '✓', 3]], done: ['Approved', 3] },
  { title: 'RFQ', rows: [['Supplier A', '₹52,000', 1], ['Supplier B', '₹48,000', 1], ['Supplier C', '₹50,000', 1]], done: ['Best offer: B', 2], pick: 1 },
  { title: 'Quotations', rows: [['Quote A', '₹52,000', 1], ['Quote B', '₹48,000', 2], ['Quote C', '₹50,000', 3]], done: ['All saved', 3] },
  { title: 'Proforma', rows: [['From', 'Supplier B', 1], ['Rice × 100', '₹48,000', 1], ['Per bag', '₹480', 1]], done: ['Ready to order', 2] },
  { title: 'Purchase Order', rows: [['Rice × 100', '₹48,000', 0], ['10 Jan', '60 bags', 1], ['20 Jan', '40 bags', 2]], done: ['Sent to B', 3] },
  { title: 'Receipt', rows: [['Ordered', '100', 0], ['Received', '60', 2], ['Pending', '40', 2]], done: ['Matched', 3] },
  { title: 'Return', rows: [['Bill', '₹28,800', 0], ['2 bags', '−₹960', 1], ['Payable', '₹27,840', 2]], done: ['Stock updated', 2] },
  { title: 'Expenses', rows: [['Transport', '₹1,200', 1], ['Power', '₹2,500', 2], ['Total', '₹3,700', 3]], done: ['In your reports', 3] },
  { title: 'Payment Out', rows: [['Payable', '₹27,840', 0], ['Paid', ['', '₹15,000', '₹15,000', '₹27,840'], 1], ['Due', ['₹27,840', '₹12,840', '₹12,840', '₹0'], 0]], done: ['Settled', 3] },
];

const PAGE_X = 340;
const STALLS = [
  { name: 'A', x: 60, roof: 'fill-amber-400', price: '₹52,000' },
  { name: 'B', x: 152, roof: 'fill-emerald-500', price: '₹48,000' },
  { name: 'C', x: 244, roof: 'fill-rose-400', price: '₹50,000' },
];

// True when the shop side of the street is where things happen.
function atShop(step, phase) {
  if (step === 5) return phase >= 1;
  if (step === 6) return phase < 3;
  return step === 7;
}

function Tick({ x, y, r = 12, on = true, delay = 0 }) {
  return (
    <motion.g initial={{ scale: 0 }} animate={{ scale: on ? 1 : 0 }} transition={{ ...SPRING, delay }}>
      <circle cx={x} cy={y} r={r} className="fill-emerald-600" />
      <Check x={x - r * 0.65} y={y - r * 0.65} width={r * 1.3} height={r * 1.3} strokeWidth={3.5} className="text-white" />
    </motion.g>
  );
}

/* ---------- The street ---------- */

function Street() {
  return (
    <>
      {Array.from({ length: 11 }, (_, i) => (
        <path key={i} d={`M${-910 + i * 235} 250 a190 ${i % 2 ? 104 : 72} 0 0 1 380 0 Z`} className="fill-blue-100" />
      ))}
      <rect x="-900" y="250" width="2700" height="46" className="fill-slate-300" />
      <rect x="-900" y="246" width="2700" height="7" className="fill-slate-400" />
      <path d="M-900 276 H1800" strokeWidth="3" strokeDasharray="22 18" className="stroke-white" />
    </>
  );
}

function Awning({ x, y, width, roof }) {
  const parts = 4;
  const w = width / parts;
  return Array.from({ length: parts }, (_, i) => (
    <path
      key={i}
      d={`M${x + i * w} ${y} h${w} v18 a${w / 2} ${w / 2.4} 0 0 1 ${-w} 0 Z`}
      className={i % 2 ? 'fill-white' : roof}
    />
  ));
}

function Stall({ stall, step, phase, index }) {
  const { name, x, roof, price } = stall;
  const approved = step > 0 || phase > index;
  const bidding = step === 1 && phase >= 1;
  const best = bidding && phase >= 2 && index === 1;
  const buying = step < 3 || index === 1;

  return (
    <g>
      <motion.g initial={false} animate={{ opacity: buying ? 1 : 0.45 }} transition={SOFT}>
        <rect x={x + 4} y="164" width="76" height="83" className="fill-white" />
        <rect x={x + 12} y="198" width="28" height="30" rx="3" className="fill-blue-100" />
        <rect x={x + 48} y="198" width="24" height="49" rx="3" className="fill-slate-700" />
        <Awning x={x} y={156} width={84} roof={roof} />
        <circle cx={x + 42} cy="146" r="18" className="fill-billsoft-dark" />
        <text x={x + 42} y="153" fontSize="20" textAnchor="middle" className="fill-white font-bold">{name}</text>
      </motion.g>
      <Tick x={x + 60} y={132} r={10} on={approved} />
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: bidding ? 1 : 0, y: bidding ? 0 : 20, scale: best ? 1.08 : 1 }}
        transition={{ ...SPRING, delay: bidding && phase < 2 ? index * 0.18 : 0 }}
      >
        <path d={`M${x + 8} 72 h68 q8 0 8 8 v18 q0 8 -8 8 h-26 l-8 9 l-8 -9 h-26 q-8 0 -8 -8 v-18 q0 -8 8 -8 Z`} strokeWidth="1.5" className={best ? 'fill-emerald-600 stroke-emerald-600' : 'fill-white stroke-blue-200'} />
        <text x={x + 42} y="95" fontSize="18" textAnchor="middle" className={`font-bold ${best ? 'fill-white' : 'fill-slate-900'}`}>{price}</text>
      </motion.g>
    </g>
  );
}

function Shop({ stock }) {
  return (
    <g>
      <rect x="622" y="126" width="196" height="121" className="fill-white" />
      <rect x="616" y="86" width="208" height="38" rx="8" className="fill-billsoft-dark" />
      <text x="720" y="112" fontSize="20" textAnchor="middle" className="fill-white font-bold">Your shop</text>
      <Awning x={616} y={124} width={208} roof="fill-billsoft" />
      <rect x="766" y="176" width="40" height="71" rx="4" className="fill-slate-700" />
      <rect x="636" y="168" width="118" height="79" rx="4" className="fill-blue-100" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const on = i < stock;
        return (
          <motion.g key={i} initial={false} animate={{ opacity: on ? 1 : 0, y: on ? 0 : -16 }} transition={{ ...SPRING, delay: on ? i * 0.08 : 0 }}>
            <Bag x={644 + (i % 3) * 36} y={i < 3 ? 215 : 183} />
          </motion.g>
        );
      })}
    </g>
  );
}

function Bag({ x, y }) {
  return (
    <g>
      <rect x={x} y={y} width="30" height="30" rx="6" className="fill-amber-400" />
      <rect x={x} y={y + 9} width="30" height="7" className="fill-amber-600" />
    </g>
  );
}

function DeliveryTruck({ step, phase }) {
  const delivered = (step === 5 && phase >= 1) || (step === 6 && phase < 2);
  const returning = step === 6 && phase >= 1;
  const loaded = step === 5 ? phase < 2 : returning;
  const x = delivered ? 490 : 66;

  return (
    <motion.g initial={false} animate={{ x }} transition={{ duration: 1.6, ease: 'easeInOut' }}>
      <motion.g initial={false} animate={{ scaleX: returning ? -1 : 1 }} transition={{ duration: 0.3 }}>
        <rect x="0" y="252" width="82" height="22" rx="4" className="fill-billsoft-dark" />
        <motion.g initial={false} animate={{ opacity: loaded ? 1 : 0 }} transition={SOFT}>
          <Bag x={6} y={222} />
          <Bag x={42} y={222} />
        </motion.g>
        <path d="M84 274 V228 q0 -6 6 -6 h18 q6 0 9 6 l9 20 q2 4 2 8 v18 Z" className="fill-billsoft" />
        <path d="M94 230 h13 l9 19 h-22 Z" className="fill-blue-100" />
      </motion.g>
      {[24, 102].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="276" r="12" className="fill-slate-800" />
          <motion.path
            d={`M${cx - 7} 276 h14 M${cx} 269 v14`}
            strokeWidth="2.5"
            className="stroke-slate-400"
            initial={false}
            animate={{ rotate: delivered ? 1080 : 0 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
          />
        </g>
      ))}
    </motion.g>
  );
}

/* ---------- The purchase page ---------- */

function Page({ step, phase }) {
  const { title, rows, done, pick } = PAGES[step];
  return (
    <motion.g key={step} initial={{ x: PAGE_X, y: 10, scaleX: 0 }} animate={{ x: PAGE_X, y: 10, scaleX: 1 }} transition={SPRING}>
      <rect x="-5" y="8" width="226" height="184" rx="16" className="fill-blue-900/10" />
      <rect width="216" height="186" rx="14" className="fill-white stroke-blue-100" />
      <path d="M0 14 A14 14 0 0 1 14 0 H202 A14 14 0 0 1 216 14 V40 H0 Z" className="fill-billsoft" />
      <text x="14" y="27" fontSize="19" className="fill-white font-bold">{title}</text>
      {pick !== undefined && (
        <motion.rect x="6" y={49 + pick * 30} width="204" height="28" rx="8" initial={{ opacity: 0 }} animate={{ opacity: phase >= 2 ? 1 : 0 }} transition={SOFT} className="fill-emerald-100" />
      )}
      {rows.map(([name, value, beat], i) => {
        const on = phase >= beat;
        const y = 69 + i * 30;
        const amount = Array.isArray(value) ? value[Math.min(phase, value.length - 1)] : value;
        return (
          <g key={name} fontSize="18">
            <motion.path d={`M14 ${y - 6} H88 M160 ${y - 6} H202`} strokeWidth="12" initial={{ opacity: on ? 0 : 1 }} animate={{ opacity: on ? 0 : 1 }} transition={SOFT} className="stroke-slate-100" />
            <motion.g initial={{ opacity: on ? 1 : 0 }} animate={{ opacity: on ? 1 : 0, x: on ? 0 : -10 }} transition={SOFT}>
              <text x="14" y={y} className="fill-slate-700 font-semibold">{name}</text>
              {amount === '✓' ? (
                <Tick x={191} y={y - 6} r={10} on={on} />
              ) : (
                <text x="202" y={y} textAnchor="end" className={`font-bold ${amount.startsWith('−') ? 'fill-red-600' : 'fill-slate-900'}`}>{amount}</text>
              )}
            </motion.g>
          </g>
        );
      })}
      <path d="M14 144 H202" strokeDasharray="4 4" className="stroke-slate-300" />
      <motion.text x="42" y="171" fontSize="18" initial={{ opacity: 0 }} animate={{ opacity: phase >= done[1] ? 1 : 0 }} transition={SOFT} className="fill-emerald-700 font-bold">
        {done[0]}
      </motion.text>
      <Tick x={25} y={165} r={11} on={phase >= done[1]} />
    </motion.g>
  );
}

/* ---------- Things that travel ---------- */

function Flyer({ from, to, on, delay = 0, children }) {
  const middle = [(from[0] + to[0]) / 2, Math.min(from[1], to[1]) - 34];
  return (
    <motion.g
      initial={{ x: from[0], y: from[1], opacity: 0 }}
      animate={on ? { x: [from[0], middle[0], to[0]], y: [from[1], middle[1], to[1]], opacity: [0, 1, 0] } : { x: from[0], y: from[1], opacity: 0 }}
      transition={{ duration: 0.8, delay: on ? delay : 0, ease: 'easeInOut' }}
    >
      {children}
    </motion.g>
  );
}

const Sheet = () => (
  <>
    <rect width="32" height="40" rx="5" strokeWidth="2.5" className="fill-white stroke-billsoft" />
    <path d="M8 12 H24 M8 20 H24 M8 28 H17" strokeWidth="3" strokeLinecap="round" className="stroke-blue-300" />
  </>
);

const Coin = () => (
  <>
    <circle r="13" strokeWidth="2" className="fill-amber-400 stroke-amber-600" />
    <text y="6" fontSize="17" textAnchor="middle" className="fill-amber-950 font-bold">₹</text>
  </>
);

const CostIcon = ({ icon: Icon, fill }) => (
  <>
    <circle r="20" className={fill} />
    <Icon x={-11} y={-11} width={22} height={22} className="text-white" />
  </>
);

function Travellers({ step, phase }) {
  const page = [PAGE_X + 80, 80];
  const stallB = [178, 160];
  if (step === 1) return STALLS.map(({ name, x }, i) => <Flyer key={name} from={page} to={[x + 26, 150]} on delay={i * 0.12}><Sheet /></Flyer>);
  if (step === 2) return STALLS.map(({ name, x }, i) => <Flyer key={name} from={[x + 26, 150]} to={page} on={phase >= i} delay={0.05}><Sheet /></Flyer>);
  if (step === 3) return <Flyer from={stallB} to={page} on><Sheet /></Flyer>;
  if (step === 4) return <Flyer from={page} to={stallB} on={phase >= 3}><Sheet /></Flyer>;
  if (step === 7) {
    return (
      <>
        <Flyer from={[680, 140]} to={[PAGE_X + 100, 80]} on><CostIcon icon={Truck} fill="fill-rose-500" /></Flyer>
        <Flyer from={[680, 140]} to={[PAGE_X + 100, 110]} on={phase >= 1}><CostIcon icon={Zap} fill="fill-amber-600" /></Flyer>
      </>
    );
  }
  if (step === 8) return [0, 1, 2, 3, 4].map((i) => <Flyer key={i} from={[PAGE_X + 20, 110]} to={[194, 190]} on={phase >= (i < 3 ? 1 : 3)} delay={(i % 3) * 0.14}><Coin /></Flyer>);
  return null;
}

export default function PurchaseScene({ step, phase, wide }) {
  const stock = step < 5 || (step === 5 && phase < 2) ? 0 : step === 6 && phase < 1 ? 6 : step > 5 ? 5 : 6;
  const pan = wide || !atShop(step, phase) ? 0 : -274;

  return (
    <svg
      viewBox={wide ? '40 0 804 298' : '50 0 516 298'}
      className="h-auto w-full overflow-visible"
      aria-hidden="true"
    >
      <motion.g initial={false} animate={{ x: pan }} transition={{ duration: 1.2, ease: 'easeInOut' }}>
        <Street />
        {STALLS.map((stall, i) => <Stall key={stall.name} stall={stall} index={i} step={step} phase={phase} />)}
        <Shop stock={stock} />
        <Page step={step} phase={phase} />
        <DeliveryTruck step={step} phase={phase} />
        <g key={step}>
          <Travellers step={step} phase={phase} />
        </g>
      </motion.g>
    </svg>
  );
}
