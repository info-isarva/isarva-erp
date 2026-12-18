'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Package, FileCheck2, BookOpen, Smartphone, Check } from 'lucide-react';

// Hero slide 1: "one sale moves your whole business".
// A bill prints, then one green thread updates stock, the tax invoice, the ledger and the owner's phone.
// Drawn in code, no frame: it sits straight on the page background.

const TICK_MS = 300;
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

const BILLS = {
  IN: [
    {
      shop: 'Annapoorna Café',
      sub: 'MG Road · Table 4 · Bill #2418',
      items: [['2 × Masala Dosa', '₹240'], ['1 × Medu Vada', '₹92'], ['1 × Filter Coffee', '₹60']],
      tax: ['GST 5%', '₹20'],
      total: '₹412',
      paid: 'PAID · UPI',
      stock: ['Dosa batter', '40', '38'],
      tax2: ['e-Invoice', 'IRN generated'],
      ledger: 'Sales A/c Cr ₹412',
      today: ['₹48,100', '₹48,512'],
    },
    {
      shop: 'Annapoorna Café',
      sub: 'MG Road · Table 9 · Bill #2419',
      items: [['1 × Paneer Thali', '₹220'], ['2 × Sweet Lassi', '₹140']],
      tax: ['GST 5%', '₹18'],
      total: '₹378',
      paid: 'PAID · CARD',
      stock: ['Paneer', '4.2 kg', '4.0 kg'],
      tax2: ['e-Invoice', 'IRN generated'],
      ledger: 'Sales A/c Cr ₹378',
      today: ['₹48,512', '₹48,890'],
    },
  ],
  SA: [
    {
      shop: 'Al Waha Café',
      sub: 'Olaya · Table 4 · Bill #2418',
      items: [['2 × Shawarma Plate', 'SAR 46'], ['1 × Kunafa', 'SAR 18'], ['1 × Arabic Coffee', 'SAR 12']],
      tax: ['VAT 15%', 'SAR 11.40'],
      total: 'SAR 87.40',
      paid: 'PAID · MADA',
      stock: ['Shawarma bread', '60', '58'],
      tax2: ['ZATCA invoice', 'Cleared'],
      ledger: 'Sales Cr SAR 87.40',
      today: ['SAR 4,810', 'SAR 4,897'],
    },
    {
      shop: 'Al Waha Café',
      sub: 'Olaya · Table 9 · Bill #2419',
      items: [['1 × Chicken Kabsa', 'SAR 38'], ['2 × Laban', 'SAR 10']],
      tax: ['VAT 15%', 'SAR 7.20'],
      total: 'SAR 55.20',
      paid: 'PAID · CARD',
      stock: ['Chicken', '9.0 kg', '8.6 kg'],
      tax2: ['ZATCA invoice', 'Cleared'],
      ledger: 'Sales Cr SAR 55.20',
      today: ['SAR 4,897', 'SAR 4,952'],
    },
  ],
};


// Two layouts: "wide" for tablets (640–1023px), "compact" (bigger text, square box)
// for phones and laptops/desktops. CSS shows one, so nothing swaps after load.
const LAYOUTS = {
  wide: {
    vb: '0 0 520 344',
    PX: 26, PW: 160, OY: 44,
    CARD_X: 250, CARD_W: 248, CARD_H: 64, CARD_TOPS: [22, 100, 178, 256],
    JX: 222, tile: 40, title: 11, value: 14.5, item: 9,
  },
  compact: {
    vb: '0 -6 360 384',
    PX: 12, PW: 152, OY: 52,
    CARD_X: 186, CARD_W: 164, CARD_H: 72, CARD_TOPS: [14, 100, 186, 272],
    JX: 176, tile: 28, title: 9.5, value: 11.5, item: 9.5,
  },
};

function receiptLines(bill) {
  return [
    { kind: 'title', h: 22, text: bill.shop },
    { kind: 'sub', h: 14, text: bill.sub },
    { kind: 'dash', h: 12 },
    ...bill.items.map(([l, r]) => ({ kind: 'item', h: 17, l, r })),
    { kind: 'dash', h: 12 },
    { kind: 'row', h: 16, l: bill.tax[0], r: bill.tax[1] },
    { kind: 'total', h: 22, l: 'Total', r: bill.total },
    { kind: 'paid', h: 24, text: bill.paid },
  ];
}

