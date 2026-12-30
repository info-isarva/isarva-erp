'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, ClipboardList, Code2, House, Landmark, ShieldCheck, Store, TrainFront, Wrench } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1];
const LINE = '#cbd5e1';

// Moves or fades a part of the picture into its place
function In({ from, wait = 0, time = 0.6, children }) {
  return (
    <motion.g initial={{ opacity: 0, ...from }} animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }} transition={{ duration: time, delay: wait, ease: EASE }}>
      {children}
    </motion.g>
  );
}

const Tick = ({ x, y, r = 11 }) => (
  <>
    <circle cx={x} cy={y} r={r} fill="#059669" />
    <Check x={x - r * 0.65} y={y - r * 0.65} width={r * 1.3} height={r * 1.3} color="#ffffff" strokeWidth={3.5} />
  </>
);

const Label = ({ x, y, children, fill = '#1e3a8a' }) => (
  <text x={x} y={y} textAnchor="middle" fontSize="16" fontWeight="700" fill={fill}>{children}</text>
);

// Paper forms turn into a form on a tablet
function PaperToTablet() {
  return (
    <>
      {[[-9, 0], [6, 0.12], [-2, 0.24]].map(([turn, wait], i) => (
        <In key={turn} from={{ y: -40 }} wait={wait}>
          <g transform={`rotate(${turn} 92 185)`}>
            <rect x="38" y="112" width="108" height="142" rx="8" fill={i === 2 ? '#ffffff' : '#fef3c7'} stroke="#fcd34d" strokeWidth="2" />
            {i === 2 && [140, 162, 184, 206].map((y, row) => <rect key={y} x="54" y={y} width={row % 2 ? 54 : 74} height="8" rx="4" fill="#fde68a" />)}
          </g>
        </In>
      ))}
      <In from={{ x: -30 }} wait={0.7}>
        <path d="M156 100 C176 66 206 62 226 78" fill="none" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" />
        <path d="M212 82 L229 80 L225 63" fill="none" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </In>
      <In from={{ x: 50 }} wait={0.5}>
        <rect x="204" y="92" width="160" height="204" rx="18" fill="#1d4ed8" />
        <rect x="215" y="104" width="138" height="180" rx="9" fill="#ffffff" />
        <rect x="215" y="104" width="138" height="34" rx="9" fill="#dbeafe" />
        <Landmark x="274" y="111" width="20" height="20" color="#1d4ed8" />
      </In>
      {[166, 202, 238].map((y, i) => (
        <In key={y} from={{ scale: 0.4 }} wait={1.1 + i * 0.3}>
          <rect x="228" y={y - 7} width={i === 1 ? 62 : 80} height="14" rx="7" fill="#bfdbfe" />
          <Tick x={332} y={y} />
        </In>
      ))}
    </>
  );
}

// An old, heavy computer makes room for a new, slim one
function OldToNew() {
  return (
    <>
      <In from={{ x: 40 }}>
        <rect x="26" y="126" width="126" height="106" rx="12" fill="#d6cdb8" />
        <rect x="40" y="140" width="98" height="72" rx="8" fill="#5f7a6b" />
        {[156, 172, 188].map((y, i) => <rect key={y} x="50" y={y} width={[60, 42, 52][i]} height="6" rx="3" fill="#a7d7b8" />)}
        <rect x="66" y="232" width="46" height="12" fill="#bdb39b" />
        <rect x="18" y="244" width="142" height="34" rx="8" fill="#d6cdb8" />
        <rect x="32" y="256" width="58" height="8" rx="4" fill="#a59b83" />
      </In>
      <Label x={89} y={306} fill="#6b6250">Old system</Label>
      {[0, 1, 2].map((i) => (
        <In key={i} from={{ x: -14 }} wait={0.5 + i * 0.15}>
          <path d={`M${168 + i * 13} 178 l10 10 l-10 10`} fill="none" stroke="#059669" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </In>
      ))}
      <In from={{ y: -60 }} wait={0.9} time={0.8}>
        <rect x="216" y="112" width="164" height="116" rx="12" fill="#059669" />
        <rect x="224" y="120" width="148" height="100" rx="7" fill="#ffffff" />
        <rect x="290" y="228" width="16" height="36" fill="#6ee7b7" />
        <rect x="256" y="262" width="84" height="12" rx="6" fill="#059669" />
      </In>
      <In from={{ scale: 0.3 }} wait={1.5}>
        <rect x="236" y="132" width="124" height="20" rx="6" fill="#a7f3d0" />
        <rect x="236" y="160" width="56" height="48" rx="6" fill="#d1fae5" />
        <rect x="300" y="160" width="60" height="48" rx="6" fill="#d1fae5" />
        <Tick x={330} y={184} r={13} />
      </In>
      <In from={{ y: 10 }} wait={1.2}><Label x={298} y={306} fill="#047857">New system</Label></In>
    </>
  );
}

