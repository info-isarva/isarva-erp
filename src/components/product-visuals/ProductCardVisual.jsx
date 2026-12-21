'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check, Truck, ChefHat } from 'lucide-react';

// Home product-card pictures, drawn in code so every word is real.
// Each card is a "screen peek": one piece of the app running off the card's edge,
// with a soft glow instead of frames. It plays one short story when it scrolls
// into view (and again on hover); reduced motion shows the finished state.

const VB = '0 0 220 138';
const EASE = 'cubic-bezier(.2,.7,.2,1)';

const TEXT = {
  IN: {
    invoice: [['Almirah × 10', '₹60,000'], ['Chair × 20', '₹40,000'], ['GST 18%', '₹18,000']],
    running: ['₹0', '₹60,000', '₹1,00,000', '₹1,18,000'],
    irn: 'IRN',
    irnNote: 'e-Invoice ready',
    menu: [['Masala Dosa', '₹120'], ['Coffee', '₹30'], ['Paneer Tikka', '₹260'], ['Lassi', '₹70']],
    dish: 'Dosa',
    side: '1 × Coffee',
    totals: ['₹150', '₹270'],
    staff: [['PS', 'Priya', 'In · 9:02 AM'], ['RK', 'Rahul', 'In · 9:10 AM'], ['AM', 'Anita', 'On leave']],
    won: ['Won ₹18.6 L', 'Won ₹21.0 L'],
    warehouse: 'Stock · Pune WH',
    stock: [['Basmati Rice 25 kg', '120 bags', 0.8], ['Sunflower Oil 15 L', '18 cans', 0.12], ['Sugar 50 kg', '64 bags', 0.45]],
    oilBefore: ['42 cans', 0.38],
    route: ['Pune', 'Mumbai'],
    transfer: 'Transfer · 40 bags',
  },
  SA: {
    invoice: [['Cabinet × 10', 'SAR 6,000'], ['Chair × 20', 'SAR 4,000'], ['VAT 15%', 'SAR 1,500']],
    running: ['SAR 0', 'SAR 6,000', 'SAR 10,000', 'SAR 11,500'],
    irn: 'ZATCA',
    irnNote: 'Invoice cleared',
    menu: [['Shawarma', 'SAR 23'], ['Kunafa', 'SAR 18'], ['Mandi', 'SAR 32'], ['Karak Tea', 'SAR 4']],
    dish: 'Shawarma',
    side: '1 × Kunafa',
    totals: ['SAR 41', 'SAR 64'],
    staff: [['OA', 'Omar', 'In · 8:58 AM'], ['FH', 'Faisal', 'In · 9:05 AM'], ['NS', 'Noura', 'On leave']],
    won: ['Won SAR 186K', 'Won SAR 210K'],
    warehouse: 'Stock · Riyadh WH',
    stock: [['Basmati Rice 40 kg', '120 bags', 0.8], ['Sunflower Oil 5 L', '18 cans', 0.12], ['Sugar 50 kg', '64 bags', 0.45]],
    oilBefore: ['42 cans', 0.38],
    route: ['Riyadh', 'Jeddah'],
    transfer: 'Transfer · 40 bags',
  },
};

// Plays steps 0..last once when the picture scrolls into view, and again when
// the card is hovered. Starts (and stays, for reduced motion) on the last step.
function useStory(last, delay = 0, tick = 460) {
  const ref = useRef(null);
  const [step, setStep] = useState(last);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let timer;
    let running = false;
    const play = (wait) => {
      if (running) return;
      running = true;
      clearTimeout(timer);
      setStep(0);
      let s = 0;
      const next = () => {
        s += 1;
        setStep(s);
        if (s < last) timer = setTimeout(next, tick);
        else running = false;
      };
      timer = setTimeout(next, wait + tick);
    };

    setStep(0);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play(delay);
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    const card = el.closest('.card-product') || el;
    const onEnter = () => play(0);
    card.addEventListener('mouseenter', onEnter);
    return () => {
      clearTimeout(timer);
      io.disconnect();
      card.removeEventListener('mouseenter', onEnter);
    };
  }, [last, delay, tick]);

  return [ref, step];
}

const show = (on, d = 0, y = 4) => ({
  opacity: on ? 1 : 0,
  transform: on ? 'none' : `translateY(${y}px)`,
  transition: `opacity .4s ease ${d}s, transform .45s ${EASE} ${d}s`,
});

