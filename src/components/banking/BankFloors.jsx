import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Landmark } from 'lucide-react';

// The rooms of the bank, one per service. `lit` is true while the lift stands on that floor.

const SKINS = ['#e8b48a', '#c98d5f', '#f0c6a0'];

export function Person({ x, y, shirt, skin = 0, hair = '#5b3a24', flip = false, legs = true }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      {legs && <path d="M-7 48 V72 M7 48 V72" stroke="#475569" strokeWidth="9" strokeLinecap="round" />}
      <rect x="-16" y="12" width="32" height="42" rx="13" fill={shirt} />
      <path d="M10 24 L24 36" stroke={shirt} strokeWidth="9" strokeLinecap="round" />
      <circle cx="25" cy="37" r="5" fill={SKINS[skin]} />
      <circle cx="0" cy="-2" r="13" fill={SKINS[skin]} />
      <path d="M-13 -1 A13 13 0 0 1 13 -3 C6 -4 2 -8 -2 -9 C-6 -6 -10 -5 -13 -1 Z" fill={hair} />
    </g>
  );
}

function Plant({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0 C-4 -18 -18 -22 -20 -34 C-6 -32 0 -22 0 -8 C0 -26 8 -38 20 -40 C20 -24 10 -14 0 0 Z" fill="#34d399" />
      <path d="M-12 0 H12 L9 22 H-9 Z" fill="#ea580c" />
    </g>
  );
}

const Room = ({ children }) => (
  <svg viewBox="0 0 400 200" className="block h-auto w-full" aria-hidden="true">
    {children}
  </svg>
);

const spring = { duration: 0.8, ease: [0.22, 1, 0.36, 1] };

function InvestmentRoom({ lit }) {
  return (
    <Room>
      {/* Wall board: the line is drawn again when the lift arrives */}
      <rect x="36" y="22" width="178" height="96" rx="10" fill="#ffffff" stroke="#c4b5fd" strokeWidth="3" />
      {[46, 70, 94].map((y) => <path key={y} d={`M50 ${y} H200`} stroke="#ede9fe" strokeWidth="3" />)}
      <motion.path
        key={String(lit)}
        d="M52 98 L82 82 L108 88 L138 60 L164 66 L198 36"
        fill="none"
        stroke="#7c3aed"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={lit ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4 }}
      />
      <Person x={246} y={106} shirt="#7c3aed" skin={1} flip />
      <Person x={352} y={98} shirt="#f59e0b" skin={2} hair="#8a4b1f" flip legs={false} />
      {/* Desk with two screens */}
      <rect x="284" y="142" width="104" height="10" rx="5" fill="#a16207" />
      <path d="M294 152 V186 M378 152 V186" stroke="#a16207" strokeWidth="7" strokeLinecap="round" />
      <rect x="282" y="96" width="42" height="32" rx="5" fill="#6d28d9" />
      <rect x="287" y="101" width="32" height="22" rx="3" fill="#ddd6fe" />
      <path d="M303 128 V142 M292 141 H314" stroke="#6d28d9" strokeWidth="5" strokeLinecap="round" />
    </Room>
  );
}

function CorporateRoom({ lit }) {
  return (
    <Room>
      <rect x="140" y="18" width="120" height="66" rx="9" fill="#1d4ed8" />
      <rect x="147" y="25" width="106" height="52" rx="5" fill="#dbeafe" />
      <Building2 x="184" y="34" width="34" height="34" color="#1d4ed8" />
      <Person x={104} y={92} shirt="#2563eb" legs={false} />
      <Person x={164} y={88} shirt="#059669" skin={1} hair="#3f2a1c" legs={false} />
      <Person x={236} y={88} shirt="#ea580c" skin={2} hair="#8a4b1f" flip legs={false} />
      <Person x={296} y={92} shirt="#0284c7" skin={0} flip legs={false} />
      {/* The agreement slides across the table */}
      <rect x="66" y="132" width="268" height="18" rx="9" fill="#a16207" />
      <path d="M112 150 L104 186 M288 150 L296 186" stroke="#a16207" strokeWidth="8" strokeLinecap="round" />
      <motion.g initial={false} animate={{ x: lit ? 74 : 0 }} transition={spring}>
        <path d="M140 122 H176 L184 133 H132 Z" fill="#ffffff" stroke="#93c5fd" strokeWidth="2" />
      </motion.g>
      <Plant x={360} y={164} />
      <Plant x={34} y={164} />
    </Room>
  );
}

function RetailRoom({ lit }) {
  return (
    <Room>
      <rect x="40" y="20" width="118" height="30" rx="8" fill="#059669" />
      <Landmark x="50" y="25" width="20" height="20" color="#ffffff" />
      <rect x="80" y="31" width="64" height="8" rx="4" fill="#a7f3d0" />
      <Person x={84} y={92} shirt="#059669" skin={2} hair="#8a4b1f" legs={false} />
      {/* Counter with a glass pane */}
      <rect x="116" y="68" width="8" height="64" rx="4" fill="#bae6fd" />
      <rect x="34" y="130" width="122" height="12" rx="6" fill="#a16207" />
      <rect x="42" y="142" width="106" height="44" rx="4" fill="#fde68a" />
      {/* The queue moves up when the lift arrives */}
      <motion.g initial={false} animate={{ x: lit ? -26 : 0 }} transition={spring}>
        <Person x={208} y={112} shirt="#e11d48" skin={1} flip />
        <Person x={264} y={112} shirt="#2563eb" flip />
        <Person x={320} y={112} shirt="#f59e0b" skin={2} hair="#8a4b1f" flip />
      </motion.g>
      <Plant x={370} y={164} />
    </Room>
  );
}

export { InvestmentRoom, CorporateRoom, RetailRoom };
