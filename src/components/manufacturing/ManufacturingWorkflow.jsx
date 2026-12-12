'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Cog,
  Factory,
  Layers,
  ListChecks,
  TrendingUp,
} from 'lucide-react';

const LIFECYCLE_PILLARS = [
  {
    id: 'bom',
    step: '01',
    title: 'Production Definition & Multi-Level BOM',
    summary:
      'Define complete product recipes, raw material norms, alternate components, and operation sequences across unlimited sub-assembly levels.',
    badge: 'BOM & Costing',
    headline: 'BOM Cost & Material Consumption Trend',
    chartTitle: 'Unit Cost Variance vs. Target Norm (₹)',
    chartBadge: '-6.4% Scrap Cost',
    chartLabels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    barValues: [86, 82, 79, 75, 72, 68],
    linePoints: '57,44 129,52 201,60 273,72 345,80 417,92',
    lineArea: '57,44 129,52 201,60 273,72 345,80 417,92 417,128 57,128',
    yAxisLabels: ['100%', '75%', '50%', '25%'],
    bullets: [
      'Version-controlled multi-level BOMs with co-product & scrap ratios',
      'Instant material shortage check across all plants and warehouses',
      'Standard vs. actual manufacturing cost comparison per batch',
    ],
    stats: [
      { label: 'BOM Levels', value: 'Unlimited' },
      { label: 'Shortage Check', value: 'Real-Time' },
      { label: 'Cost Rollup', value: 'Automated' },
    ],
    icon: Layers,
    shadowClass: 'card-shadow-emerald',
    borderClass: 'border-emerald-200/80',
    accentBg: 'bg-emerald-50 text-[#007a55] border-emerald-200',
    barColor: '#10b981',
    lineColor: '#007a55',
  },
  {
    id: 'mo',
    step: '02',
    title: 'Manufacturing Orders (MO) & MRP',
    summary:
      'Plan, schedule, and track production runs directly from confirmed sales orders or min/max reorder triggers with live WIP visibility.',
    badge: 'Order Planning',
    headline: 'Completed Manufacturing Orders & On-Time Delivery',
    chartTitle: 'Monthly Completed MOs vs. Planned Target',
    chartBadge: '+18.4% Throughput',
    chartLabels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    barValues: [54, 62, 68, 76, 84, 94],
    linePoints: '57,86 129,74 201,66 273,52 345,40 417,24',
    lineArea: '57,86 129,74 201,66 273,52 345,40 417,24 417,128 57,128',
    yAxisLabels: ['500', '375', '250', '125'],
    bullets: [
      'Support Make-to-Order (MTO), Make-to-Stock (MTS), and batch runs',
      'Auto-reserve raw stock and raise vendor POs for missing items',
      'Monitor planned vs. actual completion dates and yield variance',
    ],
    stats: [
      { label: 'Planning Mode', value: 'MTO & MTS' },
      { label: 'PO Triggers', value: 'Auto MRP' },
      { label: 'WIP Tracking', value: 'Live Status' },
    ],
    icon: ListChecks,
    shadowClass: 'card-shadow-blue',
    borderClass: 'border-blue-200/80',
    accentBg: 'bg-blue-50 text-blue-700 border-blue-200',
    barColor: '#3b82f6',
    lineColor: '#1d4ed8',
  },
  {
    id: 'shopfloor',
    step: '03',
    title: 'Work Centres & Shop-Floor Job Cards',
    summary:
      'Sequence operations across CNC machines, assembly bays, and packing lines while balancing shift loads and tracking job card hours.',
    badge: 'Shop Floor',
    headline: 'Work Centre Capacity & Machine Utilization',
    chartTitle: 'Machine Utilization Across 6 Active Work Centres',
    chartBadge: '94% Peak Load',
    chartLabels: ['CNC-1', 'CNC-2', 'Mold', 'Weld', 'Assy', 'Pack'],
    barValues: [94, 88, 79, 85, 92, 96],
    linePoints: '57,30 129,42 201,58 273,46 345,34 417,22',
    lineArea: '57,30 129,42 201,58 273,46 345,34 417,22 417,128 57,128',
    yAxisLabels: ['100%', '75%', '50%', '25%'],
    bullets: [
      'Assign sequential or parallel operations across work centres',
      'Log machine setup duration, run hours, and downtime reasons',
      'Sync shop-floor shift attendance and overtime with ISARVA HRMS',
    ],
    stats: [
      { label: 'Routing', value: 'Parallel & Seq' },
      { label: 'Time Logs', value: 'Job Cards' },
      { label: 'HRMS Link', value: 'Shift Synced' },
    ],
    icon: Cog,
    shadowClass: 'card-shadow-purple',
    borderClass: 'border-purple-200/80',
    accentBg: 'bg-purple-50 text-purple-700 border-purple-200',
    barColor: '#8b5cf6',
    lineColor: '#6d28d9',
  },
  {
    id: 'subcontract',
    step: '04',
    title: 'Subcontracting & GST Job-Work',
    summary:
      'Outsource plating, heat treatment, or assembly processes seamlessly—tracking issued raw material, vendor bills, and finished returns.',
    badge: 'Subcontracting',
    headline: 'Outward Challans & Vendor Return Velocity',
    chartTitle: 'Job-Work Material Returned Within SLA (%)',
    chartBadge: 'ITC-04 Synced',
    chartLabels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'],
    barValues: [72, 78, 84, 89, 93, 97],
    linePoints: '57,68 129,58 201,48 273,38 345,30 417,20',
    lineArea: '57,68 129,58 201,48 273,38 345,30 417,20 417,128 57,128',
    yAxisLabels: ['100%', '75%', '50%', '25%'],
    bullets: [
      'Issue raw materials on GST Job-Work Delivery Challans',
      'Track pending vendor balances and 1-year statutory aging alerts',
      'Auto-reconcile vendor service bills, TDS, and ITC-04 filings',
    ],
    stats: [
      { label: 'GST Challans', value: 'ITC-04 Ready' },
      { label: 'Vendor Stock', value: 'Live Balance' },
      { label: 'Settlement', value: 'Auto AP & TDS' },
    ],
    icon: Factory,
    shadowClass: 'card-shadow-orange',
    borderClass: 'border-orange-200/80',
    accentBg: 'bg-orange-50 text-orange-700 border-orange-200',
    barColor: '#f97316',
    lineColor: '#c2410c',
  },
  {
    id: 'quality',
    step: '05',
    title: 'Quality Control, Traceability & Costing',
    summary:
      'Embed inspection checkpoints from incoming GRN to final dispatch, trace every batch or serial number, and post COGS ledgers automatically.',
    badge: 'QC & Financials',
    headline: 'First-Pass Quality Yield & Dispatch Readiness',
    chartTitle: 'Batch Quality Pass Rate Across Inspection Gates',
    chartBadge: '99.6% Yield',
    chartLabels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    barValues: [91, 93, 95, 97, 98, 99.6],
    linePoints: '57,48 129,42 201,36 273,30 345,24 417,18',
    lineArea: '57,48 129,42 201,36 273,30 345,24 417,18 417,128 57,128',
    yAxisLabels: ['100%', '95%', '90%', '85%'],
    bullets: [
      'Enforce mandatory pass/fail inspections before stock moves forward',
      'Full backward and forward lot/serial genealogy across plants',
      'Auto-post WIP, scrap, COGS, GST E-Invoices & E-Way Bills',
    ],
    stats: [
      { label: 'Traceability', value: 'Batch & Serial' },
      { label: 'First-Pass Yield', value: '99.6% Target' },
      { label: 'Tax Dispatch', value: 'IRN & E-Way' },
    ],
    icon: ClipboardCheck,
    shadowClass: 'card-shadow-teal',
    borderClass: 'border-teal-200/80',
    accentBg: 'bg-teal-50 text-teal-700 border-teal-200',
    barColor: '#14b8a6',
    lineColor: '#0f766e',
  },
];

