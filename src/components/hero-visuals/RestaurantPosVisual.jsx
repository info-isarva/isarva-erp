'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check, ChefHat, Clock } from 'lucide-react';

// Hero slide "Restaurant POS": a table orders, the kitchen ticket (KOT) prints and is cooked,
// the bill is paid and the table turns free again. Drawn in code, no frame.

const TICK_MS = 280;
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const GREEN = '#007a55';

const ORDERS = {
  IN: [
    {
      table: 4,
      kot: 57,
      time: '7:42 PM',
      items: [['2 × Paneer Tikka', '₹520'], ['1 × Butter Naan', '₹60'], ['2 × Mango Lassi', '₹180']],
      sub: '₹760',
      tax: ['GST 5%', '₹38'],
      total: '₹798',
      note: 'Split 2 × ₹399',
      paid: 'PAID · UPI',
    },
    {
      table: 2,
      kot: 58,
      time: '7:44 PM',
      items: [['1 × Veg Biryani', '₹280'], ['2 × Masala Chai', '₹80']],
      sub: '₹360',
      tax: ['GST 5%', '₹18'],
      total: '₹378',
      note: 'Dine-in · 2 guests',
      paid: 'PAID · CARD',
    },
  ],
  SA: [
    {
      table: 4,
      kot: 57,
      time: '7:42 PM',
      items: [['2 × Chicken Mandi', 'SAR 64'], ['1 × Hummus', 'SAR 14'], ['2 × Mint Lemonade', 'SAR 24']],
      sub: 'SAR 102',
      tax: ['VAT 15%', 'SAR 15.30'],
      total: 'SAR 117.30',
      note: 'Split 2 × SAR 58.65',
      paid: 'PAID · MADA',
    },
    {
      table: 2,
      kot: 58,
      time: '7:44 PM',
      items: [['1 × Lamb Kabsa', 'SAR 48'], ['2 × Karak Tea', 'SAR 8']],
      sub: 'SAR 56',
      tax: ['VAT 15%', 'SAR 8.40'],
      total: 'SAR 64.40',
      note: 'Dine-in · 2 guests',
      paid: 'PAID · CARD',
    },
  ],
};

// Floor plan: 2 columns × 3 rows of tables
const TABLE_W = 74;
const TABLE_H = 58;
const COLS = [34, 122];
const ROWS = [78, 152, 226];
const TABLES = [1, 2, 3, 4, 5, 6].map((n, i) => ({ n, x: COLS[i % 2], y: ROWS[Math.floor(i / 2)] }));
const BASE = { 1: 'busy', 2: 'busy', 3: 'free', 4: 'busy', 5: 'busy', 6: 'free' };

const LOOK = {
  free: { fill: '#ffffff', stroke: '#dbe4ea', text: '#0f172a', sub: '#059669', label: 'Free' },
  busy: { fill: '#ecfdf5', stroke: '#a7dcc5', text: '#065f46', sub: '#047857', label: 'Occupied' },
  ordering: { fill: '#eaf1fe', stroke: '#2563eb', text: '#1e3a8a', sub: '#2563eb', label: 'Ordering' },
  cooking: { fill: '#fff4e6', stroke: '#ea580c', text: '#7c2d12', sub: '#ea580c', label: 'Cooking' },
  billing: { fill: '#fef9e7', stroke: '#d97706', text: '#78350f', sub: '#b45309', label: 'Billing' },
};

// Panels on the right
const PX = 262;
const PW = 238;
const KOT_Y = 20;
const BILL_Y = 196;

