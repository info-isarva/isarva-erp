'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check, MapPin, MessageCircle } from 'lucide-react';

// Hero slide "HRMS": an employee punches in by face, today's attendance turns Present,
// and the month's payslip is built from it and shared. Drawn in code, no frame.

const TICK_MS = 300;
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const PURPLE = '#7c3aed';

const DATA = {
  IN: {
    name: 'Priya Sharma',
    initials: 'PS',
    today: 18,
    dayLabel: 'Fri, 18 Dec',
    office: 'Pune office · in range',
    weekend: [6], // Sunday (Mon = 0)
    leave: [9],
    earnings: [['Basic', '₹31,000'], ['HRA', '₹15,500'], ['Allowances', '₹15,500']],
    deductions: [['PF', '−₹1,800'], ['Prof. tax', '−₹200'], ['TDS', '−₹2,500']],
    net: '₹57,500',
  },
  SA: {
    name: 'Omar Al-Harbi',
    initials: 'OA',
    today: 17,
    dayLabel: 'Thu, 17 Dec',
    office: 'Riyadh office · in range',
    weekend: [4, 5], // Friday, Saturday
    leave: [9],
    earnings: [['Basic', 'SAR 9,000'], ['Housing', 'SAR 3,500'], ['Transport', 'SAR 1,500']],
    deductions: [['GOSI', '−SAR 1,365']],
    net: 'SAR 12,635',
  },
};

const FIRST_DOW = 1; // 1 Dec 2026 is a Tuesday (Mon = 0)
const WEEK = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

// Phone
const PH = { x: 22, y: 20, w: 146, h: 304 };
const FACE = { x: PH.x + PH.w / 2, y: 140 };

// Right side
const RX = 190;
const RW = 310;
const CELL_W = 36;
const CELL_H = 16;
const GAP = 4.6;