export default function ManufacturingWorkflow({ onOpenModal }) {
  const shouldReduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState('bom');
  const active = LIFECYCLE_PILLARS.find((p) => p.id === activeId) || LIFECYCLE_PILLARS[0];
  const ActiveIcon = active.icon;

  return (
    <section
      id="workflow"
      className="section-padding bg-white border-b border-slate-200/70 relative scroll-mt-20"
    >
      <div className="site-container">
        {/* Two-Column Editorial Section Header (Left Eyebrow Box + Title, Right Intro) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-12 text-left">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-emerald-200 bg-emerald-50/70">
              <span className="w-2 h-2 rounded-xs bg-[#007a55] shrink-0" />
              <span className="section-eyebrow">MANUFACTURING IN ISARVA ERP</span>
            </div>
            <h2>Built to Run Every Stage of Your Manufacturing Lifecycle</h2>
          </div>

          <div className="lg:col-span-5">
            <p>
              Unify production planning, shop-floor execution, vendor subcontracting, quality assurance, and GST-compliant financial posting on a single connected platform.
            </p>
          </div>
        </div>

        {/* Interactive Two-Column Stage Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column (5 cols): Interactive Pillar Selector */}
          <div className="lg:col-span-5 space-y-3">
            {LIFECYCLE_PILLARS.map((item) => {
              const Icon = item.icon;
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`w-full rounded-2xl border p-4 sm:p-5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? `bg-white ${item.borderClass} ${item.shadowClass}`
                      : 'bg-slate-50/80 border-slate-200/80 hover:bg-white hover:border-emerald-200'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected
                          ? item.accentBg
                          : 'bg-white text-slate-500 border-slate-200'
                      }`}
                    >
                      <Icon size={19} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#007a55]">
                          Step {item.step} · {item.badge}
                        </span>
                      </div>
                      <h3 className="mb-1">{item.title}</h3>
                      {isSelected && <p>{item.summary}</p>}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column (7 cols): Animated Graph + Stage Analytics Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className={`rounded-3xl bg-gradient-to-br from-emerald-50/40 via-white to-slate-50 border p-6 sm:p-8 text-left ${active.borderClass} ${active.shadowClass}`}
              >
                {/* Top Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-200/70">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${active.accentBg}`}
                    >
                      <ActiveIcon size={23} />
                    </div>
                    <div>
                      <span className="section-eyebrow">{active.badge}</span>
                      <h3>{active.headline}</h3>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${active.accentBg}`}
                  >
                    <TrendingUp size={13} />
                    <span>{active.chartBadge}</span>
                  </span>
                </div>

                {/* Animated Interactive Manufacturing Graph */}
                <div className="rounded-2xl bg-white border border-slate-200/80 p-4 sm:p-5 mb-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs sm:text-sm font-bold text-slate-800">
                      {active.chartTitle}
                    </span>
                    <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-xs"
                          style={{ backgroundColor: active.barColor, opacity: 0.35 }}
                        />
                        <span>Volume</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: active.lineColor }}
                        />
                        <span>Trend</span>
                      </span>
                    </div>
                  </div>

                  <svg
                    viewBox="0 0 460 155"
                    className="w-full h-44 sm:h-48 overflow-visible"
                    role="img"
                    aria-label={active.chartTitle}
                  >
                    <defs>
                      <linearGradient id={`grad-${active.id}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={active.barColor} stopOpacity="0.28" />
                        <stop offset="100%" stopColor={active.barColor} stopOpacity="0.02" />
                      </linearGradient>
                    </defs>

                    {/* Horizontal Grid Lines + Y-Axis Labels */}
                    {[20, 56, 92, 128].map((y, idx) => (
                      <g key={y}>
                        <line
                          x1="34"
                          y1={y}
                          x2="444"
                          y2={y}
                          stroke="#e2e8f0"
                          strokeDasharray="4 4"
                          strokeWidth="1"
                        />
                        <text
                          x="0"
                          y={y + 4}
                          fill="#94a3b8"
                          fontSize="10"
                          fontWeight="600"
                        >
                          {active.yAxisLabels[idx]}
                        </text>
                      </g>
                    ))}

                    {/* Animated Vertical Bars */}
                    {active.barValues.map((val, idx) => {
                      const barHeight = Math.round((val / 100) * 102);
                      const x = 44 + idx * 72;
                      const y = 128 - barHeight;
                      return (
                        <g key={active.chartLabels[idx]}>
                          <motion.rect
                            x={x}
                            width="26"
                            rx="6"
                            fill={active.barColor}
                            fillOpacity="0.24"
                            initial={
                              shouldReduceMotion ? { y, height: barHeight } : { y: 128, height: 0 }
                            }
                            animate={{ y, height: barHeight }}
                            transition={{
                              duration: 0.45,
                              delay: idx * 0.05,
                              ease: 'easeOut',
                            }}
                          />
                          <text
                            x={x + 13}
                            y="148"
                            textAnchor="middle"
                            fill="#64748b"
                            fontSize="11"
                            fontWeight="600"
                          >
                            {active.chartLabels[idx]}
                          </text>
                        </g>
                      );
                    })}

                    {/* Area Under Trend Curve */}
                    <motion.polygon
                      points={active.lineArea}
                      fill={`url(#grad-${active.id})`}
                      initial={shouldReduceMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.45 }}
                    />

                    {/* Animated Trend Line */}
                    <motion.polyline
                      points={active.linePoints}
                      fill="none"
                      stroke={active.lineColor}
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={shouldReduceMotion ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.65, ease: 'easeOut' }}
                    />

                    {/* Animated Data Nodes */}
                    {active.linePoints.split(' ').map((pt, idx) => {
                      const [cx, cy] = pt.split(',').map(Number);
                      return (
                        <motion.circle
                          key={`${cx}-${cy}`}
                          cx={cx}
                          cy={cy}
                          r="4.5"
                          fill="#ffffff"
                          stroke={active.lineColor}
                          strokeWidth="2.5"
                          initial={shouldReduceMotion ? false : { scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.25, delay: 0.15 + idx * 0.06 }}
                        />
                      );
                    })}
                  </svg>
                </div>

                {/* Key Capabilities Checklist */}
                <ul className="space-y-2.5 mb-6">
                  {active.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        size={17}
                        className="text-[#007a55] shrink-0 mt-0.5"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* 3 Live Metric Tiles */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {active.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl bg-white border border-slate-200/80 p-3.5"
                    >
                      <div className="text-xs text-slate-500 font-medium">
                        {stat.label}
                      </div>
                      <div className="text-sm sm:text-base font-extrabold text-slate-900 font-heading mt-0.5">
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Action Row */}
                <div className="pt-4 border-t border-slate-200/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <span className="text-xs sm:text-sm font-medium text-slate-600">
                    Synced in real time with BillSoft Accounting, Inventory &amp; HRMS
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal('demo', `Manufacturing ERP — ${active.badge}`)
                    }
                    className="btn-brand-primary shrink-0 whitespace-nowrap cursor-pointer"
                  >
                    <span>Book a Live Demo</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
