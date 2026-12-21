'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Truck, Landmark, Check, MapPin } from 'lucide-react';

// Hero slide "BillSoft": one tax invoice gets its IRN + QR, the goods move on an e-way bill,
// the payment lands and the invoice turns Paid. Drawn in code, no frame.

const TICK_MS = 300;
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const BLUE = '#2563eb';

const DATA = {
  IN: {
    no: 'INV-2418',
    seller: 'Sharma Traders, Pune',
    sellerId: 'GSTIN 27AABCS1429B1Z5',
    buyer: 'Green Mart, Mumbai',
    items: [['Steel Almirah × 10', '₹60,000'], ['Office Chair × 20', '₹40,000']],
    taxes: [['CGST 9%', '₹9,000'], ['SGST 9%', '₹9,000']],
    total: '₹1,18,000',
    irnTitle: 'e-Invoice · IRN generated',
    irnLine: 'IRN 8f3a…c21d · Ack 1124 9871 2201',
    moveTitle: 'E-WAY BILL',
    moveNo: 'EWB 3410 2287 6619',
    from: 'Pune',
    to: 'Mumbai',
    dist: '148 km · Valid 1 day',
    payVia: 'NEFT · HDFC Bank',
    outstanding: ['₹1,18,000', '₹0'],
    steps: ['Invoice', 'IRN + QR', 'E-way bill', 'Paid'],
  },
  SA: {
    no: 'INV-2418',
    seller: 'Al Noor Trading, Riyadh',
    sellerId: 'VAT 310 1874 2290 0003',
    buyer: 'Al Faisal Supplies, Jeddah',
    items: [['Steel Cabinet × 10', 'SAR 6,000'], ['Office Chair × 20', 'SAR 4,000']],
    taxes: [['VAT 15%', 'SAR 1,500']],
    total: 'SAR 11,500',
    irnTitle: 'ZATCA · Invoice cleared',
    irnLine: 'UUID 6f1e…a90b · QR signed',
    moveTitle: 'DELIVERY NOTE',
    moveNo: 'DN-0418',
    from: 'Riyadh',
    to: 'Jeddah',
    dist: '950 km · 2 days',
    payVia: 'Bank transfer · SNB',
    outstanding: ['SAR 11,500', 'SAR 0'],
    steps: ['Invoice', 'ZATCA QR', 'Delivery', 'Paid'],
  },
};

// A fixed, QR-looking pattern (decorative).
function qrPath(x0, y0, cell) {
  const N = 21;
  let d = '';
  const finder = (r, c) => {
    const inBox = (rr, cc) => rr >= r && rr < r + 7 && cc >= c && cc < c + 7;
    return { inBox, on: (rr, cc) => {
      const a = rr - r;
      const b = cc - c;
      return a === 0 || a === 6 || b === 0 || b === 6 || (a >= 2 && a <= 4 && b >= 2 && b <= 4);
    } };
  };
  const fs = [finder(0, 0), finder(0, 14), finder(14, 0)];
  let seed = 7;
  for (let r = 0; r < N; r += 1) {
    for (let c = 0; c < N; c += 1) {
      seed = (seed * 9301 + 49297) % 233280;
      const f = fs.find((q) => q.inBox(r, c));
      const dark = f ? f.on(r, c) : seed / 233280 > 0.52;
      if (dark) d += `M${x0 + c * cell} ${y0 + r * cell}h${cell}v${cell}h-${cell}z`;
    }
  }
  return d;
}

const INV = { x: 22, y: 18, w: 262, h: 282 };
const RX = 304;
const RW = 196;