// The app screen: starts inside the card and runs off its right and bottom edges.
function Peek({ id, glow, label, svgRef, children }) {
  return (
    <svg
      ref={svgRef}
      viewBox={VB}
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full block"
      role="img"
      aria-label={label}
    >
      <defs>
        <filter id={`pk-glow-${id}`} x="-40%" y="-60%" width="180%" height="220%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id={`pk-sh-${id}`} x="-10%" y="-12%" width="125%" height="135%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f172a" floodOpacity="0.10" />
        </filter>
        <linearGradient id={`pk-fade-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
      </defs>
      <ellipse cx={128} cy={74} rx={82} ry={44} fill={glow} opacity={0.5} filter={`url(#pk-glow-${id})`} />
      <rect x={16} y={14} width={230} height={150} rx={11} fill="#ffffff" stroke="#e2e8f0" filter={`url(#pk-sh-${id})`} />
      {children}
      <rect x={0} y={124} width={220} height={14} fill={`url(#pk-fade-${id})`} />
    </svg>
  );
}

// A fixed, QR-looking pattern (decorative).
function qrPath(x0, y0, cell) {
  const N = 21;
  let d = '';
  const finders = [[0, 0], [0, 14], [14, 0]];
  let seed = 11;
  for (let r = 0; r < N; r += 1) {
    for (let c = 0; c < N; c += 1) {
      seed = (seed * 9301 + 49297) % 233280;
      const f = finders.find(([fr, fc]) => r >= fr && r < fr + 7 && c >= fc && c < fc + 7);
      let dark;
      if (f) {
        const a = r - f[0];
        const b = c - f[1];
        dark = a === 0 || a === 6 || b === 0 || b === 6 || (a >= 2 && a <= 4 && b >= 2 && b <= 4);
      } else dark = seed / 233280 > 0.52;
      if (dark) d += `M${x0 + c * cell} ${y0 + r * cell}h${cell}v${cell}h-${cell}z`;
    }
  }
  return d;
}
const QR = qrPath(152, 26, 52 / 21);

// Rows fill in, the total runs up, then the e-invoice is cleared and the QR appears.
function Billsoft({ t, delay }) {
  const [ref, s] = useStory(6, delay);
  const chip = s >= 5 ? 'done' : s === 4 ? 'busy' : 'draft';
  return (
    <Peek id="bs" glow="#3b82f6" label="Billing Software tax invoice getting its IRN and QR code" svgRef={ref}>
      <text x={28} y={33} fontSize={10} fontWeight={800} fill="#0f172a" letterSpacing="0.4">TAX INVOICE</text>
      <text x={28} y={44} fontSize={8} fontWeight={600} fill="#64748b">INV-2418 · 18 Dec</text>
      {t.invoice.map(([l, r], i) => (
        <g key={l} style={show(s > i)}>
          <text x={28} y={62 + i * 14} fontSize={8.5} fontWeight={600} fill={i === 2 ? '#64748b' : '#334155'}>{l}</text>
          <text x={136} y={62 + i * 14} fontSize={8.5} fontWeight={600} fill={i === 2 ? '#64748b' : '#334155'} textAnchor="end">{r}</text>
        </g>
      ))}
      <line x1={28} x2={136} y1={98} y2={98} stroke="#e2e8f0" />
      <text x={28} y={114} fontSize={10} fontWeight={800} fill="#0f172a">Total</text>
      <text x={136} y={114} fontSize={10.5} fontWeight={800} fill="#0f172a" textAnchor="end">{t.running[Math.min(s, 3)]}</text>

      <line x1={144} x2={144} y1={24} y2={130} stroke="#f1f5f9" />
      <rect
        x={152}
        y={26}
        width={52}
        height={52}
        rx={6}
        fill="none"
        stroke="#cbd5e1"
        strokeDasharray="3 3"
        style={{ opacity: s >= 5 ? 0 : 1, transition: 'opacity .3s ease' }}
      />
      <path
        d={QR}
        fill="#0f172a"
        style={{
          opacity: s >= 5 ? 1 : 0,
          transform: s >= 5 ? 'none' : 'scale(.85)',
          transformBox: 'fill-box',
          transformOrigin: 'center',
          transition: `opacity .4s ease, transform .5s ${EASE}`,
        }}
      />
      <rect
        x={146}
        y={86}
        width={64}
        height={18}
        rx={9}
        style={{
          fill: chip === 'done' ? '#2563eb' : chip === 'busy' ? '#fef3c7' : '#f1f5f9',
          transition: 'fill .3s ease',
        }}
      />
      {chip === 'done' ? (
        <g>
          <Check x={157} y={90} width={10} height={10} color="#ffffff" strokeWidth={3.2} />
          <text x={170} y={98.5} fontSize={9} fontWeight={800} fill="#ffffff">{t.irn}</text>
        </g>
      ) : (
        <text x={178} y={98.5} fontSize={8} fontWeight={800} fill={chip === 'busy' ? '#b45309' : '#64748b'} textAnchor="middle">
          {chip === 'busy' ? 'Generating…' : 'Draft'}
        </text>
      )}
      <text x={178} y={119} fontSize={8} fontWeight={700} fill="#1e3a8a" textAnchor="middle" style={show(s >= 6)}>{t.irnNote}</text>
    </Peek>
  );
}

// A tap adds a second dish to Table 4, the KOT goes to the kitchen, then the bill is paid.
function Pos({ t, delay }) {
  const [ref, s] = useStory(5, delay, 500);
  const added = s >= 2;
  const rowY = (i) => 42 + i * 17;
  return (
    <Peek id="pos" glow="#f43f5e" label="Restaurant POS: a dish is tapped, added to Table 4, sent to the kitchen and paid" svgRef={ref}>
      <text x={28} y={33} fontSize={9.5} fontWeight={800} fill="#0f172a">Menu</text>
      {t.menu.map(([name, price], i) => {
        const hot = i === 0 && (s === 1 || s === 2);
        return (
          <g key={name}>
            <rect
              x={24}
              y={rowY(i)}
              width={112}
              height={15}
              rx={6}
              style={{ fill: hot ? '#ffe4e6' : '#ffffff', transition: 'fill .25s ease' }}
            />
            <text x={30} y={rowY(i) + 10.5} fontSize={8.5} fontWeight={700} fill="#0f172a">{name}</text>
            <text x={130} y={rowY(i) + 10.5} fontSize={8.5} fontWeight={700} fill="#e11d48" textAnchor="end">{price}</text>
          </g>
        );
      })}
      {/* fingertip tap on the first dish */}
      <g
        style={{
          opacity: s === 1 ? 1 : 0,
          transform: s === 1 ? 'none' : 'scale(.4)',
          transformBox: 'fill-box',
          transformOrigin: 'center',
          transition: `opacity .25s ease, transform .35s ${EASE}`,
        }}
      >
        <circle cx={104} cy={rowY(0) + 7.5} r={11} fill="none" stroke="#f43f5e" strokeOpacity={0.45} strokeWidth={1.5} />
        <circle cx={104} cy={rowY(0) + 7.5} r={6} fill="#0f172a" fillOpacity={0.18} />
      </g>
      <g style={show(s >= 3)}>
        <rect x={24} y={111} width={74} height={15} rx={7.5} fill="#dcfce7" />
        <ChefHat x={30} y={113.5} width={10} height={10} color="#15803d" strokeWidth={2.4} />
        <text x={43} y={121.5} fontSize={8.5} fontWeight={800} fill="#15803d">KOT sent ✓</text>
      </g>

      <line x1={143} x2={143} y1={22} y2={130} stroke="#f1f5f9" />
      <text x={150} y={33} fontSize={9.5} fontWeight={800} fill="#0f172a">Table 4</text>
      <text
        x={150}
        y={51}
        fontSize={8}
        fontWeight={700}
        style={{ fill: s === 2 ? '#e11d48' : '#475569', transition: 'fill .3s ease' }}
      >
        {`${added ? 2 : 1} × ${t.dish}`}
      </text>
      <text x={150} y={64} fontSize={8} fontWeight={600} fill="#475569">{t.side}</text>
      <line x1={150} x2={206} y1={73} y2={73} stroke="#f1f5f9" />
      <text x={150} y={86} fontSize={8} fontWeight={600} fill="#64748b">Total</text>
      <text
        x={150}
        y={101}
        fontSize={11.5}
        fontWeight={800}
        fill="#0f172a"
        style={{
          transform: s === 2 ? 'scale(1.12)' : 'none',
          transformBox: 'fill-box',
          transformOrigin: 'left center',
          transition: `transform .3s ${EASE}`,
        }}
      >
        {added ? t.totals[1] : t.totals[0]}
      </text>
      <rect
        x={150}
        y={106}
        width={56}
        height={17}
        rx={8.5}
        style={{ fill: s >= 5 ? '#16a34a' : s === 4 ? '#be123c' : '#f43f5e', transition: 'fill .25s ease' }}
      />
      <text x={178} y={117.5} fontSize={9} fontWeight={800} fill="#ffffff" textAnchor="middle">{s >= 5 ? 'Paid ✓' : 'Pay'}</text>
    </Peek>
  );
}

// The ring fills as people punch in one by one; one person is on leave.
function Hrms({ t, delay }) {
  const [ref, s] = useStory(4, delay, 520);
  const pct = [0, 92, 94, 96, 96][s];
  return (
    <Peek id="hr" glow="#8b5cf6" label="HRMS attendance: staff punch in and the day reaches 96% present" svgRef={ref}>
      <text x={28} y={33} fontSize={9.5} fontWeight={800} fill="#0f172a">Attendance · Today</text>
      <circle cx={62} cy={80} r={24} fill="none" stroke="#ede9fe" strokeWidth={7} />
      <circle
        cx={62}
        cy={80}
        r={24}
        fill="none"
        stroke="#7c3aed"
        strokeWidth={7}
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="100 100"
        transform="rotate(-90 62 80)"
        style={{ strokeDashoffset: 100 - pct, transition: `stroke-dashoffset .8s ${EASE}` }}
      />
      <text x={62} y={85} fontSize={13} fontWeight={800} fill="#0f172a" textAnchor="middle">{`${pct}%`}</text>
      <text x={62} y={119} fontSize={8.5} fontWeight={700} fill="#5b21b6" textAnchor="middle">Present today</text>

      <line x1={98} x2={98} y1={44} y2={124} stroke="#f1f5f9" />
      {t.staff.map(([ini, name, status], i) => {
        const y = 44 + i * 26;
        const leave = status === 'On leave';
        return (
          <g key={name} style={show(s >= i + 2, 0, 0)}>
            <g style={{ transform: s >= i + 2 ? 'none' : 'translateX(8px)', transition: `transform .45s ${EASE}` }}>
              <circle cx={116} cy={y + 12} r={9} fill={leave ? '#fef3c7' : '#ede9fe'} />
              <text x={116} y={y + 15} fontSize={7.5} fontWeight={800} fill={leave ? '#b45309' : '#6d28d9'} textAnchor="middle">{ini}</text>
              <text x={131} y={y + 10} fontSize={9} fontWeight={800} fill="#0f172a">{name}</text>
              <text x={131} y={y + 21} fontSize={8} fontWeight={700} fill={leave ? '#b45309' : '#15803d'}>{status}</text>
            </g>
            {i < 2 && <line x1={106} x2={208} y1={y + 25.5} y2={y + 25.5} stroke="#f1f5f9" />}
          </g>
        );
      })}
    </Peek>
  );
}

// Bars grow, then one deal moves stage by stage until it is won.
function Crm({ t, delay }) {
  const [ref, s] = useStory(4, delay, 520);
  const won = s >= 4;
  const rows = [
    ['New', 24, '#2563eb'],
    ['Contacted', 15, '#7c3aed'],
    ['Proposal', 8, '#ea580c'],
    ['Won', won ? 5 : 4, '#16a34a'],
  ];
  const rowY = (i) => 48 + i * 19;
  const dealRow = Math.max(0, s - 1);
  return (
    <Peek id="crm" glow="#f97316" label="CRM pipeline: a deal moves from new lead to won" svgRef={ref}>
      <text x={28} y={33} fontSize={9.5} fontWeight={800} fill="#0f172a">Pipeline · Dec</text>
      <g
        style={{
          transform: s === 4 ? 'scale(1.06)' : 'none',
          transformBox: 'fill-box',
          transformOrigin: 'center',
          transition: `transform .3s ${EASE}`,
        }}
      >
        <rect x={136} y={21} width={72} height={17} rx={8.5} fill="#dcfce7" />
        <text x={172} y={32.5} fontSize={8.5} fontWeight={800} fill="#15803d" textAnchor="middle">{won ? t.won[1] : t.won[0]}</text>
      </g>
      {rows.map(([name, n, color], i) => {
        const y = rowY(i);
        const here = s >= 1 && dealRow === i;
        return (
          <g key={name}>
            <text x={36} y={y + 9} fontSize={8.5} fontWeight={700} style={{ fill: here ? color : '#334155', transition: 'fill .3s ease' }}>{name}</text>
            <rect x={84} y={y} width={100} height={11} rx={5.5} fill="#f1f5f9" />
            <rect
              x={84}
              y={y}
              width={(100 * n) / 24}
              height={11}
              rx={5.5}
              fill={color}
              style={{
                transform: s >= 1 ? 'none' : 'scaleX(0)',
                transformBox: 'fill-box',
                transformOrigin: 'left',
                transition: `transform .7s ${EASE} ${i * 0.08}s`,
              }}
            />
            <text x={208} y={y + 9} fontSize={9} fontWeight={800} fill="#0f172a" textAnchor="end">{n}</text>
          </g>
        );
      })}
      <circle
        cx={27}
        cy={rowY(0) + 5.5}
        r={3.5}
        fill="#ea580c"
        style={{
          opacity: s >= 1 ? 1 : 0,
          transform: `translateY(${dealRow * 19}px)`,
          transition: `opacity .3s ease, transform .45s ${EASE}`,
        }}
      />
    </Peek>
  );
}

// Stock levels settle, oil runs low and turns red, then a transfer truck sets off.
function Inventory({ t, delay }) {
  const [ref, s] = useStory(4, delay, 560);
  const rowY = (i) => 38 + i * 19;
  return (
    <Peek id="inv" glow="#14b8a6" label="Inventory: oil runs low and a warehouse transfer truck sets off" svgRef={ref}>
      <text x={28} y={31} fontSize={9.5} fontWeight={800} fill="#0f172a">{t.warehouse}</text>
      {t.stock.map(([name, qty, level], i) => {
        const y = rowY(i);
        const isOil = i === 1;
        const low = isOil && s >= 2;
        const lvl = isOil && !low ? t.oilBefore[1] : level;
        const label = isOil ? (low ? `Low · ${qty}` : t.oilBefore[0]) : qty;
        return (
          <g key={name}>
            <text x={28} y={y + 9} fontSize={8.5} fontWeight={700} fill="#334155">{name}</text>
            <text x={208} y={y + 9} fontSize={8.5} fontWeight={800} textAnchor="end" style={{ fill: low ? '#dc2626' : '#0f172a', transition: 'fill .3s ease' }}>
              {label}
            </text>
            <rect x={28} y={y + 13} width={180} height={4} rx={2} fill="#f1f5f9" />
            <rect
              x={28}
              y={y + 13}
              width={180}
              height={4}
              rx={2}
              style={{
                fill: low ? '#dc2626' : '#0d9488',
                transform: `scaleX(${s >= 1 ? lvl : 0})`,
                transformBox: 'fill-box',
                transformOrigin: 'left',
                transition: `transform .8s ${EASE} ${i * 0.08}s, fill .3s ease`,
              }}
            />
          </g>
        );
      })}
      <g style={show(s >= 3)}>
        <text x={28} y={106} fontSize={8} fontWeight={700} fill="#0f766e">{t.transfer}</text>
        <text x={28} y={120} fontSize={8} fontWeight={700} fill="#334155">{t.route[0]}</text>
        <text x={208} y={120} fontSize={8} fontWeight={700} fill="#334155" textAnchor="end">{t.route[1]}</text>
        <line x1={58} x2={174} y1={117} y2={117} stroke="#99f6e4" strokeWidth={1.5} strokeDasharray="3 3" />
        <g style={{ transform: s >= 4 ? 'translateX(104px)' : 'none', transition: `transform 1.2s ${EASE}` }}>
          <Truck x={58} y={109} width={13} height={12} color="#0d9488" strokeWidth={2.2} />
        </g>
      </g>
    </Peek>
  );
}

const BY_ID = {
  billsoft: Billsoft,
  'bill-soft': Billsoft,
  'restaurant-pos': Pos,
  pos: Pos,
  hrms: Hrms,
  crm: Crm,
  'inventory-operations': Inventory,
  inventory: Inventory,
  operations: Inventory,
};

// The stock pictures these replace. A different image set in /admin still shows instead.
export const REPLACED_CARD_IMAGES = new Set([
  '/images/billsoft-card-preview.jpg',
  '/images/pos-card-preview.jpg',
  '/images/hrms-card-preview.jpg',
  '/images/crm-card-preview.jpg',
  '/images/hero-erp-overview.jpg',
  '/images/hero-restaurant-pos.jpg',
  '/images/hero-billsoft-isarva.jpg',
  '/images/hero-hrms-isarva.jpg',
  '/images/hero-crm-isarva.jpg',
]);

export function hasCardVisual(id) {
  return Boolean(BY_ID[id]);
}

export default function ProductCardVisual({ id, country = 'IN', delay = 0 }) {
  const Comp = BY_ID[id];
  if (!Comp) return null;
  return <Comp t={TEXT[country] || TEXT.IN} delay={delay} />;
}