function Table({ t, status, focus }) {
  const k = LOOK[status];
  const cx = t.x + TABLE_W / 2;
  return (
    <g>
      {/* chairs */}
      {[-14, 14].map((dx) => (
        <g key={dx}>
          <rect x={cx + dx - 8} y={t.y - 7} width={16} height={5} rx={2.5} fill="#cbd5e1" />
          <rect x={cx + dx - 8} y={t.y + TABLE_H + 2} width={16} height={5} rx={2.5} fill="#cbd5e1" />
        </g>
      ))}
      {focus && (
        <rect x={t.x - 5} y={t.y - 5} width={TABLE_W + 10} height={TABLE_H + 10} rx={18} fill={k.stroke} opacity={0.14} />
      )}
      <rect
        x={t.x}
        y={t.y}
        width={TABLE_W}
        height={TABLE_H}
        rx={14}
        fill={k.fill}
        stroke={k.stroke}
        strokeWidth={focus ? 1.8 : 1}
        filter="url(#rpv-soft)"
        style={{ transition: 'fill 0.35s ease, stroke 0.35s ease' }}
      />
      <text x={cx} y={t.y + 26} fontSize={15} fontWeight={800} fill={k.text} textAnchor="middle">
        T{t.n}
      </text>
      <text x={cx} y={t.y + 42} fontSize={9} fontWeight={700} fill={k.sub} textAnchor="middle">
        {k.label}
      </text>
    </g>
  );
}