export default function BillsoftInvoiceVisual({ active = true, country = 'IN', label }) {
  const data = DATA[country] || DATA.IN;
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [motionOk, setMotionOk] = useState(false);
  const [step, setStep] = useState(99);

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
    setStep((s) => (s >= 99 ? 0 : s));
    const t = setInterval(() => setStep((s) => (s >= 14 ? 99 : s + 1)), TICK_MS);
    return () => {
      clearInterval(t);
      setStep(99); // next visit starts the story fresh
    };
  }, [running]);

  // Timeline
  const rows = step >= 99 ? 9 : step; // invoice rows appear 0..3
  const irn = step >= 4;
  const move = step >= 6;
  const arrived = step >= 7;
  const pay = step >= 11;
  const paid = step >= 12;
  const stage = paid ? 3 : move ? 2 : irn ? 1 : 0;

  const fade = (on, dy = 5) => ({
    opacity: on ? 1 : 0,
    transform: `translate(0px, ${on ? 0 : dy}px)`,
    transition: `opacity 0.3s ease, transform 0.35s ${EASE}`,
  });

  const status = paid
    ? { text: 'PAID', fill: '#dcfce7', color: '#15803d' }
    : irn
      ? { text: 'UNPAID', fill: '#fef3c7', color: '#b45309' }
      : { text: 'DRAFT', fill: '#f1f5f9', color: '#64748b' };

  const lineY = (i) => INV.y + 112 + i * 18;
  const taxStart = data.items.length;
  const totalY = lineY(taxStart + data.taxes.length) + 8;

  const routeX1 = RX + 22;
  const routeX2 = RX + RW - 22;
  const routeY = 96;

  const stepX = (i) => 60 + i * 133;

  return (
    <div ref={ref} className="absolute inset-0">
    {/* Wide layout: tablets (640–1023px) */}
    <svg
      viewBox="0 0 520 344"
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 w-full h-full hidden sm:block lg:hidden"
      role="img"
      aria-label={label || 'ISARVA Billing Software: a tax invoice gets its IRN and QR, an e-way bill is created and the payment is received'}
    >
      <defs>
        <filter id="bsv-paper" x="-12%" y="-10%" width="124%" height="125%">
          <feDropShadow dx="0" dy="9" stdDeviation="10" floodColor="#0f2a5f" floodOpacity="0.14" />
        </filter>
        <filter id="bsv-card" x="-12%" y="-15%" width="124%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#0f2a5f" floodOpacity="0.10" />
        </filter>
      </defs>

      {/* Tax invoice */}
      <rect x={INV.x} y={INV.y} width={INV.w} height={INV.h} rx={12} fill="#ffffff" filter="url(#bsv-paper)" />
      <rect x={INV.x} y={INV.y} width={INV.w} height={5} rx={2.5} fill={BLUE} />
      <text x={INV.x + 16} y={INV.y + 30} fontSize={13} fontWeight={800} fill="#0f172a" letterSpacing="0.6">TAX INVOICE</text>
      <text x={INV.x + 16} y={INV.y + 44} fontSize={8.5} fontWeight={600} fill="#64748b">{data.no} · 18 Dec</text>
      <rect x={INV.x + INV.w - 76} y={INV.y + 18} width={60} height={20} rx={10} fill={status.fill} style={{ transition: 'fill 0.3s ease' }} />
      <text x={INV.x + INV.w - 46} y={INV.y + 31.5} fontSize={9} fontWeight={800} fill={status.color} textAnchor="middle" letterSpacing="0.8">
        {status.text}
      </text>

      <g style={fade(rows >= 1)}>
        <text x={INV.x + 16} y={INV.y + 66} fontSize={8} fontWeight={600} fill="#94a3b8">FROM</text>
        <text x={INV.x + 16} y={INV.y + 78} fontSize={9.5} fontWeight={700} fill="#0f172a">{data.seller}</text>
        <text x={INV.x + 16} y={INV.y + 89} fontSize={8} fill="#64748b">{data.sellerId}</text>
        <text x={INV.x + 150} y={INV.y + 66} fontSize={8} fontWeight={600} fill="#94a3b8">BILL TO</text>
        <text x={INV.x + 150} y={INV.y + 78} fontSize={9.5} fontWeight={700} fill="#0f172a">{data.buyer}</text>
        <line x1={INV.x + 16} x2={INV.x + INV.w - 16} y1={INV.y + 98} y2={INV.y + 98} stroke="#e2e8f0" />
      </g>

      {data.items.map(([l, r], i) => (
        <g key={l} style={fade(rows >= 2)}>
          <text x={INV.x + 16} y={lineY(i)} fontSize={10} fontWeight={600} fill="#334155">{l}</text>
          <text x={INV.x + INV.w - 16} y={lineY(i)} fontSize={10} fontWeight={600} fill="#334155" textAnchor="end">{r}</text>
        </g>
      ))}
      <g style={fade(rows >= 3)}>
        {data.taxes.map(([l, r], i) => (
          <g key={l}>
            <text x={INV.x + 16} y={lineY(taxStart + i)} fontSize={9.5} fill="#64748b">{l}</text>
            <text x={INV.x + INV.w - 16} y={lineY(taxStart + i)} fontSize={9.5} fill="#64748b" textAnchor="end">{r}</text>
          </g>
        ))}
        <line x1={INV.x + 16} x2={INV.x + INV.w - 16} y1={totalY - 16} y2={totalY - 16} stroke="#e2e8f0" />
        <text x={INV.x + 16} y={totalY} fontSize={14} fontWeight={800} fill="#0f172a">Total</text>
        <text x={INV.x + INV.w - 16} y={totalY} fontSize={14} fontWeight={800} fill="#0f172a" textAnchor="end">{data.total}</text>
      </g>

      {/* IRN + QR stamp */}
      <g
        style={{
          opacity: irn ? 1 : 0,
          transform: irn ? 'scale(1)' : 'scale(1.25)',
          transformBox: 'fill-box',
          transformOrigin: 'center',
          transition: `opacity 0.3s ease, transform 0.4s ${EASE}`,
        }}
      >
        <rect x={INV.x + 12} y={INV.y + 206} width={INV.w - 24} height={64} rx={10} fill="#eff6ff" stroke="#bfdbfe" />
        <rect x={INV.x + 18} y={INV.y + 212} width={52} height={52} rx={4} fill="#ffffff" />
        <path d={qrPath(INV.x + 20.5, INV.y + 214.5, 2.25)} fill="#0f172a" />
        <circle cx={INV.x + 86} cy={INV.y + 226} r={7} fill={BLUE} />
        <Check x={INV.x + 81.5} y={INV.y + 221.5} width={9} height={9} color="#ffffff" strokeWidth={3.4} />
        <text x={INV.x + 98} y={INV.y + 229.5} fontSize={10} fontWeight={800} fill="#1e3a8a">{data.irnTitle}</text>
        <text x={INV.x + 80} y={INV.y + 251} fontSize={8} fontWeight={600} fill="#475569">{data.irnLine}</text>
      </g>

      {/* E-way bill / delivery */}
      <g style={fade(move, 8)}>
        <rect x={RX} y={22} width={RW} height={124} rx={14} fill="#ffffff" filter="url(#bsv-card)" />
        <text x={RX + 16} y={44} fontSize={9.5} fontWeight={800} fill={BLUE} letterSpacing="0.8">{data.moveTitle}</text>
        <text x={RX + 16} y={60} fontSize={11.5} fontWeight={800} fill="#0f172a">{data.moveNo}</text>
        <line x1={routeX1} x2={routeX2} y1={routeY} y2={routeY} stroke="#cbd5e1" strokeWidth={2} strokeDasharray="4 4" />
        <line
          x1={routeX1}
          x2={routeX2}
          y1={routeY}
          y2={routeY}
          stroke={BLUE}
          strokeWidth={2.4}
          pathLength={100}
          strokeDasharray="100"
          style={{ strokeDashoffset: arrived ? 0 : 100, transition: arrived ? 'stroke-dashoffset 1.2s ease-in-out' : 'none' }}
        />
        <MapPin x={routeX1 - 7} y={routeY - 16} width={14} height={14} color="#64748b" strokeWidth={2.4} />
        <MapPin x={routeX2 - 7} y={routeY - 16} width={14} height={14} color={BLUE} strokeWidth={2.4} />
        <g style={{ transform: `translate(${arrived ? routeX2 - routeX1 - 24 : 0}px, 0px)`, transition: arrived ? 'transform 1.2s ease-in-out' : 'none' }}>
          <rect x={routeX1 + 2} y={routeY - 11} width={24} height={22} rx={6} fill={BLUE} />
          <Truck x={routeX1 + 6} y={routeY - 7} width={16} height={14} color="#ffffff" strokeWidth={2.2} />
        </g>
        <text x={routeX1 - 6} y={routeY + 22} fontSize={9.5} fontWeight={700} fill="#334155">{data.from}</text>
        <text x={routeX2 + 6} y={routeY + 22} fontSize={9.5} fontWeight={700} fill="#334155" textAnchor="end">{data.to}</text>
        <text x={RX + RW / 2} y={routeY + 38} fontSize={8} fill="#64748b" textAnchor="middle">{data.dist}</text>
      </g>

      {/* Payment */}
      <g style={fade(pay, 8)}>
        <rect x={RX} y={160} width={RW} height={110} rx={14} fill="#ffffff" stroke={paid ? '#16a34a' : '#ffffff'} strokeWidth={1.6} filter="url(#bsv-card)" />
        <rect x={RX + 14} y={174} width={34} height={34} rx={10} fill="#dcfce7" />
        <Landmark x={RX + 22} y={182} width={18} height={18} color="#15803d" strokeWidth={2.2} />
        <text x={RX + 58} y={188} fontSize={9} fontWeight={600} fill="#64748b">Payment received</text>
        <text x={RX + 58} y={204} fontSize={14} fontWeight={800} fill="#0f172a">{data.total}</text>
        <text x={RX + 16} y={230} fontSize={8.5} fill="#64748b">{data.payVia}</text>
        <text x={RX + 16} y={252} fontSize={9.5} fontWeight={600} fill="#334155">Outstanding</text>
        <text x={RX + RW - 16} y={252} fontSize={11} fontWeight={800} fill={paid ? '#15803d' : '#b45309'} textAnchor="end">
          {paid ? `${data.outstanding[0]} → ${data.outstanding[1]}` : data.outstanding[0]}
        </text>
      </g>

      {/* Progress */}
      <line x1={stepX(0)} x2={stepX(3)} y1={318} y2={318} stroke="#cbd5e1" strokeWidth={2} />
      <line
        x1={stepX(0)}
        x2={stepX(3)}
        y1={318}
        y2={318}
        stroke={BLUE}
        strokeWidth={2.4}
        pathLength={100}
        strokeDasharray="100"
        style={{ strokeDashoffset: 100 - (stage / 3) * 100, transition: `stroke-dashoffset 0.5s ${EASE}` }}
      />
      {data.steps.map((s, i) => {
        const done = i <= stage;
        return (
          <g key={s}>
            <circle cx={stepX(i)} cy={318} r={7} fill={done ? BLUE : '#ffffff'} stroke={done ? BLUE : '#cbd5e1'} strokeWidth={2} style={{ transition: 'fill 0.3s ease, stroke 0.3s ease' }} />
            {done && <Check x={stepX(i) - 4} y={314} width={8} height={8} color="#ffffff" strokeWidth={3.6} />}
            <text x={stepX(i)} y={338} fontSize={9} fontWeight={700} fill={done ? '#1e3a8a' : '#94a3b8'} textAnchor="middle">
              {s}
            </text>
          </g>
        );
      })}
    </svg>

    {/* Compact layout: phones and laptops/desktops */}
    <svg
      viewBox="0 -6 360 384"
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 w-full h-full block sm:hidden lg:block"
      role="img"
      aria-label={label || 'ISARVA Billing Software: a tax invoice gets its IRN and QR, an e-way bill is created and the payment is received'}
    >
      <defs>
        <filter id="bsc-paper" x="-12%" y="-10%" width="124%" height="125%">
          <feDropShadow dx="0" dy="8" stdDeviation="9" floodColor="#0f2a5f" floodOpacity="0.14" />
        </filter>
        <filter id="bsc-card" x="-12%" y="-15%" width="124%" height="150%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f2a5f" floodOpacity="0.10" />
        </filter>
      </defs>

      {/* Invoice */}
      <rect x={10} y={6} width={340} height={258} rx={14} fill="#ffffff" filter="url(#bsc-paper)" />
      <rect x={10} y={6} width={340} height={5} rx={2.5} fill={BLUE} />
      <text x={24} y={36} fontSize={14} fontWeight={800} fill="#0f172a" letterSpacing="0.6">TAX INVOICE</text>
      <text x={24} y={51} fontSize={9.5} fontWeight={600} fill="#64748b">{data.no} · 18 Dec</text>
      <rect x={272} y={22} width={64} height={22} rx={11} fill={status.fill} style={{ transition: 'fill 0.3s ease' }} />
      <text x={304} y={37} fontSize={10} fontWeight={800} fill={status.color} textAnchor="middle" letterSpacing="0.8">{status.text}</text>

      <g style={fade(rows >= 1)}>
        <text x={24} y={72} fontSize={8.5} fontWeight={700} fill="#94a3b8">FROM</text>
        <text x={24} y={86} fontSize={10} fontWeight={700} fill="#0f172a">{data.seller}</text>
        <text x={188} y={72} fontSize={8.5} fontWeight={700} fill="#94a3b8">BILL TO</text>
        <text x={188} y={86} fontSize={10} fontWeight={700} fill="#0f172a">{data.buyer}</text>
        <line x1={24} x2={336} y1={98} y2={98} stroke="#e2e8f0" />
      </g>
      {data.items.map(([l, r], i) => (
        <g key={l} style={fade(rows >= 2)}>
          <text x={24} y={118 + i * 18} fontSize={11} fontWeight={600} fill="#334155">{l}</text>
          <text x={336} y={118 + i * 18} fontSize={11} fontWeight={600} fill="#334155" textAnchor="end">{r}</text>
        </g>
      ))}
      <g style={fade(rows >= 3)}>
        {data.taxes.map(([l, r], i) => (
          <g key={l}>
            <text x={24} y={118 + (data.items.length + i) * 18} fontSize={10} fill="#64748b">{l}</text>
            <text x={336} y={118 + (data.items.length + i) * 18} fontSize={10} fill="#64748b" textAnchor="end">{r}</text>
          </g>
        ))}
        <line x1={24} x2={336} y1={118 + (taxStart + data.taxes.length) * 18 - 10} y2={118 + (taxStart + data.taxes.length) * 18 - 10} stroke="#e2e8f0" />
        <text x={24} y={118 + (taxStart + data.taxes.length) * 18 + 8} fontSize={15} fontWeight={800} fill="#0f172a">Total</text>
        <text x={336} y={118 + (taxStart + data.taxes.length) * 18 + 8} fontSize={15} fontWeight={800} fill="#0f172a" textAnchor="end">{data.total}</text>
      </g>

      {/* IRN + QR stamp */}
      <g
        style={{
          opacity: irn ? 1 : 0,
          transform: irn ? 'scale(1)' : 'scale(1.2)',
          transformBox: 'fill-box',
          transformOrigin: 'center',
          transition: `opacity 0.3s ease, transform 0.4s ${EASE}`,
        }}
      >
        <rect x={20} y={210} width={320} height={46} rx={10} fill="#eff6ff" stroke="#bfdbfe" />
        <rect x={25} y={214} width={38} height={38} rx={3} fill="#ffffff" />
        <path d={qrPath(26.5, 215.5, 1.66)} fill="#0f172a" />
        <circle cx={78} cy={227} r={7} fill={BLUE} />
        <Check x={73.5} y={222.5} width={9} height={9} color="#ffffff" strokeWidth={3.4} />
        <text x={90} y={230.5} fontSize={11} fontWeight={800} fill="#1e3a8a">{data.irnTitle}</text>
        <text x={72} y={248} fontSize={8.5} fontWeight={600} fill="#475569">{data.irnLine}</text>
      </g>

      {/* E-way bill / delivery */}
      <g style={fade(move, 8)}>
        <rect x={10} y={274} width={166} height={80} rx={14} fill="#ffffff" filter="url(#bsc-card)" />
        <text x={22} y={292} fontSize={9} fontWeight={800} fill={BLUE} letterSpacing="0.6">{data.moveTitle}</text>
        <text x={22} y={306} fontSize={10.5} fontWeight={800} fill="#0f172a">{data.moveNo}</text>
        <line x1={28} x2={158} y1={324} y2={324} stroke="#cbd5e1" strokeWidth={2} strokeDasharray="4 4" />
        <line
          x1={28}
          x2={158}
          y1={324}
          y2={324}
          stroke={BLUE}
          strokeWidth={2.4}
          pathLength={100}
          strokeDasharray="100"
          style={{ strokeDashoffset: arrived ? 0 : 100, transition: arrived ? 'stroke-dashoffset 1.2s ease-in-out' : 'none' }}
        />
        <g style={{ transform: `translate(${arrived ? 108 : 0}px, 0px)`, transition: arrived ? 'transform 1.2s ease-in-out' : 'none' }}>
          <rect x={22} y={314} width={24} height={20} rx={6} fill={BLUE} />
          <Truck x={26} y={317} width={16} height={14} color="#ffffff" strokeWidth={2.2} />
        </g>
        <text x={22} y={346} fontSize={9} fontWeight={700} fill="#334155">{data.from}</text>
        <text x={164} y={346} fontSize={9} fontWeight={700} fill="#334155" textAnchor="end">{data.to}</text>
      </g>

      {/* Payment */}
      <g style={fade(pay, 8)}>
        <rect x={184} y={274} width={166} height={80} rx={14} fill="#ffffff" stroke={paid ? '#16a34a' : '#ffffff'} strokeWidth={1.6} filter="url(#bsc-card)" />
        <rect x={194} y={284} width={26} height={26} rx={8} fill="#dcfce7" />
        <Landmark x={200} y={290} width={14} height={14} color="#15803d" strokeWidth={2.2} />
        <text x={228} y={294} fontSize={9} fontWeight={600} fill="#64748b">Payment received</text>
        <text x={228} y={309} fontSize={12.5} fontWeight={800} fill="#0f172a">{data.total}</text>
        <text x={196} y={330} fontSize={9} fontWeight={600} fill="#64748b">Outstanding</text>
        <text x={196} y={346} fontSize={10.5} fontWeight={800} fill={paid ? '#15803d' : '#b45309'}>
          {paid ? `${data.outstanding[0]} → ${data.outstanding[1]}` : data.outstanding[0]}
        </text>
      </g>
    </svg>
    </div>
  );
}