// One phone reaches the bank's customers at home, in a shop and on the way
function PhoneReach() {
  const places = [
    { Icon: House, x: 72, y: 104, path: 'M152 150 C130 150 112 136 100 122', fill: '#fbbf24' },
    { Icon: Store, x: 330, y: 122, path: 'M248 160 C270 162 290 154 304 140', fill: '#34d399' },
    { Icon: TrainFront, x: 76, y: 252, path: 'M152 222 C132 226 118 232 108 238', fill: '#60a5fa' },
  ];
  return (
    <>
      {places.map(({ path }, i) => (
        <motion.path key={path} d={path} fill="none" stroke="#7c3aed" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 0.5, delay: 0.6 + i * 0.4 }} />
      ))}
      <In from={{ y: 50 }}>
        <rect x="150" y="68" width="100" height="196" rx="20" fill="#6d28d9" />
        <rect x="158" y="78" width="84" height="176" rx="12" fill="#ffffff" />
        <circle cx="200" cy="120" r="24" fill="#ede9fe" />
        <Landmark x="187" y="107" width="26" height="26" color="#6d28d9" />
        {[160, 186, 212].map((y, i) => <rect key={y} x="168" y={y} width="64" height="18" rx="7" fill={['#fde68a', '#a7f3d0', '#bfdbfe'][i]} />)}
      </In>
      {places.map(({ Icon, x, y, fill }, i) => (
        <In key={x + y} from={{ scale: 0.2 }} wait={0.9 + i * 0.4}>
          <circle cx={x} cy={y} r="33" fill={fill} />
          <Icon x={x - 16} y={y - 16} width="32" height="32" color="#ffffff" strokeWidth={2.4} />
        </In>
      ))}
    </>
  );
}

// Loose dots fall into order and become a chart
const DOTS = [2, 3, 3, 5, 6].flatMap((count, column) =>
  Array.from({ length: count }, (_, row) => ({
    id: `${column}-${row}`,
    column,
    x: 84 + column * 58,
    y: 262 - row * 32,
    // Always the same scatter, so the server and the browser draw the same picture
    fromX: ((column * 97 + row * 61) % 180) - 90,
    fromY: -((column * 53 + row * 89) % 90) - row * 10,
  }))
);
const DOT_COLORS = ['#fcd34d', '#fbbf24', '#fbbf24', '#f59e0b', '#ea580c'];

function DotsToChart() {
  return (
    <>
      <path d="M50 74 V284 H356" fill="none" stroke={LINE} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {DOTS.map(({ id, column, x, y, fromX, fromY }, i) => (
        <motion.circle key={id} cx={x} cy={y} r="13" fill={DOT_COLORS[column]} initial={{ x: fromX, y: fromY, opacity: 0.5 }} animate={{ x: 0, y: 0, opacity: 1 }} transition={{ duration: 0.9, delay: 0.4 + i * 0.04, ease: EASE }} />
      ))}
      <motion.path d="M84 196 L142 164 L200 162 L258 100 L312 68" fill="none" stroke="#2563eb" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 0.9, delay: 1.7 }} />
    </>
  );
}

