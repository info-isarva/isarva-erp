'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, Phone, FileText, Trophy, Check } from 'lucide-react';

// Hero slide "CRM": a WhatsApp enquiry becomes a lead, and that one card moves
// New → Contacted → Proposal → Won, updating the month's won total. Drawn in code, no frame.

const TICK_MS = 300;
const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';
const ORANGE = '#ea580c';
const WA = '#16a34a';

const DATA = {
  IN: {
    from: 'Arjun Mehta · Spice Route Cafés',
    msg: 'Hi, we need billing + POS for our 6 outlets. Can you share pricing?',
    lead: 'Spice Route Cafés',
    leadSub: '6 outlets · Billing + POS',
    chips: ['via WhatsApp', 'Follow-up · Tue 11 AM', 'Quote sent ₹2,40,000', 'Won ✓ ₹2,40,000'],
    won: ['₹18.6 L', '₹21.0 L'],
    quote: 'QT-0912 → Invoice ready',
    ghosts: [
      [['Metro Mart', '₹85,000'], ['Kumar Textiles', '₹1.2 L']],
      [['Sai Pharma', '₹64,000']],
      [['Royal Bakers', '₹1.5 L'], ['Ocean Foods', '₹3.1 L']],
      [['Green Mart', '₹2.2 L']],
    ],
  },
  SA: {
    from: 'Mohammed Al-Qahtani · Al Bustan',
    msg: 'Hello, we need POS + billing for our 6 restaurants. Can you share pricing?',
    lead: 'Al Bustan Restaurants',
    leadSub: '6 outlets · POS + Billing',
    chips: ['via WhatsApp', 'Follow-up · Tue 11 AM', 'Quote sent SAR 24,000', 'Won ✓ SAR 24,000'],
    won: ['SAR 186K', 'SAR 210K'],
    quote: 'QT-0912 → Invoice ready',
    ghosts: [
      [['Al Safa Market', 'SAR 9,000'], ['Najd Textiles', 'SAR 12,500']],
      [['Dar Pharmacy', 'SAR 7,000']],
      [['Riyadh Bakers', 'SAR 16,000'], ['Gulf Foods', 'SAR 31,000']],
      [['Al Faisal Supplies', 'SAR 22,000']],
    ],
  },
};

const STAGES = [
  { name: 'New', color: '#2563eb', icon: MessageCircle },
  { name: 'Contacted', color: '#7c3aed', icon: Phone },
  { name: 'Proposal', color: ORANGE, icon: FileText },
  { name: 'Won', color: WA, icon: Trophy },
];

const COL_X = [16, 141, 266, 391];
const COL_W = 113;
const COL_Y = 116;
const CARD_W = COL_W - 10;
const SLOT_Y = COL_Y + 30;
const CARD_H = 56;
const GHOST_H = 36;

