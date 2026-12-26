'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';
import { ERP_VISUALS } from './ErpModuleVisuals';

const ERP_MODULES = [
  {
    id: 'accounting',
    tabTitle: 'Accounting and Finance',
    badge: 'Billing & Financial Engine',
    headline: 'Automate GST e-invoicing and real-time financial accounting',
    description:
      'Eliminate manual accounting errors with instant GST e-invoicing, IRN generation, and automated financial ledgers. ISARVA Billing Software provides real-time P&L, balance sheets, accounts payable, accounts receivable, and cash flow telemetry across all branches.',
    checklist: [
      {
        title: 'Direct GST & ZATCA e-invoicing',
        desc: 'Generate IRN and QR code-compliant tax invoices in a single click with automated E-Way bills.',
      },
      {
        title: 'Real-time P&L & Balance Sheet',
        desc: 'Track gross margins, operating expenses, and net profit dynamically updated with every sales or purchase entry.',
      },
      {
        title: 'Multi-branch ledger consolidation',
        desc: 'Consolidate branch ledgers, inter-company transfers, and audit-ready tax reports seamlessly.',
      },
    ],
  },
  {
    id: 'inventory',
    tabTitle: 'Inventory and Warehouse Management',
    badge: 'Multi-Warehouse & Godown Control',
    headline: 'Control multi-location stock with automated replenishment',
    description:
      'Gain total real-time visibility over inventory across central godowns, regional warehouses, and retail counters. Track batches, expiry dates, serial numbers, and barcode scans with automatic reorder triggers and FIFO allocation.',
    checklist: [
      {
        title: 'Multi-godown stock matrix',
        desc: 'Prevent stockouts and overstocking with centralized multi-location visibility and transfers.',
      },
      {
        title: 'Automated reorder triggers',
        desc: 'Automatically generate purchase orders when stock levels hit defined minimum safety thresholds.',
      },
      {
        title: 'Batch, serial & barcode tracking',
        desc: 'Ensure full traceability from vendor receipt to end-customer delivery with FIFO/LIFO rules.',
      },
    ],
  },
  {
    id: 'manufacturing',
    tabTitle: 'Production and Manufacturing',
    badge: 'Shop Floor & Quality Control',
    headline: 'Streamline your production and manufacturing',
    description:
      'Plan multi-level Bill of Materials (BOM), schedule job orders, allocate raw materials, and track shop floor progress in real time. Maintain stringent quality inspection checkpoints from raw material receipt to finished goods.',
    checklist: [
      {
        title: 'Production planning & BOM',
        desc: 'Schedule work orders and allocate raw materials with multi-level Bill of Materials and zero scrap leakage.',
      },
      {
        title: 'Quality control checkpoints',
        desc: 'Execute rigorous stage-wise inspection at raw material receiving, in-process assembly, and final delivery.',
      },
      {
        title: 'Cost & machine efficiency',
        desc: 'Minimize machine downtime, track production line bottlenecks, and control unit manufacturing costs.',
      },
    ],
  },
  {
    id: 'sales',
    tabTitle: 'Sales and Marketing',
    badge: 'CRM & Pipeline Velocity',
    headline: 'Accelerate sales velocity and omnichannel client engagement',
    description:
      'Convert leads, manage accounts, and grow your revenue pipeline with an interactive visual Kanban board. Communicate directly via integrated WhatsApp and email, track deal velocity, and generate instant tax-compliant quotations.',
    checklist: [
      {
        title: 'Interactive Kanban deal pipeline',
        desc: 'Track leads across New, Qualified, Proposal, and Won stages with real-time conversion metrics.',
      },
      {
        title: 'WhatsApp & email automation',
        desc: 'Send quotations, payment reminders, and order tracking directly to customer smartphones.',
      },
      {
        title: '1-Click quotation-to-order',
        desc: 'Convert approved quotations into verified sales orders and GST tax invoices in a single click.',
      },
    ],
  },
  {
    id: 'hr',
    tabTitle: 'Human Resources and Payroll',
    badge: 'Workforce Operations & Statutory Payroll',
    headline: 'Automate workforce management and 100% compliant payroll',
    description:
      'Manage your workforce from onboarding to exit. Automate salary calculations, biometric and mobile GPS attendance, leave approvals, and 100% compliant statutory deductions (PF, ESI, TDS, and professional tax).',
    checklist: [
      {
        title: '1-Click automated payroll',
        desc: 'Compute gross pay, overtime, deductions, and net salaries with instant digital payslips.',
      },
      {
        title: 'Statutory compliance (PF, ESI, TDS)',
        desc: 'Automatically calculate PF, ESI, and TDS deductions with ready-to-file statutory reports.',
      },
      {
        title: 'Biometric & mobile GPS attendance',
        desc: 'Seamless integration with biometric hardware and geo-fenced mobile attendance for remote teams.',
      },
    ],
  },
];