function ResultCard({ L, id, y, icon: Icon, color, bg, title, before, after, done }) {
  const t = L.tile;
  const tx = L.CARD_X + 10 + t + 10;
  return (
    <g>
      <rect
        x={L.CARD_X}
        y={y}
        width={L.CARD_W}
        height={L.CARD_H}
        rx={14}
        fill="#ffffff"
        stroke={done ? color : '#dfe7ec'}
        strokeWidth={done ? 1.6 : 1}
        filter={`url(#osv-card-${id})`}
        style={{ transition: done ? 'stroke 0.4s ease' : 'none' }}
      />
      <rect x={L.CARD_X + 10} y={y + (L.CARD_H - t) / 2} width={t} height={t} rx={t * 0.28} fill={bg} />
      <Icon x={L.CARD_X + 10 + t * 0.25} y={y + (L.CARD_H - t) / 2 + t * 0.25} width={t * 0.5} height={t * 0.5} color={color} strokeWidth={2.1} />
      <text x={tx - 2} y={y + L.CARD_H / 2 - 4} fontSize={L.title} fontWeight={600} fill="#64748b">
        {title}
      </text>
      <text
        x={tx - 2}
        y={y + L.CARD_H / 2 + L.value}
        fontSize={L.value}
        fontWeight={800}
        fill={done ? '#0f172a' : '#94a3b8'}
        style={{ transition: 'fill 0.4s ease' }}
      >
        {done ? after : before}
      </text>
      <g style={{ opacity: done ? 1 : 0, transition: done ? 'opacity 0.35s ease' : 'none' }}>
        <circle cx={L.CARD_X + L.CARD_W - 14} cy={y + 14} r={7.5} fill="#007a55" />
        <Check x={L.CARD_X + L.CARD_W - 18.5} y={y + 9.5} width={9} height={9} color="#ffffff" strokeWidth={3.4} />
      </g>
    </g>
  );
}

function Scene({ id, L, bill, step, motionLabel, className }) {
  const lines = receiptLines(bill);
  const L_ = lines.length;
  const printed = Math.min(L_, step + 1);
  const lit = (i) => step >= L_ + 1 + i;
  const leaving = step >= L_ + 11 && step < 99;
  const PAPER_TOP = L.OY + 12;
  const { PX, PW } = L;

  // Line positions are fixed; only the paper length follows the printing.
  let acc = 10;
  let paperH = 10;
  const ys = [];
  lines.forEach((ln, i) => {
    ys.push(PAPER_TOP + acc + ln.h * 0.72);
    acc += ln.h;
    if (i < printed) paperH = acc;
  });
  paperH += 8;
  const totalIdx = lines.findIndex((l) => l.kind === 'total');
  const threadY = ys[totalIdx] - 4;

  const cards = [
    { icon: Package, color: '#d97706', bg: '#fdf3e2', title: `Stock · ${bill.stock[0]}`, before: bill.stock[1], after: `${bill.stock[1]} → ${bill.stock[2]}` },
    { icon: FileCheck2, color: '#0891b2', bg: '#e6f6f9', title: bill.tax2[0], before: 'Waiting…', after: `${bill.tax2[1]} ✓` },
    { icon: BookOpen, color: '#007a55', bg: '#e6f4ef', title: 'Ledger', before: 'Posting…', after: bill.ledger },
    { icon: Smartphone, color: '#2563eb', bg: '#eaf1fe', title: "Owner's phone · Today", before: bill.today[0], after: `${bill.today[1]} ↑` },
  ];

  const branch = (cy) => `M ${PX + PW} ${threadY} H ${L.JX - 8} C ${L.JX + 4} ${threadY}, ${L.JX + 2} ${cy}, ${L.CARD_X} ${cy}`;

  return (
    <svg viewBox={L.vb} preserveAspectRatio="xMidYMid meet" className={`absolute inset-0 w-full h-full ${className}`} role="img" aria-label={motionLabel}>
      <defs>
        <filter id={`osv-paper-${id}`} x="-20%" y="-10%" width="140%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="9" floodColor="#0f3d2e" floodOpacity="0.16" />
        </filter>
        <filter id={`osv-card-${id}`} x="-10%" y="-20%" width="120%" height="160%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#0f3d2e" floodOpacity="0.09" />
        </filter>
        <clipPath id={`osv-slot-${id}`}>
          <rect x={0} y={PAPER_TOP} width={PX + PW + 20} height={400} />
        </clipPath>
      </defs>

      {/* Threads: grey path always, green fill when the sale reaches each result */}
      {L.CARD_TOPS.map((top, i) => {
        const d = branch(top + L.CARD_H / 2);
        const on = lit(i) && !leaving;
        return (
          <g key={top}>
            <path d={d} fill="none" stroke="#c9d7d1" strokeWidth={1.5} strokeDasharray="3 5" strokeLinecap="round" />
            <path
              d={d}
              fill="none"
              stroke="#007a55"
              strokeWidth={2.4}
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray="100"
              style={{ strokeDashoffset: on ? 0 : 100, transition: on ? 'stroke-dashoffset 0.45s cubic-bezier(0.22, 1, 0.36, 1)' : 'none' }}
            />
          </g>
        );
      })}
      <circle cx={PX + PW} cy={threadY} r={4.5} fill="#007a55" style={{ opacity: step >= L_ && !leaving ? 1 : 0, transition: 'opacity 0.3s ease' }} />

      {/* Receipt printing out of the printer */}
      <g
        style={{
          opacity: leaving ? 0 : 1,
          transform: `translate(0px, ${leaving ? 14 : 0}px)`,
          transition: `opacity 0.35s ease, transform 0.35s ${EASE}`,
        }}
      >
        <g clipPath={`url(#osv-slot-${id})`} filter={`url(#osv-paper-${id})`}>
          <rect x={PX} y={PAPER_TOP - 6} width={PW} height={paperH + 6} fill="#fffdf8" style={{ transition: `height 0.25s ${EASE}` }} />
          <path
            d={`M ${PX} 0 ${Array.from({ length: 16 }, (_, k) => `L ${PX + (k + 0.5) * (PW / 16)} 5 L ${PX + (k + 1) * (PW / 16)} 0`).join(' ')} Z`}
            fill="#fffdf8"
            style={{ transform: `translate(0px, ${PAPER_TOP + paperH}px)`, transition: `transform 0.25s ${EASE}` }}
          />
        </g>
        {lines.map((ln, i) => {
          const y = ys[i];
          const st = { opacity: i < printed ? 1 : 0, transition: 'opacity 0.25s ease' };
          if (ln.kind === 'title')
            return <text key={i} x={PX + PW / 2} y={y} fontSize={12.5} fontWeight={800} fill="#0f172a" textAnchor="middle" style={st}>{ln.text}</text>;
          if (ln.kind === 'sub')
            return <text key={i} x={PX + PW / 2} y={y} fontSize={8} fill="#64748b" textAnchor="middle" style={st}>{ln.text}</text>;
          if (ln.kind === 'dash')
            return <line key={i} x1={PX + 10} x2={PX + PW - 10} y1={y - 3} y2={y - 3} stroke="#cbd5e1" strokeDasharray="3 3" style={st} />;
          if (ln.kind === 'paid')
            return (
              <g key={i} style={st}>
                <g transform={`rotate(-4 ${PX + PW / 2} ${y - 4})`}>
                  <rect x={PX + PW / 2 - 40} y={y - 12} width={80} height={17} rx={4} fill="none" stroke="#007a55" strokeWidth={1.4} />
                  <text x={PX + PW / 2} y={y} fontSize={9} fontWeight={800} fill="#007a55" textAnchor="middle" letterSpacing="1">{ln.text}</text>
                </g>
              </g>
            );
          const big = ln.kind === 'total';
          return (
            <g key={i} style={st}>
              <text x={PX + 10} y={y} fontSize={big ? 12.5 : L.item} fontWeight={big ? 800 : 500} fill={big ? '#0f172a' : '#334155'}>{ln.l}</text>
              <text x={PX + PW - 10} y={y} fontSize={big ? 12.5 : L.item} fontWeight={big ? 800 : 600} fill={big ? '#0f172a' : '#334155'} textAnchor="end">{ln.r}</text>
            </g>
          );
        })}
      </g>

      {/* Printer */}
      <rect x={PX - 10} y={L.OY} width={PW + 20} height={16} rx={8} fill="#1e293b" />
      <rect x={PX - 2} y={L.OY + 9} width={PW + 4} height={3} rx={1.5} fill="#0b1220" />
      <circle cx={PX + PW + 2} cy={L.OY + 6} r={2.2} fill={step < L_ ? '#34d399' : '#475569'} style={{ transition: 'fill 0.3s ease' }} />

      {/* What that one bill changed */}
      {cards.map((c, i) => (
        <ResultCard key={i} L={L} id={id} y={L.CARD_TOPS[i]} {...c} done={lit(i) && !leaving} />
      ))}
    </svg>
  );
}

