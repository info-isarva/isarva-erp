'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BellRing, Check } from 'lucide-react';

// One shelf of twelve items that acts out every inventory point: 480 x 440 units.
// The board on top shows the numbers; `phase` counts the beats inside the open step.
const SPRING = { type: 'spring', stiffness: 100, damping: 17 };
const SOFT = { duration: 0.45, ease: [0.22, 1, 0.36, 1] };

const ADD = 0;
const TAX = 1;
const BARCODE = 2;
const REORDER = 3;
const COMBO = 4;
const WAREHOUSES = 5;
const TRANSFER = 6;
const ADJUST = 7;
const CATEGORIES = 8;

export const STOCK_BEATS = [
  [600, 1300, 2000],
  [1500, 3000],
  [500, 1100, 1700],
  [500, 1100, 1700, 3400],
  [500, 1100, 1700, 2500],
  [900],
  [900, 1800],
  [900, 2100],
  [1000],
];

// Left and right of the board: [caption, text]. A list holds one text per beat, the last one stays.
const BOARDS = [
  [['New product', 'Rice 5 kg'], ['Price', ['…', '₹400', '₹400 + 5%']]],
  [['Tax', ['Exclusive', 'Inclusive']], ['Rice 5 kg', ['₹400 + ₹20', '₹420']]],
  [['Barcodes made', ['0', '4', '8', '12']], ['Products', '3']],
  [['Oil in stock', ['4', '3', '2', '1', '4']], ['Reorder at', '2']],
  [['Combo pack', ['…', 'Rice', 'Rice + Oil', '3 in 1']], ['One price', ['…', '…', '…', '…', '₹760']]],
  [['Warehouses', ['1', '2']], ['Total stock', '12']],
  [['Main', ['6', '5', '4']], ['Godown', ['6', '7', '8']]],
  [['In system', ['12', '12', '11']], ['Counted', ['…', '11']]],
  [['Categories', ['…', '3']], ['Browse by', 'Type']],
];

const ROWS = [
  { kind: 'rice', price: '₹400', taxed: '₹420', category: 'Grains' },
  { kind: 'oil', price: '₹200', taxed: '₹210', category: 'Oils' },
  { kind: 'tea', price: '₹160', taxed: '₹168', category: 'Tea' },
];
const SHELF_Y = [180, 290, 400];
const ITEMS = ROWS.flatMap(({ kind }, row) => [0, 1, 2, 3].map((col) => ({ kind, row, col, id: row * 4 + col })));

const text = (value, phase) => (Array.isArray(value) ? value[Math.min(phase, value.length - 1)] : value);
const isSplit = (step, phase) => step === TRANSFER || (step === WAREHOUSES && phase >= 1);

// Where an item stands: on the long shelf, or on one of the two warehouse racks.
function itemPose({ row, col, id }, step, phase) {
  const y = SHELF_Y[row] - 60;
  const home = { x: 82 + col * 88, y, scale: 1, opacity: 1 };

  if (isSplit(step, phase)) {
    const moved = step === TRANSFER && ((id === 1 && phase >= 1) || (id === 5 && phase >= 2));
    if (moved) return { x: 398, y, scale: 0.9, opacity: 1 };
    return { x: (col < 2 ? 34 : 268) + (col % 2) * 65, y, scale: 0.9, opacity: 1 };
  }
  if (step === ADD && id === 0) return phase >= 3 ? home : { ...home, y: y - 60, opacity: 0 };
  if (step === REORDER && row === 1 && phase < 4 && col > 3 - phase) return { ...home, x: home.x + 60, opacity: 0 };
  if (step === COMBO && col === 1 && phase > row) return { x: 157 + row * 58, y: 300, scale: 1, opacity: 1 };
  if (step === ADJUST && id === 11) return { ...home, opacity: phase >= 2 ? 0 : phase >= 1 ? 0.35 : 1 };
  if (step === CATEGORIES && phase < 1) {
    const spot = (id * 5 + 3) % 12;
    return { ...home, x: 82 + (spot % 4) * 88, y: SHELF_Y[Math.floor(spot / 4)] - 60 };
  }
  return home;
}

