import React from 'react';

// Dashboard cards drawn in the app's own style with sample rupee figures.
// SVG, so each card scales like a screenshot and stays sharp on any screen.
const INK = '#0f172a';
const MUTED = '#64748b';
const LINE = '#e2e8f0';
const BLUE = '#2563eb';
const SOFT = '#dbeafe';
const GREEN = '#047857';

function Card({ height, label, children }) {
  return (
    <svg viewBox={`0 0 440 ${height}`} role="img" aria-label={label} className="block h-auto w-full" fill={INK} fontSize="14">
      {children}
    </svg>
  );
}

function Title({ children, note }) {
  return (
    <>
      <text x="20" y="34" fontSize="17" fontWeight="700">{children}</text>
      {note && <text x="420" y="34" textAnchor="end" fill={MUTED} fontSize="13">{note}</text>}
    </>
  );
}

const SALES = [
  { doc: 'SAL-0148', customer: 'Sharma Traders', amount: '₹18,500', paid: true },
  { doc: 'SAL-0147', customer: 'Lakshmi Stores', amount: '₹9,240', paid: true },
  { doc: 'SAL-0146', customer: 'City Electronics', amount: '₹26,800', paid: false },
];

export function RecentSalesCard({ label }) {
  return (
    <Card height={222} label={label}>
      <Title note="Today">Recent sales</Title>
      <g fill={MUTED} fontSize="13">
        <text x="20" y="66">Document</text>
        <text x="112" y="66">Customer</text>
        <text x="320" y="66" textAnchor="end">Amount</text>
        <text x="420" y="66" textAnchor="end">Status</text>
      </g>
      {SALES.map((s, i) => {
        const y = 78 + i * 46;
        return (
          <g key={s.doc}>
            <line x1="20" x2="420" y1={y} y2={y} stroke={LINE} />
            <text x="20" y={y + 28} fontWeight="500">{s.doc}</text>
            <text x="112" y={y + 28}>{s.customer}</text>
            <text x="320" y={y + 28} textAnchor="end" fontWeight="700">{s.amount}</text>
            <rect x="352" y={y + 11} width="68" height="25" rx="12.5" fill={s.paid ? '#d1fae5' : '#fef3c7'} />
            <text x="386" y={y + 28} textAnchor="middle" fontSize="13" fontWeight="600" fill={s.paid ? GREEN : '#92400e'}>
              {s.paid ? 'Paid' : 'Due'}
            </text>
          </g>
        );
      })}
    </Card>
  );
}

// Revenue ₹10,00,000 → gross profit ₹3,20,000 − expenses ₹1,95,000 = net profit ₹1,25,000 (12.5%).
export function ProfitLossCard({ label }) {
  const ring = 2 * Math.PI * 27;
  return (
    <Card height={216} label={label}>
      <Title note="This month">Profit &amp; Loss Summary</Title>
      <text x="20" y="76" fill={MUTED}>Gross profit</text>
      <text x="20" y="106" fontSize="21" fontWeight="700">₹3,20,000</text>
      <text x="20" y="132" fontSize="13" fontWeight="600" fill={GREEN}>▲ 8.2%</text>
      <line x1="146" x2="146" y1="60" y2="146" stroke={LINE} />
      <text x="164" y="76" fill={MUTED}>Expenses</text>
      <text x="164" y="106" fontSize="21" fontWeight="700">₹1,95,000</text>
      <text x="164" y="132" fontSize="13" fontWeight="600" fill={GREEN}>▼ 3.1%</text>
      <line x1="290" x2="290" y1="60" y2="146" stroke={LINE} />
      <text x="355" y="70" textAnchor="middle" fill={MUTED}>Net margin</text>
      <circle cx="355" cy="114" r="27" fill="none" stroke={SOFT} strokeWidth="7" />
      <circle
        cx="355" cy="114" r="27" fill="none" stroke={BLUE} strokeWidth="7" strokeLinecap="round"
        strokeDasharray={`${ring * 0.125} ${ring}`} transform="rotate(-90 355 114)"
      />
      <text x="355" y="119" textAnchor="middle" fontSize="13" fontWeight="700">12.5%</text>
      <line x1="20" x2="420" y1="166" y2="166" stroke={LINE} />
      <text x="20" y="195" fontWeight="600">Net profit</text>
      <text x="420" y="195" textAnchor="end" fontSize="16" fontWeight="700" fill={BLUE}>₹1,25,000</text>
    </Card>
  );
}

// 5% above this month: ₹10,00,000 → ₹10,50,000 and 160 → 168 orders.
export function PredictionCard({ label }) {
  const ring = 2 * Math.PI * 27;
  return (
    <Card height={190} label={label}>
      <Title note="Next 30 days">AI prediction</Title>
      <text x="20" y="76" fill={MUTED}>Predicted revenue</text>
      <text x="20" y="106" fontSize="21" fontWeight="700">₹10,50,000</text>
      <text x="20" y="130" fontSize="13" fontWeight="600" fill={GREEN}>▲ 5.0%</text>
      <path d="M20 168 C45 166 55 152 78 156 S112 146 134 142" fill="none" stroke={BLUE} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="164" x2="164" y1="60" y2="168" stroke={LINE} />
      <text x="182" y="76" fill={MUTED}>Orders</text>
      <text x="182" y="106" fontSize="21" fontWeight="700">168</text>
      <text x="182" y="130" fontSize="13" fontWeight="600" fill={GREEN}>▲ 5.0%</text>
      <path d="M182 168 C200 160 212 164 228 154 S252 150 268 142" fill="none" stroke={BLUE} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="290" x2="290" y1="60" y2="168" stroke={LINE} />
      <text x="355" y="76" textAnchor="middle" fill={MUTED}>Confidence</text>
      <circle cx="355" cy="124" r="27" fill="none" stroke={SOFT} strokeWidth="7" />
      <circle
        cx="355" cy="124" r="27" fill="none" stroke={BLUE} strokeWidth="7" strokeLinecap="round"
        strokeDasharray={`${ring * 0.82} ${ring}`} transform="rotate(-90 355 124)"
      />
      <text x="355" y="129" textAnchor="middle" fontSize="13" fontWeight="700">82%</text>
    </Card>
  );
}

// Share of the same ₹10,00,000 revenue.
const CUSTOMERS = [
  { name: 'Sharma Traders', amount: '₹2,40,000', share: 24 },
  { name: 'Lakshmi Stores', amount: '₹1,80,000', share: 18 },
  { name: 'City Electronics', amount: '₹1,20,000', share: 12 },
];

export function TopCustomersCard({ label }) {
  return (
    <Card height={218} label={label}>
      <Title note="Last 30 days">Top customers by revenue</Title>
      {CUSTOMERS.map((c, i) => {
        const y = 56 + i * 52;
        return (
          <g key={c.name}>
            <text x="20" y={y + 18} fill={MUTED}>{i + 1}</text>
            <text x="42" y={y + 18} fontWeight="500">{c.name}</text>
            <text x="366" y={y + 18} textAnchor="end" fontWeight="700">{c.amount}</text>
            <text x="420" y={y + 18} textAnchor="end" fill={MUTED}>{c.share}%</text>
            <rect x="42" y={y + 29} width="378" height="7" rx="3.5" fill={SOFT} />
            <rect x="42" y={y + 29} width={378 * (c.share / 100)} height="7" rx="3.5" fill={BLUE} />
          </g>
        );
      })}
    </Card>
  );
}
