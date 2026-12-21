'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  ClipboardCheck,
  Cog,
  Factory,
  Layers,
  ListChecks,
} from 'lucide-react';

const MODULES = [
  {
    id: 'bom',
    tabTitle: 'BOM & Costing',
    badge: 'Engineering & Norms',
    title: 'Multi-Level Bill of Materials & Cost Rollup',
    description:
      'Structure complex assemblies with nested sub-assemblies, alternate raw materials, by-product yields, and standard overhead norms. Know exact unit manufacturing cost before issuing a single part.',
    icon: Layers,
    accent: 'text-orange-600',
    iconBg: 'bg-orange-50 text-orange-600 border-orange-200/80',
    activeTab: 'bg-orange-600 text-white border-orange-600',
    shadowClass: 'card-shadow-orange',
    borderClass: 'border-orange-200/80',
    highlights: [
      'Nested multi-level BOMs with version history and effective dates',
      'Automatic wastage, scrap percentage, and co-product/by-product ratios',
      'Real-time raw material, labor, and machine overhead cost rollups',
      '1-click BOM explosion to check raw stock shortages across plants',
    ],
    metrics: [
      { label: 'BOM Depth', value: 'Unlimited Levels' },
      { label: 'Cost Accuracy', value: 'Real-Time COGS' },
      { label: 'Revision Control', value: 'Audit Tracked' },
    ],
  },
  {
    id: 'mo',
    tabTitle: 'Production Orders',
    badge: 'Planning & MRP',
    title: 'Manufacturing Orders & Material Requirement Planning',
    description:
      'Plan make-to-order, make-to-stock, and batch production runs directly from confirmed sales orders or reorder points. Compare planned vs. actual consumption and completion timelines effortlessly.',
    icon: ListChecks,
    accent: 'text-blue-600',
    iconBg: 'bg-blue-50 text-blue-600 border-blue-200/80',
    activeTab: 'bg-blue-600 text-white border-blue-600',
    shadowClass: 'card-shadow-blue',
    borderClass: 'border-blue-200/80',
    highlights: [
      'Convert CRM/Billing Software sales orders directly into Manufacturing Orders',
      'Automated MRP suggestions to trigger vendor POs for missing materials',
      'Track planned vs. actual start dates, output quantities, and variances',
      'Support both quick single-step assemblies and multi-stage runs',
    ],
    metrics: [
      { label: 'Run Modes', value: 'MTO & MTS' },
      { label: 'Shortage Alerts', value: 'Automated MRP' },
      { label: 'Order Linking', value: 'Sales to Shop Floor' },
    ],
  },
  {
    id: 'workcenters',
    tabTitle: 'Work Centers',
    badge: 'Shop-Floor Routing',
    title: 'Work Centers, Routings & Operator Job Cards',
    description:
      'Map every machine, line, and workstation with hourly capacities and setup durations. Issue digital job cards to shift teams and spot bottlenecks before delivery dates slip.',
    icon: Cog,
    accent: 'text-purple-600',
    iconBg: 'bg-purple-50 text-purple-600 border-purple-200/80',
    activeTab: 'bg-purple-600 text-white border-purple-600',
    shadowClass: 'card-shadow-purple',
    borderClass: 'border-purple-200/80',
    highlights: [
      'Define operation sequences across CNC, molding, assembly, and packing bays',
      'Capture machine setup time, run hours, and unplanned downtime reasons',
      'Track work-in-progress (WIP) movement between work centers in real time',
      'Sync shift attendance and overtime directly with ISARVA HRMS',
    ],
    metrics: [
      { label: 'Routing', value: 'Multi-Operation' },
      { label: 'WIP Visibility', value: 'Station-Level' },
      { label: 'HRMS Link', value: 'Shift & Overtime' },
    ],
  },
  {
    id: 'subcontracting',
    tabTitle: 'Job-Work & Outsource',
    badge: 'Subcontracting & ITC-04',
    title: 'Subcontract Manufacturing & GST Job-Work Challans',
    description:
      'Outsource plating, heat treatment, stitching, or external assembly without losing inventory control. Issue raw materials via GST delivery challans and reconcile vendor returns cleanly.',
    icon: Factory,
    accent: 'text-[#007a55]',
    iconBg: 'bg-emerald-50 text-[#007a55] border-emerald-200/80',
    activeTab: 'bg-[#007a55] text-white border-[#007a55]',
    shadowClass: 'card-shadow-emerald',
    borderClass: 'border-emerald-200/80',
    highlights: [
      'Generate GST-compliant Job-Work Delivery Challans for outward material',
      'Monitor vendor-wise pending material balances and 1-year aging alerts',
      'Record partial receipts, processing charges, and vendor TDS automatically',
      'Export ITC-04 reconciliation summaries directly from Billing Software',
    ],
    metrics: [
      { label: 'GST Challans', value: 'ITC-04 Ready' },
      { label: 'Vendor Stock', value: 'Live Balance' },
      { label: 'Billing', value: 'Auto AP & TDS' },
    ],
  },
  {
    id: 'inventory',
    tabTitle: 'Batch & Traceability',
    badge: 'Warehouse Control',
    title: 'Raw Material, WIP & Multi-Warehouse Traceability',
    description:
      'Maintain live stock visibility across raw material stores, shop-floor WIP bins, and finished goods depots with strict batch, lot, serial number, and expiry date traceability.',
    icon: Boxes,
    accent: 'text-teal-600',
    iconBg: 'bg-teal-50 text-teal-600 border-teal-200/80',
    activeTab: 'bg-teal-600 text-white border-teal-600',
    shadowClass: 'card-shadow-teal',
    borderClass: 'border-teal-200/80',
    highlights: [
      'Full backward and forward batch/serial genealogy from vendor GRN to customer',
      'FIFO, LIFO, and expiry-first picking rules across multiple warehouses',
      'Barcode/QR label printing for raw bins, WIP pallets, and finished cartons',
      'Automated inter-plant stock transfers with E-Way Bill generation',
    ],
    metrics: [
      { label: 'Traceability', value: 'Batch & Serial' },
      { label: 'Stock Layers', value: 'Raw / WIP / FG' },
      { label: 'Valuation', value: 'FIFO & Weighted' },
    ],
  },
  {
    id: 'qc',
    tabTitle: 'Quality Control',
    badge: 'Inspection & Scrap',
    title: 'Stage-Wise Quality Gates & Scrap Analysis',
    description:
      'Enforce configurable inspection checklists at incoming GRN, mid-process assembly, and finished goods sign-off. Quarantine rejects, route rework orders, and eliminate hidden scrap leakage.',
    icon: ClipboardCheck,
    accent: 'text-rose-600',
    iconBg: 'bg-rose-50 text-rose-600 border-rose-200/80',
    activeTab: 'bg-rose-600 text-white border-rose-600',
    shadowClass: 'card-shadow-rose',
    borderClass: 'border-rose-200/80',
    highlights: [
      'Define numeric tolerance ranges and pass/fail parameters per item',
      'Trigger mandatory QC holds before raw material enters production or dispatch',
      'Log scrap, rework, and defect reason codes by machine or supplier batch',
      'Generate digital COA (Certificate of Analysis) & ISO-ready audit trails',
    ],
    metrics: [
      { label: 'Checkpoints', value: 'GRN / WIP / Final' },
      { label: 'Defect Tracking', value: 'Root-Cause Logs' },
      { label: 'Yield Analytics', value: 'First-Pass Rate' },
    ],
  },
];