/* ---------- Products ---------- */

const SHAPES = {
  rice: (
    <>
      <path d="M3 6 q22 -8 44 0 l3 9 v37 q0 8 -8 8 H8 q-8 0 -8 -8 V15 Z" className="fill-amber-400" />
      <path d="M3 6 q22 -8 44 0 l3 9 H0 Z" className="fill-amber-600" />
    </>
  ),
  oil: (
    <>
      <rect x="17" y="0" width="16" height="9" rx="2" className="fill-emerald-700" />
      <path d="M18 9 h14 v4 q13 5 13 17 v22 q0 8 -8 8 H13 q-8 0 -8 -8 V30 q0 -12 13 -17 Z" className="fill-emerald-400" />
    </>
  ),
  tea: (
    <>
      <rect x="3" y="10" width="44" height="50" rx="6" className="fill-rose-400" />
      <rect x="0" y="3" width="50" height="12" rx="5" className="fill-rose-600" />
    </>
  ),
};

function Item({ item, step, phase }) {
  const coded = step > BARCODE || (step === BARCODE && phase > item.row);
  return (
    <motion.g initial={false} animate={itemPose(item, step, phase)} transition={{ ...SPRING, delay: item.col * 0.04 }}>
      {SHAPES[item.kind]}
      <motion.g initial={false} animate={{ opacity: coded ? 1 : 0, scale: coded ? 1 : 1.6 }} transition={{ ...SOFT, delay: step === BARCODE ? item.col * 0.09 : 0 }}>
        <rect x="11" y="28" width="28" height="22" rx="3" className="fill-white" />
        <path d="M15 32 v14 M19 32 v14 M24 32 v14 M27 32 v14 M31 32 v14 M35 32 v14" strokeWidth="2" className="stroke-slate-900" />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Shelves ---------- */

function Rack({ x, width, label, visible, step, phase }) {
  const sorted = step === CATEGORIES && phase >= 1;
  const taxed = step === TAX && phase >= 1;

  return (
    <motion.g initial={false} animate={{ x, opacity: visible ? 1 : 0 }} transition={SPRING}>
      <rect x="0" y="104" width="10" height="320" rx="4" className="fill-slate-400" />
      <motion.rect y="104" width="10" height="320" rx="4" initial={false} animate={{ x: width - 10 }} transition={SPRING} className="fill-slate-400" />
      {ROWS.map((row, i) => (
        <g key={row.kind}>
          <motion.rect x="-4" y={SHELF_Y[i]} height="26" rx="5" initial={false} animate={{ width: width + 8 }} transition={SPRING} className="fill-slate-700" />
          {!label && (
            <motion.text
              key={sorted ? 'name' : taxed ? 'taxed' : 'price'}
              x="14"
              y={SHELF_Y[i] + 19}
              fontSize="18"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ ...SOFT, delay: i * 0.12 }}
              className={`font-bold ${sorted || taxed ? 'fill-amber-300' : 'fill-white'}`}
            >
              {sorted ? row.category : taxed ? row.taxed : row.price}
            </motion.text>
          )}
        </g>
      ))}
      {label && <text x={width / 2} y="419" fontSize="18" textAnchor="middle" className="fill-white font-bold">{label}</text>}
    </motion.g>
  );
}