// The blocks of a bank's website click into place, for computer and phone
function WebsiteBlocks() {
  return (
    <>
      <In from={{ scale: 0.9 }}>
        <rect x="30" y="70" width="306" height="214" rx="14" fill="#ffffff" stroke="#7dd3fc" strokeWidth="3" />
        <path d="M30 98 V84 a14 14 0 0 1 14 -14 H322 a14 14 0 0 1 14 14 V98 Z" fill="#0284c7" />
        {[48, 64, 80].map((x) => <circle key={x} cx={x} cy="84" r="5" fill="#e0f2fe" />)}
        <rect x="100" y="77" width="150" height="14" rx="7" fill="#e0f2fe" />
      </In>
      <In from={{ x: -60 }} wait={0.4}>
        <rect x="46" y="112" width="148" height="14" rx="6" fill="#0369a1" />
        <rect x="46" y="134" width="112" height="10" rx="5" fill="#bae6fd" />
        <rect x="46" y="154" width="72" height="24" rx="12" fill="#ea580c" />
      </In>
      <In from={{ x: 60 }} wait={0.6}>
        <rect x="214" y="112" width="106" height="68" rx="10" fill="#fde68a" />
        <Landmark x="247" y="126" width="40" height="40" color="#b45309" />
      </In>
      {['#bbf7d0', '#bae6fd', '#ddd6fe'].map((fill, i) => (
        <In key={fill} from={{ y: 50 }} wait={0.9 + i * 0.2}>
          <rect x={46 + i * 94} y="198" width="86" height="66" rx="10" fill={fill} />
        </In>
      ))}
      <In from={{ y: 60 }} wait={1.6}>
        <rect x="298" y="168" width="78" height="136" rx="14" fill="#0369a1" />
        <rect x="305" y="177" width="64" height="118" rx="8" fill="#ffffff" />
        <rect x="311" y="183" width="52" height="34" rx="6" fill="#fde68a" />
        <Landmark x="327" y="190" width="20" height="20" color="#b45309" />
        <rect x="311" y="224" width="52" height="12" rx="5" fill="#bbf7d0" />
        <rect x="311" y="242" width="52" height="12" rx="5" fill="#bae6fd" />
        <rect x="311" y="264" width="52" height="20" rx="10" fill="#ea580c" />
      </In>
    </>
  );
}

// Software goes round: plan, build, test, maintain
const ROUND = [
  { name: 'Plan', Icon: ClipboardList, x: 200, y: 70, fill: '#2563eb', label: [200, 126] },
  { name: 'Build', Icon: Code2, x: 310, y: 180, fill: '#7c3aed', label: [310, 236] },
  { name: 'Test', Icon: ShieldCheck, x: 200, y: 290, fill: '#059669', label: [200, 246] },
  { name: 'Maintain', Icon: Wrench, x: 90, y: 180, fill: '#ea580c', label: [90, 236] },
];

function BuildRound({ running }) {
  return (
    <>
      <motion.circle cx="200" cy="180" r="110" fill="none" stroke="#fda4af" strokeWidth="8" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4 }} />
      {running && (
        <motion.g initial={{ rotate: 0 }} animate={{ rotate: 360 }} transition={{ duration: 6, ease: 'linear', repeat: Infinity }}>
          {/* The empty circle keeps the turning point in the middle of the ring */}
          <circle cx="200" cy="180" r="124" fill="none" />
          <circle cx="278" cy="102" r="10" fill="#e11d48" />
        </motion.g>
      )}
      <Landmark x="176" y="156" width="48" height="48" color="#e11d48" strokeWidth={1.8} />
      {ROUND.map(({ name, Icon, x, y, fill, label }, i) => (
        <In key={name} from={{ scale: 0.2 }} wait={0.2 + i * 0.3}>
          <circle cx={x} cy={y} r="34" fill={fill} stroke="#ffffff" strokeWidth="5" />
          <Icon x={x - 15} y={y - 15} width="30" height="30" color="#ffffff" strokeWidth={2.4} />
          <rect x={label[0] - 40} y={label[1] - 17} width="80" height="24" rx="12" fill="#ffffff" />
          <Label x={label[0]} y={label[1]} fill="#334155">{name}</Label>
        </In>
      ))}
    </>
  );
}

const PICTURES = [PaperToTablet, OldToNew, PhoneReach, DotsToChart, WebsiteBlocks, BuildRound];

/** The picture of one solution. It plays once each time `step` changes. */
export default function SolutionPicture({ step, running }) {
  const calm = useReducedMotion();
  const Picture = PICTURES[step];
  return (
    <svg viewBox="0 0 400 350" className="relative h-auto w-full overflow-visible" aria-hidden="true">
      <g key={`${step}-${running}`}>
        <Picture running={running && !calm} />
      </g>
    </svg>
  );
}