export default function ManufacturingModules({ onOpenModal }) {
  const shouldReduceMotion = useReducedMotion();
  const [activeTabId, setActiveTabId] = useState('bom');
  const active = MODULES.find((m) => m.id === activeTabId) || MODULES[0];
  const ActiveIcon = active.icon;

  return (
    <section
      id="modules"
      className="section-padding bg-slate-50 border-b border-slate-200/70 relative scroll-mt-20"
    >
      <div className="site-container">
        <div className="section-header">
          <span className="section-eyebrow">CORE MANUFACTURING MODULES</span>
          <h2>Everything Your Plant Teams Need Under One Roof</h2>
          <p>
            Select any module below to explore how ISARVA ERP replaces fragmented shop-floor tools with unified production, inventory, quality, and statutory control.
          </p>
        </div>

        {/* Interactive Module Tab Strip */}
        <div
          className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
          role="tablist"
          aria-label="Manufacturing ERP Modules"
        >
          {MODULES.map((mod) => {
            const Icon = mod.icon;
            const isActive = mod.id === activeTabId;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTabId(mod.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? `${mod.activeTab} shadow-sm`
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-100'
                }`}
              >
                <Icon size={15} className="shrink-0" />
                <span>{mod.tabTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Active Module Spotlight Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className={`rounded-3xl bg-white border p-6 sm:p-10 text-left ${active.borderClass} ${active.shadowClass}`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Narrative & Checklist */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${active.iconBg}`}
                  >
                    <ActiveIcon size={23} />
                  </div>
                  <div>
                    <span className="section-eyebrow">{active.badge}</span>
                  </div>
                </div>

                <h3>{active.title}</h3>
                <p>{active.description}</p>

                <ul className="space-y-3 pt-1">
                  {active.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 text-left"
                    >
                      <CheckCircle2
                        size={18}
                        className="text-[#007a55] shrink-0 mt-0.5"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenModal('demo', `Manufacturing ERP — ${active.tabTitle}`)}
                    className="btn-brand-primary cursor-pointer"
                  >
                    <span>See {active.tabTitle} Live</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>

              {/* Right Metrics & Module Summary Panel */}
              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-5 sm:p-6 space-y-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Key Operational Benchmarks
                  </div>

                  <div className="space-y-3">
                    {active.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="flex items-center justify-between gap-3 rounded-xl bg-white border border-slate-200/80 px-4 py-3"
                      >
                        <span className="text-xs sm:text-sm font-medium text-slate-600">
                          {metric.label}
                        </span>
                        <span className={`text-sm sm:text-base font-bold font-heading ${active.accent}`}>
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden border border-slate-200/80">
                  <img
                    src="/images/manufacturing/manufacturing-shop-floor.jpg"
                    alt="ISARVA Manufacturing CNC machining floor and optical quality inspection line"
                    className="w-full h-44 object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