export default function ErpOverviewVisual({ active = true, country = 'IN', label }) {
  const bills = BILLS[country] || BILLS.IN;
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [motionOk, setMotionOk] = useState(false);
  // Starts finished, so the first paint (and reduced motion) shows the whole story.
  const [state, setState] = useState({ bill: 0, step: 99 });

  useEffect(() => {
    setMotionOk(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = active && inView && motionOk;

  useEffect(() => {
    if (!running) return undefined;
    setState((s) => (s.step >= 99 ? { bill: s.bill + 1, step: 0 } : s));
    const t = setInterval(() => {
      setState((s) => {
        if (s.step >= 99) return s;
        const n = receiptLines(bills[s.bill % bills.length]).length;
        if (s.step >= n + 10) return { bill: s.bill, step: 99 };
        return { bill: s.bill, step: s.step + 1 };
      });
    }, TICK_MS);
    return () => {
      clearInterval(t);
      setState((s) => ({ ...s, step: 99 })); // next visit starts the story fresh
    };
  }, [running, bills]);

  const bill = bills[state.bill % bills.length];
  const aria = label || 'One café bill in ISARVA ERP updates stock, the tax invoice, the ledger and the owner’s phone at once';

  return (
    <div ref={ref} className="absolute inset-0">
      <Scene id="w" L={LAYOUTS.wide} bill={bill} step={state.step} motionLabel={aria} className="hidden sm:block lg:hidden" />
      <Scene id="c" L={LAYOUTS.compact} bill={bill} step={state.step} motionLabel={aria} className="block sm:hidden lg:block" />
    </div>
  );
}