function Board({ step, phase }) {
  const low = step === REORDER && (phase === 2 || phase === 3);
  return (
    <g>
      <path d="M130 74 V108 M350 74 V108" strokeWidth="5" className="stroke-slate-400" />
      <rect x="40" y="6" width="400" height="76" rx="16" className={`transition-colors duration-500 ${low ? 'fill-rose-600' : 'fill-billsoft'}`} />
      <path d="M240 20 V68" strokeWidth="2" className="stroke-white/40" />
      {BOARDS[step].map(([caption, value], i) => {
        const shown = text(value, phase);
        return (
          <g key={`${step}-${caption}`}>
            <text x={62 + i * 200} y="34" fontSize="18" className="fill-white font-medium">{caption}</text>
            <motion.text key={shown} x={62 + i * 200} y="65" fontSize="25" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={SOFT} className="fill-white font-bold">
              {shown}
            </motion.text>
          </g>
        );
      })}
    </g>
  );
}

/* ---------- Extras for single steps ---------- */

// Rings when oil reaches the reorder level, then turns into a tick once the shelf is filled again.
function ReorderBell({ phase }) {
  const filled = phase >= 4;
  return (
    <motion.g initial={{ scale: 0 }} animate={{ scale: phase >= 2 ? 1 : 0 }} transition={SPRING}>
      <circle cx="436" cy="262" r="28" strokeWidth="5" className={`stroke-white transition-colors duration-300 ${filled ? 'fill-emerald-600' : 'fill-rose-600'}`} />
      {filled ? (
        <Check x={421} y={247} width={30} height={30} strokeWidth={3.5} className="text-white" />
      ) : (
        <motion.g animate={{ rotate: phase >= 2 ? [0, -16, 14, -12, 10, 0] : 0 }} transition={{ duration: 0.8, repeat: 1, repeatDelay: 0.2 }}>
          <BellRing x={421} y={247} width={30} height={30} className="text-white" />
        </motion.g>
      )}
    </motion.g>
  );
}

function ComboBox({ phase }) {
  const packed = phase >= 4;
  return (
    <motion.g initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={SPRING}>
      <rect x="140" y="336" width="200" height="98" rx="10" className="fill-billsoft" />
      <rect x="132" y="330" width="216" height="22" rx="7" className="fill-billsoft-dark" />
      <motion.g initial={{ scale: 0 }} animate={{ scale: packed ? 1 : 0 }} transition={SPRING}>
        <rect x="186" y="366" width="108" height="50" rx="25" className="fill-amber-300" />
        <text x="240" y="400" fontSize="26" textAnchor="middle" className="fill-amber-950 font-bold">₹760</text>
      </motion.g>
    </motion.g>
  );
}

function MissingSpot({ phase }) {
  return (
    <motion.rect
      x="340"
      y="334"
      width="62"
      height="68"
      rx="10"
      fill="none"
      strokeWidth="4"
      strokeDasharray="9 7"
      initial={{ opacity: 0 }}
      animate={{ opacity: phase >= 1 ? 1 : 0 }}
      transition={SOFT}
      className={`transition-colors duration-500 ${phase >= 2 ? 'stroke-emerald-600' : 'stroke-rose-600'}`}
    />
  );
}

export default function StockScene({ step, phase }) {
  const split = isSplit(step, phase);

  return (
    <svg viewBox="0 0 480 440" className="h-auto w-full overflow-visible" aria-hidden="true">
      <path
        d="M40 120 C 80 40, 210 60, 290 44 C 400 24, 484 90, 476 210 C 472 300, 486 380, 430 424 H50 C -8 372, 0 210, 40 120 Z"
        className="fill-blue-50"
      />
      <Rack x={split ? 18 : 60} width={split ? 206 : 360} label={split ? 'Main' : ''} visible step={step} phase={phase} />
      <Rack x={split ? 256 : 330} width={206} label="Godown" visible={split} step={step} phase={phase} />
      <Board step={step} phase={phase} />
      {step === ADJUST && <MissingSpot phase={phase} />}
      {ITEMS.map((item) => <Item key={item.id} item={item} step={step} phase={phase} />)}
      {step === COMBO && <ComboBox phase={phase} />}
      {step === REORDER && <ReorderBell phase={phase} />}
    </svg>
  );
}