export default function CrmVisual({ active = true, country = 'IN', label }) {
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
  const typing = step < 2;
  const msgShown = step >= 2;
  const cardShown = step >= 3;
  const stage = step >= 11 ? 3 : step >= 8 ? 2 : step >= 5 ? 1 : 0;
  const won = stage === 3;

  const fade = (on, dy = 5) => ({
    opacity: on ? 1 : 0,
    transform: `translate(0px, ${on ? 0 : dy}px)`,
    transition: `opacity 0.3s ease, transform 0.35s ${EASE}`,
  });

  const st = STAGES[stage];
  const ChipIcon = st.icon;

  return (
    <div ref={ref} className="absolute inset-0">
    {/* Wide layout: tablets (640–1023px) */}
    <svg
      viewBox="0 0 520 344"
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 w-full h-full hidden sm:block lg:hidden"
      role="img"
      aria-label={label || 'ISARVA CRM: a WhatsApp enquiry becomes a lead and moves through the sales pipeline to a won deal'}
    >
      <defs>
        <filter id="crv-card" x="-12%" y="-15%" width="124%" height="145%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#431407" floodOpacity="0.10" />
        </filter>
        <filter id="crv-lift" x="-15%" y="-20%" width="130%" height="170%">
          <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#431407" floodOpacity="0.22" />
        </filter>
      </defs>

      {/* WhatsApp enquiry */}
      <rect x={16} y={14} width={262} height={90} rx={14} fill="#ffffff" filter="url(#crv-card)" />
      <circle cx={36} cy={34} r={10} fill={WA} />
      <MessageCircle x={30} y={28} width={12} height={12} color="#ffffff" strokeWidth={2.4} />
      <text x={52} y={31} fontSize={8} fontWeight={700} fill={WA}>New enquiry · WhatsApp</text>
      <text x={52} y={42} fontSize={8.5} fontWeight={700} fill="#0f172a">{d.from}</text>
      <rect x={28} y={52} width={238} height={42} rx={10} fill="#ecfdf3" />
      {typing ? (
        [0, 1, 2].map((i) => (
          <circle key={i} cx={44 + i * 10} cy={73} r={3} fill="#86efac">
            {motionOk && <animate attributeName="opacity" values="0.3;1;0.3" dur="0.9s" begin={`${i * 0.15}s`} repeatCount="indefinite" />}
          </circle>
        ))
      ) : (
        <g style={fade(msgShown, 3)}>
          {(() => {
            const words = d.msg.split(' ');
            const lines = [''];
            words.forEach((w) => {
              const cur = lines[lines.length - 1];
              if ((cur + ' ' + w).trim().length > 46) lines.push(w);
              else lines[lines.length - 1] = (cur + ' ' + w).trim();
            });
            return lines.slice(0, 2).map((ln, i) => (
              <text key={i} x={38} y={69 + i * 13} fontSize={9} fill="#14532d">{ln}</text>
            ));
          })()}
        </g>
      )}

      {/* Won this month */}
      <rect x={292} y={14} width={212} height={90} rx={14} fill="#ffffff" stroke={won ? WA : '#ffffff'} strokeWidth={1.6} filter="url(#crv-card)" style={{ transition: 'stroke 0.3s ease' }} />
      <text x={308} y={36} fontSize={9} fontWeight={600} fill="#64748b">Won this month</text>
      <text x={308} y={60} fontSize={19} fontWeight={800} fill="#0f172a">{won ? d.won[1] : d.won[0]}</text>
      <g style={{ opacity: won ? 1 : 0, transition: 'opacity 0.3s ease' }}>
        <text x={488} y={60} fontSize={10} fontWeight={800} fill={WA} textAnchor="end">▲</text>
      </g>
      <g style={fade(won, 4)}>
        <rect x={306} y={72} width={184} height={20} rx={10} fill="#fff7ed" />
        <FileText x={314} y={77} width={10} height={10} color={ORANGE} strokeWidth={2.4} />
        <text x={328} y={85.5} fontSize={8.5} fontWeight={700} fill="#9a3412">{d.quote}</text>
      </g>

      {/* Pipeline columns */}
      {STAGES.map((s, i) => {
        const ghosts = d.ghosts[i];
        const here = cardShown && stage === i;
        const next = cardShown && stage + 1 === i;
        return (
          <g key={s.name}>
            <rect x={COL_X[i]} y={COL_Y} width={COL_W} height={214} rx={12} fill="#ffffff" fillOpacity={0.55} stroke="#eadfd6" />
            <circle cx={COL_X[i] + 12} cy={COL_Y + 15} r={3.5} fill={s.color} />
            <text x={COL_X[i] + 20} y={COL_Y + 18.5} fontSize={9.5} fontWeight={800} fill="#0f172a">{s.name}</text>
            <text x={COL_X[i] + COL_W - 10} y={COL_Y + 18.5} fontSize={8.5} fontWeight={700} fill="#94a3b8" textAnchor="end">
              {ghosts.length + (here ? 1 : 0)}
            </text>
            {/* where the lead will land next */}
            <rect
              x={COL_X[i] + 5}
              y={SLOT_Y}
              width={CARD_W}
              height={CARD_H}
              rx={10}
              fill="none"
              stroke={s.color}
              strokeOpacity={0.45}
              strokeDasharray="4 4"
              style={{ opacity: next ? 1 : 0, transition: 'opacity 0.3s ease' }}
            />
            {ghosts.map(([name, val], g) => {
              const y = SLOT_Y + CARD_H + 8 + g * (GHOST_H + 7);
              return (
                <g key={name}>
                  <rect x={COL_X[i] + 5} y={y} width={CARD_W} height={GHOST_H} rx={9} fill="#ffffff" stroke="#eef2f6" />
                  <text x={COL_X[i] + 13} y={y + 15} fontSize={8.5} fontWeight={700} fill="#334155">{name}</text>
                  <text x={COL_X[i] + 13} y={y + 27} fontSize={8} fontWeight={600} fill="#94a3b8">{val}</text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* The lead that moves */}
      <g
        style={{
          opacity: cardShown ? 1 : 0,
          transform: `translate(${COL_X[cardShown ? stage : 0] + 5}px, ${SLOT_Y}px)`,
          // Fade out first, then jump back to New unseen.
          transition: cardShown ? `transform 0.6s ${EASE}, opacity 0.3s ease` : 'opacity 0.2s ease, transform 0s linear 0.25s',
        }}
      >
        <rect x={0} y={0} width={CARD_W} height={CARD_H} rx={10} fill="#ffffff" stroke={st.color} strokeWidth={1.8} filter="url(#crv-lift)" style={{ transition: 'stroke 0.3s ease' }} />
        <text x={8} y={15} fontSize={9} fontWeight={800} fill="#0f172a">{d.lead.length > 20 ? `${d.lead.slice(0, 19)}…` : d.lead}</text>
        <text x={8} y={26} fontSize={7.5} fontWeight={600} fill="#64748b">{d.leadSub}</text>
        <rect x={6} y={33} width={CARD_W - 12} height={16} rx={8} fill={won ? '#dcfce7' : '#f8fafc'} style={{ transition: 'fill 0.3s ease' }} />
        {won ? (
          <Check x={11} y={37} width={8} height={8} color={WA} strokeWidth={3.4} />
        ) : (
          <ChipIcon x={11} y={37} width={8} height={8} color={st.color} strokeWidth={2.6} />
        )}
        <text x={22} y={44.2} fontSize={6.8} fontWeight={800} fill={won ? '#15803d' : '#334155'}>
          {d.chips[stage]}
        </text>
      </g>
    </svg>

    {/* Compact layout: phones and laptops/desktops */}
    <svg
      viewBox="0 -6 360 384"
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 w-full h-full block sm:hidden lg:block"
      role="img"
      aria-label={label || 'ISARVA CRM: a WhatsApp enquiry becomes a lead and moves through the sales pipeline to a won deal'}
    >
      <defs>
        <filter id="crc-card" x="-12%" y="-15%" width="124%" height="150%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#431407" floodOpacity="0.10" />
        </filter>
        <filter id="crc-lift" x="-15%" y="-25%" width="130%" height="180%">
          <feDropShadow dx="0" dy="9" stdDeviation="8" floodColor="#431407" floodOpacity="0.22" />
        </filter>
      </defs>

      {/* WhatsApp enquiry */}
      <rect x={10} y={6} width={340} height={76} rx={14} fill="#ffffff" filter="url(#crc-card)" />
      <circle cx={30} cy={26} r={10} fill={WA} />
      <MessageCircle x={24} y={20} width={12} height={12} color="#ffffff" strokeWidth={2.4} />
      <text x={46} y={23} fontSize={8.5} fontWeight={700} fill={WA}>New enquiry · WhatsApp</text>
      <text x={46} y={35} fontSize={9.5} fontWeight={700} fill="#0f172a">{d.from}</text>
      <rect x={20} y={44} width={320} height={32} rx={9} fill="#ecfdf3" />
      {typing ? (
        [0, 1, 2].map((i) => (
          <circle key={i} cx={36 + i * 10} cy={60} r={3} fill="#86efac">
            {motionOk && <animate attributeName="opacity" values="0.3;1;0.3" dur="0.9s" begin={`${i * 0.15}s`} repeatCount="indefinite" />}
          </circle>
        ))
      ) : (
        <g style={fade(msgShown, 3)}>
          {(() => {
            const words = d.msg.split(' ');
            const lines = [''];
            words.forEach((w) => {
              const cur = lines[lines.length - 1];
              if ((cur + ' ' + w).trim().length > 58) lines.push(w);
              else lines[lines.length - 1] = (cur + ' ' + w).trim();
            });
            return lines.slice(0, 2).map((ln, i) => (
              <text key={i} x={28} y={57 + i * 12} fontSize={9.5} fill="#14532d">{ln}</text>
            ));
          })()}
        </g>
      )}

      {/* Won this month */}
      <rect x={10} y={90} width={340} height={38} rx={12} fill="#ffffff" stroke={won ? WA : '#ffffff'} strokeWidth={1.6} filter="url(#crc-card)" style={{ transition: 'stroke 0.3s ease' }} />
      <text x={22} y={105} fontSize={8.5} fontWeight={600} fill="#64748b">Won this month</text>
      <text x={22} y={121} fontSize={14} fontWeight={800} fill="#0f172a">
        {won ? d.won[1] : d.won[0]}
        {won ? ' ▲' : ''}
      </text>
      <g style={fade(won, 3)}>
        <rect x={188} y={100} width={152} height={18} rx={9} fill="#fff7ed" />
        <FileText x={195} y={104} width={10} height={10} color={ORANGE} strokeWidth={2.4} />
        <text x={209} y={112.5} fontSize={8.5} fontWeight={700} fill="#9a3412">{d.quote}</text>
      </g>

      {/* Pipeline as a 2 × 2 board */}
      {STAGES.map((s, i) => {
        const bx = i % 2 === 0 ? 10 : 184;
        const by = i < 2 ? 136 : 248;
        const ghost = d.ghosts[i][0];
        const here = cardShown && stage === i;
        const next = cardShown && stage + 1 === i;
        return (
          <g key={s.name}>
            <rect x={bx} y={by} width={166} height={106} rx={12} fill="#ffffff" fillOpacity={0.6} stroke="#eadfd6" />
            <circle cx={bx + 13} cy={by + 14} r={3.5} fill={s.color} />
            <text x={bx + 22} y={by + 18} fontSize={10} fontWeight={800} fill="#0f172a">{s.name}</text>
            <text x={bx + 154} y={by + 18} fontSize={9} fontWeight={700} fill="#94a3b8" textAnchor="end">{d.ghosts[i].length + (here ? 1 : 0)}</text>
            <rect
              x={bx + 8}
              y={by + 26}
              width={150}
              height={46}
              rx={10}
              fill="none"
              stroke={s.color}
              strokeOpacity={0.45}
              strokeDasharray="4 4"
              style={{ opacity: next ? 1 : 0, transition: 'opacity 0.3s ease' }}
            />
            <rect x={bx + 8} y={by + 78} width={150} height={22} rx={8} fill="#ffffff" stroke="#eef2f6" />
            <text x={bx + 16} y={by + 92.5} fontSize={8.5} fontWeight={700} fill="#334155">{ghost[0]}</text>
            <text x={bx + 150} y={by + 92.5} fontSize={8.5} fontWeight={600} fill="#94a3b8" textAnchor="end">{ghost[1]}</text>
          </g>
        );
      })}

      {/* The lead that moves */}
      <g
        style={{
          opacity: cardShown ? 1 : 0,
          transform: `translate(${(cardShown ? stage : 0) % 2 === 0 ? 18 : 192}px, ${(cardShown ? stage : 0) < 2 ? 162 : 274}px)`,
          transition: cardShown ? `transform 0.6s ${EASE}, opacity 0.3s ease` : 'opacity 0.2s ease, transform 0s linear 0.25s',
        }}
      >
        <rect x={0} y={0} width={150} height={46} rx={10} fill="#ffffff" stroke={st.color} strokeWidth={1.8} filter="url(#crc-lift)" style={{ transition: 'stroke 0.3s ease' }} />
        <text x={9} y={16} fontSize={10} fontWeight={800} fill="#0f172a">{d.lead}</text>
        <rect x={7} y={23} width={136} height={17} rx={8.5} fill={won ? '#dcfce7' : '#f8fafc'} style={{ transition: 'fill 0.3s ease' }} />
        {won ? (
          <Check x={13} y={27} width={9} height={9} color={WA} strokeWidth={3.4} />
        ) : (
          <ChipIcon x={13} y={27} width={9} height={9} color={st.color} strokeWidth={2.6} />
        )}
        <text x={26} y={35} fontSize={8.5} fontWeight={800} fill={won ? '#15803d' : '#334155'}>{d.chips[stage]}</text>
      </g>
    </svg>
    </div>
  );
}
