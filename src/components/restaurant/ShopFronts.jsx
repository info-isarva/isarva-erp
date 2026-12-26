import React from 'react';

const WALL = '#ffffff';
const LINE = '#334155';

// One small shop drawing. `lit` turns the windows and the awning colour on.
function Shop({ awning, lit, children }) {
  const colour = lit ? awning : '#94a3b8';
  return (
    <svg viewBox="0 0 160 116" className="block h-auto w-full" aria-hidden="true">
      <rect x="22" y="16" width="116" height="98" rx="3" fill={WALL} stroke={LINE} strokeWidth="2" />
      {children(lit ? '#fde68a' : '#e2e8f0', colour)}
    </svg>
  );
}

function Awning({ colour }) {
  return (
    <g>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <path key={i} d={`M${18 + i * 15.5} 34 h15.5 v14 a7.75 7.75 0 0 1 -15.5 0 z`} fill={i % 2 ? '#ffffff' : colour} stroke={LINE} strokeWidth="1.5" className="transition-colors duration-500" />
      ))}
    </g>
  );
}

const glass = 'transition-colors duration-500';

export function FineDiningShop({ lit }) {
  return (
    <Shop awning="#9f1239" lit={lit}>
      {(glow, colour) => (
        <>
          <path d="M22 16 L80 2 L138 16 Z" fill={colour} stroke={LINE} strokeWidth="2" className={glass} />
          {[34, 104].map((x) => (
            <path key={x} d={`M${x} 92 v-36 a11 11 0 0 1 22 0 v36 z`} fill={glow} stroke={LINE} strokeWidth="2" className={glass} />
          ))}
          <path d="M66 114 v-50 a14 14 0 0 1 28 0 v50 z" fill={colour} stroke={LINE} strokeWidth="2" className={glass} />
          <circle cx="89" cy="90" r="2" fill="#ffffff" />
          {[61, 99].map((x) => <circle key={x} cx={x} cy="46" r="3.5" fill={glow} stroke={LINE} strokeWidth="1.5" className={glass} />)}
        </>
      )}
    </Shop>
  );
}

export function QuickServeShop({ lit }) {
  return (
    <Shop awning="#ea580c" lit={lit}>
      {(glow, colour) => (
        <>
          <Awning colour={colour} />
          <rect x="34" y="62" width="58" height="26" fill={glow} stroke={LINE} strokeWidth="2" className={glass} />
          <rect x="30" y="88" width="66" height="5" fill={LINE} />
          <path d="M84 110 v-9 q0-4 5-5 l8-2 l8-9 h22 l9 9 q7 1 7 7 v9 z" fill={colour} stroke={LINE} strokeWidth="2" className={glass} />
          <path d="M103 94 l5-6 h7 v6 z M119 88 h7 l5 6 h-12 z" fill="#ffffff" />
          {[98, 130].map((x) => <circle key={x} cx={x} cy="110" r="5.5" fill={LINE} stroke="#ffffff" strokeWidth="2" />)}
        </>
      )}
    </Shop>
  );
}

export function CafeShop({ lit }) {
  return (
    <Shop awning="#0d9488" lit={lit}>
      {(glow, colour) => (
        <>
          <Awning colour={colour} />
          <rect x="34" y="62" width="46" height="36" fill={glow} stroke={LINE} strokeWidth="2" className={glass} />
          <path d="M47 76 h16 v7 a7 7 0 0 1 -7 7 h-2 a7 7 0 0 1 -7 -7 z M63 78 h3 a3 3 0 0 1 0 7 h-3" fill="#ffffff" stroke={LINE} strokeWidth="1.8" />
          <rect x="90" y="62" width="24" height="52" fill={colour} stroke={LINE} strokeWidth="2" className={glass} />
          <rect x="95" y="68" width="14" height="22" fill={glow} className={glass} />
          <path d="M122 92 h28 M136 92 v20 M129 113 h14" stroke={LINE} strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
    </Shop>
  );
}

export function CloudKitchenShop({ lit }) {
  return (
    <Shop awning="#2563eb" lit={lit}>
      {(glow, colour) => (
        <>
          <path d="M112 16 v-10 h12 v10" fill={WALL} stroke={LINE} strokeWidth="2" />
          <rect x="34" y="42" width="60" height="72" fill={glow} stroke={LINE} strokeWidth="2" className={glass} />
          {[0, 1, 2].map((i) => <rect key={i} x="34" y={42 + i * 9} width="60" height="9" fill={colour} stroke={LINE} strokeWidth="1.5" className={glass} />)}
          <rect x="102" y="40" width="26" height="18" fill={glow} stroke={LINE} strokeWidth="2" className={glass} />
          <rect x="92" y="78" width="19" height="17" rx="2" fill={colour} stroke={LINE} strokeWidth="2" className={glass} />
          <path d="M96 108 h20 q4-10 14-12 l-5-16 h-7" fill="none" stroke={LINE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {[98, 134].map((x) => <circle key={x} cx={x} cy="108" r="6" fill="#ffffff" stroke={LINE} strokeWidth="3" />)}
        </>
      )}
    </Shop>
  );
}