/** Interactive picture for a module; only the open module's picture is drawn. */
function ModuleVisual({ id }) {
  const Visual = ERP_VISUALS[id];
  return (
    <div className="flex w-full items-center justify-center py-2 sm:min-h-96">
      <Visual />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   MAIN COMPONENT: ErpFeaturesGrid (ISARVA ERP Interactive Vertical Tabset)
   ───────────────────────────────────────────────────────────────────────────── */
export default function ErpFeaturesGrid() {
  const [activeTab, setActiveTab] = useState('manufacturing'); // Default to Production and Manufacturing

  const activeModule = ERP_MODULES.find((m) => m.id === activeTab) || ERP_MODULES[2];

  return (
    <section id="features" className="bg-white section-padding overflow-hidden">
      <div className="site-container">

        {/* ── Section Header (Isarva Real Content) ── */}
        <div data-aos="fade-up" data-aos-duration="600" className="text-center max-w-4xl mx-auto mb-12 lg:mb-16">
          <span className="section-eyebrow">ISARVA ERP Modules</span>
          <h2 className="mt-3 mb-6">
            Key Modules and Features of an ERP System
          </h2>
          <div className="space-y-4 max-w-3xl mx-auto">
            <p>
              ISARVA ERP brings every operational department—accounting, inventory, manufacturing, sales CRM, and HRMS payroll—together into a single connected platform. Designed for high-growth businesses in India and the GCC, it replaces disjointed spreadsheets and isolated software with real-time synchronized data.
            </p>
            <p>
              With modular architecture, native statutory compliance (GST e-Invoicing, E-Way bills & ZATCA Phase-2), and automated multi-branch consolidation, ISARVA ERP empowers leadership with clear operational control and the digital telemetry needed for rapid scaling.
            </p>
          </div>
        </div>

        {/* ═════════════════════════════════════════════════════════════════════
            💻 DESKTOP LAYOUT (>= lg): Vertical Tabs on Left + Content & Visual
            ═════════════════════════════════════════════════════════════════════ */}
        <div data-aos="fade-up" data-aos-delay="100" data-aos-duration="700" className="hidden lg:grid lg:grid-cols-12 gap-8 xl:gap-12 items-start">

          {/* Left Column: Vertical Tabset */}
          <div className="lg:col-span-4 xl:col-span-3 flex flex-col border-l-2 border-slate-200">
            {ERP_MODULES.map((m) => {
              const isActive = m.id === activeTab;
              return (
                <button
                  key={m.id}
                  type="button"
                  id={`erp-tab-${m.id}`}
                  aria-controls={`erp-panel-${m.id}`}
                  onClick={() => setActiveTab(m.id)}
                  className={`group relative text-left py-4 px-5 transition-all duration-200 ${
                    isActive
                      ? 'bg-slate-100/90 rounded-r-xl'
                      : 'hover:bg-slate-50 rounded-r-xl'
                  }`}
                  role="tab"
                  aria-selected={isActive}
                >
                  {/* Active Indicator Bar on Left */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute left-[-2px] top-0 bottom-0 w-1.5 bg-[#007a55] rounded-r"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}

                  <span
                    className={`block text-base transition-colors leading-snug ${
                      isActive
                        ? 'font-bold text-slate-900'
                        : 'font-medium text-slate-600 group-hover:text-slate-900'
                    }`}
                  >
                    {m.tabTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Tab Content (Text + Picture) */}
          <div className="lg:col-span-8 xl:col-span-9">
            {/* All 5 panels are in the HTML (so search engines index every module); inactive ones are `hidden`. */}
            {ERP_MODULES.map((panel) => {
              const isActive = panel.id === activeModule.id;
              return (
              <motion.div
                key={panel.id}
                id={`erp-panel-${panel.id}`}
                role="tabpanel"
                aria-labelledby={`erp-tab-${panel.id}`}
                hidden={!isActive}
                initial={false}
                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.25 }}
                // `grid` would override the `hidden` attribute, so inactive panels drop it entirely
                className={isActive ? 'grid grid-cols-1 xl:grid-cols-12 gap-8 items-center' : 'hidden'}
              >
                {/* Text Content */}
                <div className="xl:col-span-5 space-y-5">
                  <div className="space-y-3">
                    <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#007a55] bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200/60">
                      {panel.badge}
                    </span>
                    <h3>
                      {panel.headline}
                    </h3>
                    <p>
                      {panel.description}
                    </p>
                  </div>

                  {/* Checklist with Green Checkmarks */}
                  <ul className="space-y-3.5 pt-2 border-t border-slate-100">
                    {panel.checklist.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="flex-none w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mt-0.5">
                          <Check size={13} strokeWidth={3} />
                        </span>
                        <div className="text-sm text-slate-700 leading-snug">
                          <strong className="text-slate-900 font-semibold">{item.title}: </strong>
                          {item.desc}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Picture */}
                <div className="xl:col-span-7">
                  {isActive && <ModuleVisual id={panel.id} />}
                </div>
              </motion.div>
              );
            })}
          </div>

        </div>

        {/* ═════════════════════════════════════════════════════════════════════
            📱 MOBILE & TABLET LAYOUT (< lg): Interactive Collapsible Accordion
            ═════════════════════════════════════════════════════════════════════ */}
        <div data-aos="fade-up" data-aos-delay="100" data-aos-duration="700" className="lg:hidden space-y-4">
          {ERP_MODULES.map((m) => {
            const isOpen = m.id === activeTab;
            return (
              <div
                key={m.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'border-emerald-300 shadow-lg bg-white ring-2 ring-emerald-500/10'
                    : 'border-slate-200 bg-slate-50/60 hover:bg-slate-50'
                }`}
              >
                {/* Accordion Toggle Header */}
                <button
                  type="button"
                  onClick={() => setActiveTab(isOpen ? '' : m.id)}
                  className="w-full py-4 px-5 flex items-center justify-between text-left"
                  aria-expanded={isOpen}
                  aria-controls={`erp-acc-${m.id}`}
                >
                  <span className={`text-base leading-snug ${isOpen ? 'font-bold text-slate-900' : 'font-medium text-slate-700'}`}>
                    {m.tabTitle}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`text-slate-500 transition-transform duration-300 shrink-0 ml-2 ${
                      isOpen ? 'rotate-180 text-emerald-600' : ''
                    }`}
                  />
                </button>

                {/* Accordion Body: always in the HTML (indexable); collapsed to 0 height when closed */}
                    <motion.div
                      id={`erp-acc-${m.id}`}
                      initial={false}
                      animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                      aria-hidden={!isOpen}
                    >
                      <div className="p-5 pt-0 border-t border-slate-100 space-y-5">
                        <div className="space-y-3 pt-4">
                          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#007a55] bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200/60">
                            {m.badge}
                          </span>
                          <h3>{m.headline}</h3>
                          <p>
                            {m.description}
                          </p>
                        </div>

                        {/* Checklist */}
                        <ul className="space-y-3">
                          {m.checklist.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span className="flex-none w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mt-0.5">
                                <Check size={13} strokeWidth={3} />
                              </span>
                              <div className="text-sm text-slate-700 leading-snug">
                                <strong className="text-slate-900 font-semibold">{item.title}: </strong>
                                {item.desc}
                              </div>
                            </li>
                          ))}
                        </ul>

                        {/* Picture */}
                        <div className="pt-2">
                          {isOpen && <ModuleVisual id={m.id} />}
                        </div>
                      </div>
                    </motion.div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