export default function HrmsVisual({ active = true, country = 'IN', label }) {
  const d = DATA[country] || DATA.IN;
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
  const scanning = step >= 1 && step < 4;
  const punched = step >= 4;
  const marked = step >= 5;
  const slip = step >= 7;
  const slipRow = (i) => step >= 8 + i;
  const netShown = step >= 11;
  const shared = step >= 12;

  const dow = (day) => (FIRST_DOW + day - 1) % 7;
  const isOff = (day) => d.weekend.includes(dow(day));
  let presentBefore = 0;
  for (let day = 1; day < d.today; day += 1) if (!isOff(day) && !d.leave.includes(day)) presentBefore += 1;
  const present = presentBefore + (marked ? 1 : 0);

  const fade = (on, dy = 5) => ({
    opacity: on ? 1 : 0,
    transform: `translate(0px, ${on ? 0 : dy}px)`,
    transition: `opacity 0.3s ease, transform 0.35s ${EASE}`,
  });

  const cell = (day) => {
    const idx = FIRST_DOW + day - 1;
    return { x: RX + 16 + (idx % 7) * (CELL_W + GAP), y: 66 + Math.floor(idx / 7) * (CELL_H + GAP) };
  };
  const look = (day) => {
    if (day === d.today) return marked ? { fill: '#16a34a', text: '#ffffff', stroke: '#16a34a' } : { fill: '#ffffff', text: PURPLE, stroke: PURPLE };
    if (day > d.today) return { fill: '#ffffff', text: '#cbd5e1', stroke: '#eef2f6' };
    if (isOff(day)) return { fill: '#f1f5f9', text: '#94a3b8', stroke: '#f1f5f9' };
    if (d.leave.includes(day)) return { fill: '#fef3c7', text: '#b45309', stroke: '#fde68a' };
    return { fill: '#dcfce7', text: '#15803d', stroke: '#dcfce7' };
  };

  const SLIP_Y = 184;

  return (
    <div ref={ref} className="absolute inset-0">
    {/* Wide layout: tablets (640–1023px) */}
    <svg
      viewBox="0 0 520 344"
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 w-full h-full hidden sm:block lg:hidden"
      role="img"
      aria-label={label || 'ISARVA HRMS: an employee punches in by face, attendance is marked and the payslip is generated and shared'}
    >
      <defs>
        <filter id="hrv-card" x="-12%" y="-15%" width="124%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#2e1065" floodOpacity="0.10" />
        </filter>
        <filter id="hrv-phone" x="-20%" y="-10%" width="140%" height="125%">
          <feDropShadow dx="0" dy="10" stdDeviation="11" floodColor="#2e1065" floodOpacity="0.2" />
        </filter>
        <clipPath id="hrv-face">
          <circle cx={FACE.x} cy={FACE.y} r={30} />
        </clipPath>
      </defs>

      {/* Phone */}
      <rect x={PH.x} y={PH.y} width={PH.w} height={PH.h} rx={24} fill="#1e1b2e" filter="url(#hrv-phone)" />
      <rect x={PH.x + 7} y={PH.y + 7} width={PH.w - 14} height={PH.h - 14} rx={18} fill="#ffffff" />
      <rect x={FACE.x - 18} y={PH.y + 12} width={36} height={6} rx={3} fill="#1e1b2e" />
      <text x={PH.x + 20} y={PH.y + 38} fontSize={8} fontWeight={700} fill="#64748b">{d.dayLabel}</text>
      <text x={PH.x + PH.w - 20} y={PH.y + 38} fontSize={8} fontWeight={700} fill="#64748b" textAnchor="end">9:02 AM</text>
      <text x={FACE.x} y={PH.y + 62} fontSize={10.5} fontWeight={800} fill={PURPLE} textAnchor="middle">ISARVA HRMS</text>

      {/* Face scan */}
      <circle
        cx={FACE.x}
        cy={FACE.y}
        r={38}
        fill="none"
        stroke={punched ? '#16a34a' : PURPLE}
        strokeWidth={2.4}
        strokeDasharray={punched ? 'none' : '10 7'}
        style={{ transition: 'stroke 0.3s ease' }}
      >
        {scanning && motionOk && (
          <animateTransform attributeName="transform" type="rotate" from={`0 ${FACE.x} ${FACE.y}`} to={`360 ${FACE.x} ${FACE.y}`} dur="1.6s" repeatCount="indefinite" />
        )}
      </circle>
      <circle cx={FACE.x} cy={FACE.y} r={30} fill="#ede9fe" />
      <text x={FACE.x} y={FACE.y + 7} fontSize={20} fontWeight={800} fill={PURPLE} textAnchor="middle">{d.initials}</text>
      {scanning && (
        <g clipPath="url(#hrv-face)">
          <rect x={FACE.x - 30} y={FACE.y - 30} width={60} height={3} fill="#a78bfa" opacity={0.9}>
            {motionOk && <animate attributeName="y" values={`${FACE.y - 30};${FACE.y + 27};${FACE.y - 30}`} dur="0.9s" repeatCount="indefinite" />}
          </rect>
        </g>
      )}
      <g style={{ opacity: punched ? 1 : 0, transition: 'opacity 0.3s ease' }}>
        <circle cx={FACE.x + 27} cy={FACE.y + 27} r={10} fill="#16a34a" stroke="#ffffff" strokeWidth={2} />
        <Check x={FACE.x + 21.5} y={FACE.y + 21.5} width={11} height={11} color="#ffffff" strokeWidth={3.4} />
      </g>

      <text x={FACE.x} y={204} fontSize={12} fontWeight={800} fill="#0f172a" textAnchor="middle">{d.name}</text>
      <text x={FACE.x} y={220} fontSize={9} fontWeight={700} fill={punched ? '#16a34a' : scanning ? PURPLE : '#64748b'} textAnchor="middle">
        {punched ? 'Punched in · 9:02 AM' : scanning ? 'Scanning face…' : 'Look at the camera'}
      </text>
      <rect x={PH.x + 18} y={230} width={PH.w - 36} height={18} rx={9} fill="#f5f3ff" />
      <MapPin x={PH.x + 25} y={234} width={10} height={10} color={PURPLE} strokeWidth={2.4} />
      <text x={PH.x + 38} y={242} fontSize={8} fontWeight={600} fill="#5b21b6">{d.office}</text>
      <rect
        x={PH.x + 18}
        y={266}
        width={PH.w - 36}
        height={28}
        rx={14}
        fill={punched ? '#16a34a' : PURPLE}
        style={{ transition: 'fill 0.3s ease' }}
      />
      <text x={FACE.x} y={284} fontSize={10.5} fontWeight={800} fill="#ffffff" textAnchor="middle">
        {punched ? 'Punched in ✓' : 'Punch In'}
      </text>

      {/* Attendance calendar */}
      <rect x={RX} y={20} width={RW} height={152} rx={14} fill="#ffffff" filter="url(#hrv-card)" />
      <text x={RX + 16} y={40} fontSize={11.5} fontWeight={800} fill="#0f172a">Attendance · December</text>
      <text x={RX + RW - 16} y={40} fontSize={9.5} fontWeight={800} fill="#15803d" textAnchor="end">
        Present {present}
      </text>
      {WEEK.map((w, i) => (
        <text key={i} x={RX + 16 + i * (CELL_W + GAP) + CELL_W / 2} y={58} fontSize={8} fontWeight={700} fill="#94a3b8" textAnchor="middle">
          {w}
        </text>
      ))}
      {Array.from({ length: 31 }, (_, k) => k + 1).map((day) => {
        const p = cell(day);
        const k = look(day);
        return (
          <g key={day}>
            <rect
              x={p.x}
              y={p.y}
              width={CELL_W}
              height={CELL_H}
              rx={5}
              fill={k.fill}
              stroke={k.stroke}
              strokeWidth={day === d.today ? 1.6 : 1}
              style={{ transition: 'fill 0.35s ease, stroke 0.35s ease' }}
            />
            <text x={p.x + CELL_W / 2} y={p.y + 11.2} fontSize={8} fontWeight={700} fill={k.text} textAnchor="middle" style={{ transition: 'fill 0.35s ease' }}>
              {day}
            </text>
          </g>
        );
      })}

      {/* Thread from attendance to payslip */}
      <line x1={RX + RW / 2} x2={RX + RW / 2} y1={172} y2={SLIP_Y} stroke={PURPLE} strokeWidth={2} style={{ opacity: slip ? 0.7 : 0, transition: 'opacity 0.3s ease' }} />

      {/* Payslip */}
      <g style={fade(slip, 8)}>
        <rect x={RX} y={SLIP_Y} width={RW} height={140} rx={14} fill="#ffffff" stroke={shared ? '#16a34a' : '#ffffff'} strokeWidth={1.6} filter="url(#hrv-card)" />
        <rect x={RX} y={SLIP_Y} width={RW} height={5} rx={2.5} fill={PURPLE} />
        <text x={RX + 16} y={SLIP_Y + 24} fontSize={11.5} fontWeight={800} fill="#0f172a">Payslip · December</text>
        <text x={RX + RW - 16} y={SLIP_Y + 24} fontSize={8.5} fontWeight={600} fill="#64748b" textAnchor="end">
          {present} days present
        </text>
        <text x={RX + 16} y={SLIP_Y + 42} fontSize={8} fontWeight={700} fill="#94a3b8" letterSpacing="0.6">EARNINGS</text>
        <text x={RX + 170} y={SLIP_Y + 42} fontSize={8} fontWeight={700} fill="#94a3b8" letterSpacing="0.6">DEDUCTIONS</text>
        {[0, 1, 2].map((i) => (
          <g key={i} style={fade(slipRow(i), 3)}>
            {d.earnings[i] && (
              <>
                <text x={RX + 16} y={SLIP_Y + 58 + i * 15} fontSize={9} fill="#475569">{d.earnings[i][0]}</text>
                <text x={RX + 150} y={SLIP_Y + 58 + i * 15} fontSize={9} fontWeight={600} fill="#334155" textAnchor="end">{d.earnings[i][1]}</text>
              </>
            )}
            {d.deductions[i] && (
              <>
                <text x={RX + 170} y={SLIP_Y + 58 + i * 15} fontSize={9} fill="#475569">{d.deductions[i][0]}</text>
                <text x={RX + RW - 16} y={SLIP_Y + 58 + i * 15} fontSize={9} fontWeight={600} fill="#b91c1c" textAnchor="end">{d.deductions[i][1]}</text>
              </>
            )}
          </g>
        ))}
        <g style={fade(netShown, 3)}>
          <line x1={RX + 16} x2={RX + RW - 16} y1={SLIP_Y + 98} y2={SLIP_Y + 98} stroke="#ede9fe" />
          <text x={RX + 16} y={SLIP_Y + 122} fontSize={10} fontWeight={700} fill="#5b21b6">Net pay</text>
          <text x={RX + 70} y={SLIP_Y + 123} fontSize={16} fontWeight={800} fill="#0f172a">{d.net}</text>
        </g>
        <g style={fade(shared, 3)}>
          <rect x={RX + RW - 120} y={SLIP_Y + 108} width={104} height={20} rx={10} fill="#dcfce7" />
          <MessageCircle x={RX + RW - 112} y={SLIP_Y + 113} width={10} height={10} color="#15803d" strokeWidth={2.4} />
          <text x={RX + RW - 99} y={SLIP_Y + 121.5} fontSize={8} fontWeight={800} fill="#15803d">Sent on WhatsApp</text>
        </g>
      </g>
    </svg>

    {/* Compact layout: phones and laptops/desktops */}
    <svg
      viewBox="0 -6 360 384"
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 w-full h-full block sm:hidden lg:block"
      role="img"
      aria-label={label || 'ISARVA HRMS: an employee punches in by face, attendance is marked and the payslip is generated and shared'}
    >
      <defs>
        <filter id="hrc-card" x="-12%" y="-15%" width="124%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#2e1065" floodOpacity="0.10" />
        </filter>
        <filter id="hrc-phone" x="-25%" y="-10%" width="150%" height="125%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#2e1065" floodOpacity="0.16" />
        </filter>
        <clipPath id="hrc-face">
          <circle cx={68} cy={122} r={25} />
        </clipPath>
      </defs>

      {/* Phone */}
      <rect x={8} y={8} width={120} height={290} rx={22} fill="#1e1b2e" filter="url(#hrc-phone)" />
      <rect x={14} y={14} width={108} height={278} rx={17} fill="#ffffff" />
      <rect x={52} y={19} width={32} height={5} rx={2.5} fill="#1e1b2e" />
      <text x={22} y={42} fontSize={8.5} fontWeight={700} fill="#64748b">{d.dayLabel}</text>
      <text x={114} y={42} fontSize={8.5} fontWeight={700} fill="#64748b" textAnchor="end">9:02</text>
      <text x={68} y={68} fontSize={10.5} fontWeight={800} fill={PURPLE} textAnchor="middle">ISARVA HRMS</text>
      <circle cx={68} cy={122} r={33} fill="none" stroke={punched ? '#16a34a' : PURPLE} strokeWidth={2.4} strokeDasharray={punched ? 'none' : '9 6'} style={{ transition: 'stroke 0.3s ease' }}>
        {scanning && motionOk && <animateTransform attributeName="transform" type="rotate" from="0 68 122" to="360 68 122" dur="1.6s" repeatCount="indefinite" />}
      </circle>
      <circle cx={68} cy={122} r={25} fill="#ede9fe" />
      <text x={68} y={128} fontSize={17} fontWeight={800} fill={PURPLE} textAnchor="middle">{d.initials}</text>
      {scanning && (
        <g clipPath="url(#hrc-face)">
          <rect x={43} y={97} width={50} height={3} fill="#a78bfa" opacity={0.9}>
            {motionOk && <animate attributeName="y" values="97;144;97" dur="0.9s" repeatCount="indefinite" />}
          </rect>
        </g>
      )}
      <g style={{ opacity: punched ? 1 : 0, transition: 'opacity 0.3s ease' }}>
        <circle cx={91} cy={145} r={9} fill="#16a34a" stroke="#ffffff" strokeWidth={2} />
        <Check x={86} y={140} width={10} height={10} color="#ffffff" strokeWidth={3.4} />
      </g>
      <text x={68} y={184} fontSize={11.5} fontWeight={800} fill="#0f172a" textAnchor="middle">{d.name}</text>
      <text x={68} y={200} fontSize={9} fontWeight={700} fill={punched ? '#16a34a' : scanning ? PURPLE : '#64748b'} textAnchor="middle">
        {punched ? 'Punched in · 9:02' : scanning ? 'Scanning face…' : 'Look at the camera'}
      </text>
      <rect x={22} y={212} width={92} height={20} rx={10} fill="#f5f3ff" />
      <MapPin x={30} y={217} width={10} height={10} color={PURPLE} strokeWidth={2.4} />
      <text x={43} y={225.5} fontSize={8.5} fontWeight={600} fill="#5b21b6">{d.office.split(' · ')[0]}</text>
      <rect x={22} y={248} width={92} height={30} rx={15} fill={punched ? '#16a34a' : PURPLE} style={{ transition: 'fill 0.3s ease' }} />
      <text x={68} y={267} fontSize={10.5} fontWeight={800} fill="#ffffff" textAnchor="middle">{punched ? 'Punched in ✓' : 'Punch In'}</text>

      {/* Attendance */}
      <rect x={138} y={8} width={214} height={150} rx={14} fill="#ffffff" filter="url(#hrc-card)" />
      <text x={150} y={28} fontSize={11} fontWeight={800} fill="#0f172a">Attendance · Dec</text>
      <text x={340} y={28} fontSize={10} fontWeight={800} fill="#15803d" textAnchor="end">Present {present}</text>
      {WEEK.map((w, i) => (
        <text key={i} x={148 + i * 28.33 + 12} y={45} fontSize={8} fontWeight={700} fill="#94a3b8" textAnchor="middle">{w}</text>
      ))}
      {Array.from({ length: 31 }, (_, k) => k + 1).map((day) => {
        const idx = FIRST_DOW + day - 1;
        const x = 148 + (idx % 7) * 28.33;
        const y = 51 + Math.floor(idx / 7) * 21;
        const k = look(day);
        return (
          <g key={day}>
            <rect x={x} y={y} width={24} height={17} rx={5} fill={k.fill} stroke={k.stroke} strokeWidth={day === d.today ? 1.6 : 1} style={{ transition: 'fill 0.35s ease, stroke 0.35s ease' }} />
            <text x={x + 12} y={y + 12} fontSize={8.5} fontWeight={700} fill={k.text} textAnchor="middle" style={{ transition: 'fill 0.35s ease' }}>{day}</text>
          </g>
        );
      })}

      <line x1={245} x2={245} y1={158} y2={166} stroke={PURPLE} strokeWidth={2} style={{ opacity: slip ? 0.7 : 0, transition: 'opacity 0.3s ease' }} />

      {/* Payslip */}
      <g style={fade(slip, 8)}>
        <rect x={138} y={166} width={214} height={186} rx={14} fill="#ffffff" stroke={shared ? '#16a34a' : '#ffffff'} strokeWidth={1.6} filter="url(#hrc-card)" />
        <rect x={138} y={166} width={214} height={5} rx={2.5} fill={PURPLE} />
        <text x={150} y={192} fontSize={11.5} fontWeight={800} fill="#0f172a">Payslip · Dec</text>
        <g style={{ opacity: shared ? 0 : 1, transition: 'opacity 0.3s ease' }}>
          <text x={340} y={192} fontSize={9} fontWeight={600} fill="#64748b" textAnchor="end">{present} days</text>
        </g>
        <g style={{ opacity: shared ? 1 : 0, transition: 'opacity 0.3s ease' }}>
          <rect x={262} y={179} width={80} height={18} rx={9} fill="#dcfce7" />
          <MessageCircle x={268} y={183} width={10} height={10} color="#15803d" strokeWidth={2.4} />
          <text x={281} y={191.5} fontSize={8.5} fontWeight={800} fill="#15803d">WhatsApp ✓</text>
        </g>
        {[...d.earnings.map((e) => [...e, false]), ...d.deductions.map((e) => [...e, true])].map(([l, v, ded], i) => (
          <g key={l} style={fade(slipRow(Math.min(2, Math.floor(i / 2))), 3)}>
            <text x={150} y={218 + i * 15 + (ded ? 6 : 0)} fontSize={9.5} fill="#475569">{l}</text>
            <text x={340} y={218 + i * 15 + (ded ? 6 : 0)} fontSize={9.5} fontWeight={600} fill={ded ? '#b91c1c' : '#334155'} textAnchor="end">{v}</text>
          </g>
        ))}
        <g style={fade(netShown, 3)}>
          <line x1={150} x2={340} y1={314} y2={314} stroke="#ede9fe" />
          <text x={150} y={338} fontSize={10.5} fontWeight={700} fill="#5b21b6">Net pay</text>
          <text x={340} y={339} fontSize={16} fontWeight={800} fill="#0f172a" textAnchor="end">{d.net}</text>
        </g>
      </g>
    </svg>
    </div>
  );
}