export default function RestaurantPosVisual({ active = true, country = 'IN', label }) {
  const orders = ORDERS[country] || ORDERS.IN;
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [motionOk, setMotionOk] = useState(false);
  const [state, setState] = useState({ round: 0, step: 99 });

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
    setState((s) => (s.step >= 99 ? { round: s.round + 1, step: 0 } : s));
    const t = setInterval(() => {
      setState((s) => {
        if (s.step >= 99) return s;
        const n = orders[s.round % orders.length].items.length;
        if (s.step >= 2 * n + 10) return { round: s.round, step: 99 };
        return { round: s.round, step: s.step + 1 };
      });
    }, TICK_MS);
    return () => {
      clearInterval(t);
      setState((s) => ({ ...s, step: 99 })); // next visit starts the story fresh
    };
  }, [running, orders]);

  const order = orders[state.round % orders.length];
  const n = order.items.length;
  const step = state.step;

  // Timeline (in ticks)
  const T_KOT = 1; // thread reaches the kitchen
  const T_ITEMS = 2; // items print from here
  const T_READY = T_ITEMS + n; // items get ticked from here
  const T_BILL = T_READY + n; // thread reaches the bill
  const T_PAID = T_BILL + 4;
  const T_FREE = T_PAID + 1;

  const tableStatus = (num) => {
    if (num !== order.table) return BASE[num];
    if (step < T_KOT) return 'ordering';
    if (step < T_BILL) return 'cooking';
    if (step < T_FREE) return 'billing';
    return 'free';
  };
  const freeCount = TABLES.filter((t) => tableStatus(t.n) === 'free').length;

  const kotShown = step >= T_KOT;
  const itemShown = (i) => step >= T_ITEMS + i;
  const itemReady = (i) => step >= T_READY + i;
  const allReady = step >= T_READY + n - 1 + 1;
  const billRow = (i) => step >= T_BILL + 1 + i; // 0 sub, 1 tax, 2 total
  const paid = step >= T_PAID;

  const at = TABLES.find((t) => t.n === order.table);
  const fromX = at.x + TABLE_W;
  const fromY = at.y + TABLE_H / 2;
  const toKot = `M ${fromX} ${fromY} C ${fromX + 30} ${fromY}, ${PX - 30} ${KOT_Y + 40}, ${PX} ${KOT_Y + 40}`;
  const toBill = `M ${PX + PW / 2} ${KOT_Y + 158} V ${BILL_Y}`;
  const backToTable = `M ${PX} ${BILL_Y + 70} C ${PX - 30} ${BILL_Y + 70}, ${fromX + 30} ${fromY + 8}, ${fromX} ${fromY + 8}`;

  const draw = (on) => ({
    strokeDashoffset: on ? 0 : 100,
    transition: on ? `stroke-dashoffset 0.4s ${EASE}` : 'none',
  });
  const fade = (on, dy = 4) => ({
    opacity: on ? 1 : 0,
    transform: `translate(0px, ${on ? 0 : dy}px)`,
    transition: `opacity 0.25s ease, transform 0.3s ${EASE}`,
  });

  const itemY = (i) => KOT_Y + 68 + i * 22;
  const kotH = 158;

  return (
    <div ref={ref} className="absolute inset-0">
    {/* Wide layout: tablets (640–1023px) */}
    <svg
      viewBox="0 0 520 344"
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 w-full h-full hidden sm:block lg:hidden"
      role="img"
      aria-label={label || 'ISARVA Restaurant POS: a table order goes to the kitchen ticket, is billed and the table turns free'}
    >
      <defs>
        <filter id="rpv-soft" x="-15%" y="-20%" width="130%" height="160%">
          <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#0f3d2e" floodOpacity="0.08" />
        </filter>
        <filter id="rpv-paper" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="9" floodColor="#0f3d2e" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Floor plan */}
      <rect x={18} y={20} width={194} height={300} rx={18} fill="#ffffff" fillOpacity={0.55} stroke="#d5e6de" />
      <text x={34} y={46} fontSize={11.5} fontWeight={800} fill="#0f172a">Floor · Ground</text>
      <circle cx={158} cy={42} r={3.5} fill="#059669" />
      <text x={165} y={46} fontSize={9.5} fontWeight={700} fill="#047857">{freeCount} free</text>
      {TABLES.map((t) => (
        <Table key={t.n} t={t} status={tableStatus(t.n)} focus={t.n === order.table && step < 99} />
      ))}

      {/* Threads */}
      <path d={toKot} fill="none" stroke="#c9d7d1" strokeWidth={1.5} strokeDasharray="3 5" />
      <path d={toKot} fill="none" stroke={GREEN} strokeWidth={2.4} strokeLinecap="round" pathLength={100} strokeDasharray="100" style={draw(kotShown)} />
      <path d={toBill} fill="none" stroke="#c9d7d1" strokeWidth={1.5} strokeDasharray="3 5" />
      <path d={toBill} fill="none" stroke={GREEN} strokeWidth={2.4} strokeLinecap="round" pathLength={100} strokeDasharray="100" style={draw(step >= T_BILL)} />
      <path
        d={backToTable}
        fill="none"
        stroke="#059669"
        strokeWidth={1.8}
        strokeDasharray="4 4"
        style={{ opacity: step >= T_FREE ? 0.8 : 0, transition: 'opacity 0.35s ease' }}
      />

      {/* Kitchen ticket */}
      <g filter="url(#rpv-paper)">
        <rect x={PX} y={KOT_Y} width={PW} height={kotH} rx={12} fill="#fffdf8" />
      </g>
      <path d={`M ${PX} ${KOT_Y + 12} a 12 12 0 0 1 12 -12 h ${PW - 24} a 12 12 0 0 1 12 12 v 18 h -${PW} z`} fill="#1e293b" />
      <ChefHat x={PX + 12} y={KOT_Y + 8} width={15} height={15} color="#fbbf24" strokeWidth={2.2} />
      <text x={PX + 33} y={KOT_Y + 20} fontSize={10.5} fontWeight={800} fill="#ffffff" letterSpacing="0.6">
        KITCHEN · KOT #{order.kot}
      </text>
      <g style={fade(kotShown)}>
        <text x={PX + 14} y={KOT_Y + 47} fontSize={9.5} fontWeight={600} fill="#475569">
          Table {order.table} · Dine-in · {order.time}
        </text>
        <rect
          x={PX + PW - 74}
          y={KOT_Y + 37}
          width={62}
          height={16}
          rx={8}
          fill={allReady ? '#dcfce7' : '#ffedd5'}
          style={{ transition: 'fill 0.3s ease' }}
        />
        {allReady ? (
          <Check x={PX + PW - 68} y={KOT_Y + 40} width={10} height={10} color="#15803d" strokeWidth={3} />
        ) : (
          <Clock x={PX + PW - 68} y={KOT_Y + 40} width={10} height={10} color="#c2410c" strokeWidth={2.6} />
        )}
        <text x={PX + PW - 55} y={KOT_Y + 48} fontSize={8.5} fontWeight={800} fill={allReady ? '#15803d' : '#c2410c'}>
          {allReady ? 'Ready' : '12 min'}
        </text>
        <line x1={PX + 14} x2={PX + PW - 14} y1={KOT_Y + 57} y2={KOT_Y + 57} stroke="#e2e8f0" strokeDasharray="3 3" />
      </g>
      {order.items.map(([name], i) => (
        <g key={`${state.round}-${name}`} style={fade(itemShown(i))}>
          <rect
            x={PX + 14}
            y={itemY(i) - 10}
            width={13}
            height={13}
            rx={4}
            fill={itemReady(i) ? '#059669' : '#ffffff'}
            stroke={itemReady(i) ? '#059669' : '#cbd5e1'}
            style={{ transition: 'fill 0.25s ease, stroke 0.25s ease' }}
          />
          {itemReady(i) && <Check x={PX + 16} y={itemY(i) - 8} width={9} height={9} color="#ffffff" strokeWidth={3.4} />}
          <text
            x={PX + 35}
            y={itemY(i)}
            fontSize={11.5}
            fontWeight={700}
            fill={itemReady(i) ? '#94a3b8' : '#0f172a'}
            textDecoration={itemReady(i) ? 'line-through' : 'none'}
            style={{ transition: 'fill 0.25s ease' }}
          >
            {name}
          </text>
        </g>
      ))}

      {/* Bill */}
      <g filter="url(#rpv-paper)">
        <rect x={PX} y={BILL_Y} width={PW} height={126} rx={12} fill="#ffffff" stroke={paid ? '#059669' : '#e2e8f0'} strokeWidth={paid ? 1.6 : 1} />
      </g>
      <text x={PX + 14} y={BILL_Y + 22} fontSize={11.5} fontWeight={800} fill="#0f172a">
        Bill · Table {order.table}
      </text>
      <text x={PX + PW - 14} y={BILL_Y + 22} fontSize={9} fontWeight={600} fill="#64748b" textAnchor="end">
        {order.note}
      </text>
      {[['Subtotal', order.sub], order.tax].map(([l, r], i) => (
        <g key={l} style={fade(billRow(i))}>
          <text x={PX + 14} y={BILL_Y + 46 + i * 18} fontSize={10} fill="#475569">{l}</text>
          <text x={PX + PW - 14} y={BILL_Y + 46 + i * 18} fontSize={10} fontWeight={600} fill="#334155" textAnchor="end">{r}</text>
        </g>
      ))}
      <g style={fade(billRow(2))}>
        <line x1={PX + 14} x2={PX + PW - 14} y1={BILL_Y + 80} y2={BILL_Y + 80} stroke="#e2e8f0" />
        <text x={PX + 14} y={BILL_Y + 100} fontSize={14} fontWeight={800} fill="#0f172a">Total</text>
        <text x={PX + PW - 14} y={BILL_Y + 100} fontSize={14} fontWeight={800} fill="#0f172a" textAnchor="end">{order.total}</text>
      </g>
      <g style={{ opacity: paid ? 1 : 0, transition: 'opacity 0.3s ease' }}>
        <g transform={`rotate(-6 ${PX + PW / 2} ${BILL_Y + 70})`}>
          <rect x={PX + PW / 2 - 50} y={BILL_Y + 58} width={100} height={24} rx={5} fill="#ffffff" fillOpacity={0.9} stroke="#059669" strokeWidth={1.8} />
          <text x={PX + PW / 2} y={BILL_Y + 74} fontSize={11} fontWeight={800} fill="#059669" textAnchor="middle" letterSpacing="1.2">
            {order.paid}
          </text>
        </g>
      </g>
    </svg>

    {/* Compact layout: phones and laptops/desktops */}
    <svg
      viewBox="0 -6 360 384"
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 w-full h-full block sm:hidden lg:block"
      role="img"
      aria-label={label || 'ISARVA Restaurant POS: a table order goes to the kitchen ticket, is billed and the table turns free'}
    >
      <defs>
        <filter id="rpc-soft" x="-15%" y="-20%" width="130%" height="160%">
          <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#0f3d2e" floodOpacity="0.08" />
        </filter>
        <filter id="rpc-paper" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="9" floodColor="#0f3d2e" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Floor plan: 3 × 2 tables */}
      <rect x={10} y={6} width={340} height={144} rx={16} fill="#ffffff" fillOpacity={0.6} stroke="#d5e6de" />
      <text x={24} y={28} fontSize={11.5} fontWeight={800} fill="#0f172a">Floor · Ground</text>
      <circle cx={300} cy={24} r={3.5} fill="#059669" />
      <text x={308} y={28} fontSize={10} fontWeight={700} fill="#047857">{freeCount} free</text>
      {TABLES.map((t, i) => {
        const x = 26 + (i % 3) * 108;
        const y = 44 + Math.floor(i / 3) * 52;
        const k = LOOK[tableStatus(t.n)];
        const focus = t.n === order.table && step < 99;
        return (
          <g key={t.n}>
            {[-16, 16].map((dx) => (
              <g key={dx}>
                <rect x={x + 46 + dx - 8} y={y - 6} width={16} height={4} rx={2} fill="#cbd5e1" />
                <rect x={x + 46 + dx - 8} y={y + 42 + 2} width={16} height={4} rx={2} fill="#cbd5e1" />
              </g>
            ))}
            <rect
              x={x}
              y={y}
              width={92}
              height={42}
              rx={12}
              fill={k.fill}
              stroke={k.stroke}
              strokeWidth={focus ? 1.8 : 1}
              filter="url(#rpc-soft)"
              style={{ transition: 'fill 0.35s ease, stroke 0.35s ease' }}
            />
            <text x={x + 46} y={y + 19} fontSize={14} fontWeight={800} fill={k.text} textAnchor="middle">T{t.n}</text>
            <text x={x + 46} y={y + 33} fontSize={9.5} fontWeight={700} fill={k.sub} textAnchor="middle">{k.label}</text>
          </g>
        );
      })}

      {/* Threads */}
      {(() => {
        const i = order.table - 1;
        const tx = 26 + (i % 3) * 108 + 46;
        const ty = 44 + Math.floor(i / 3) * 52 + 42;
        const toKot = `M ${tx} ${ty} C ${tx} ${ty + 30}, 93 ${150}, 93 160`;
        const back = `M 267 160 C 267 150, ${tx + 8} ${ty + 30}, ${tx + 8} ${ty}`;
        return (
          <g>
            <path d={toKot} fill="none" stroke="#c9d7d1" strokeWidth={1.5} strokeDasharray="3 5" />
            <path d={toKot} fill="none" stroke={GREEN} strokeWidth={2.4} strokeLinecap="round" pathLength={100} strokeDasharray="100" style={draw(kotShown)} />
            <path d={back} fill="none" stroke="#059669" strokeWidth={1.8} strokeDasharray="4 4" style={{ opacity: step >= T_FREE ? 0.8 : 0, transition: 'opacity 0.35s ease' }} />
          </g>
        );
      })()}

      {/* Kitchen ticket */}
      <rect x={10} y={160} width={166} height={194} rx={12} fill="#fffdf8" filter="url(#rpc-paper)" />
      <path d="M 10 172 a 12 12 0 0 1 12 -12 h 142 a 12 12 0 0 1 12 12 v 18 h -166 z" fill="#1e293b" />
      <ChefHat x={20} y={168} width={14} height={14} color="#fbbf24" strokeWidth={2.2} />
      <text x={40} y={180} fontSize={10.5} fontWeight={800} fill="#ffffff" letterSpacing="0.5">KITCHEN · KOT #{order.kot}</text>
      <g style={fade(kotShown)}>
        <text x={20} y={206} fontSize={9.5} fontWeight={600} fill="#475569">Table {order.table} · {order.time}</text>
        <rect x={20} y={213} width={66} height={17} rx={8.5} fill={allReady ? '#dcfce7' : '#ffedd5'} style={{ transition: 'fill 0.3s ease' }} />
        {allReady ? (
          <Check x={27} y={217} width={10} height={10} color="#15803d" strokeWidth={3} />
        ) : (
          <Clock x={27} y={217} width={10} height={10} color="#c2410c" strokeWidth={2.6} />
        )}
        <text x={41} y={225} fontSize={9} fontWeight={800} fill={allReady ? '#15803d' : '#c2410c'}>{allReady ? 'Ready' : '12 min'}</text>
      </g>
      {order.items.map(([name], i) => {
        const y = 256 + i * 26;
        return (
          <g key={`${state.round}-c-${name}`} style={fade(itemShown(i))}>
            <rect
              x={20}
              y={y - 11}
              width={14}
              height={14}
              rx={4}
              fill={itemReady(i) ? '#059669' : '#ffffff'}
              stroke={itemReady(i) ? '#059669' : '#cbd5e1'}
              style={{ transition: 'fill 0.25s ease, stroke 0.25s ease' }}
            />
            {itemReady(i) && <Check x={22.5} y={y - 8.5} width={9} height={9} color="#ffffff" strokeWidth={3.4} />}
            <text
              x={40}
              y={y}
              fontSize={11}
              fontWeight={700}
              fill={itemReady(i) ? '#94a3b8' : '#0f172a'}
              textDecoration={itemReady(i) ? 'line-through' : 'none'}
              style={{ transition: 'fill 0.25s ease' }}
            >
              {name}
            </text>
          </g>
        );
      })}

      {/* Link kitchen → bill */}
      <circle cx={180} cy={256} r={4} fill={step >= T_BILL ? GREEN : '#c9d7d1'} style={{ transition: 'fill 0.3s ease' }} />

      {/* Bill */}
      <rect x={184} y={160} width={166} height={194} rx={12} fill="#ffffff" stroke={paid ? '#059669' : '#e2e8f0'} strokeWidth={paid ? 1.6 : 1} filter="url(#rpc-paper)" />
      <text x={196} y={184} fontSize={12} fontWeight={800} fill="#0f172a">Bill · Table {order.table}</text>
      <text x={196} y={199} fontSize={9} fontWeight={600} fill="#64748b">{order.note}</text>
      {[['Subtotal', order.sub], order.tax].map(([l, r], i) => (
        <g key={l} style={fade(billRow(i))}>
          <text x={196} y={226 + i * 19} fontSize={10.5} fill="#475569">{l}</text>
          <text x={338} y={226 + i * 19} fontSize={10.5} fontWeight={600} fill="#334155" textAnchor="end">{r}</text>
        </g>
      ))}
      <g style={fade(billRow(2))}>
        <line x1={196} x2={338} y1={258} y2={258} stroke="#e2e8f0" />
        <text x={196} y={280} fontSize={14} fontWeight={800} fill="#0f172a">Total</text>
        <text x={338} y={280} fontSize={14} fontWeight={800} fill="#0f172a" textAnchor="end">{order.total}</text>
      </g>
      <g style={{ opacity: paid ? 1 : 0, transition: 'opacity 0.3s ease' }}>
        <g transform="rotate(-6 267 318)">
          <rect x={215} y={305} width={104} height={26} rx={5} fill="#ffffff" stroke="#059669" strokeWidth={1.8} />
          <text x={267} y={322} fontSize={11} fontWeight={800} fill="#059669" textAnchor="middle" letterSpacing="1.2">{order.paid}</text>
        </g>
      </g>
    </svg>
    </div>
  );
}
