'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Handshake,
  ShieldCheck,
  Users2,
} from 'lucide-react';
import FlagIcon from '../FlagIcon';

const CONNECTED_MODULES = [
  {
    icon: BarChart3,
    title: 'BillSoft Accounting & GST',
    href: '/billsoft',
    description:
      'Auto-calculate finished goods COGS, post raw material consumption ledgers, and issue E-Invoices (IRN), E-Way Bills, and ITC-04 challans.',
    shadowClass: 'card-shadow-blue',
    borderClass: 'border-blue-200/80',
    iconClass: 'bg-blue-50 text-blue-600 border-blue-200/80',
    linkClass: 'text-blue-700 hover:text-blue-800',
  },
  {
    icon: Users2,
    title: 'HRMS & Shift Payroll',
    href: '/hrms',
    description:
      'Track plant floor shift attendance via biometric or mobile GPS, compute overtime and piece-rate wages, and automate PF, ESI & TDS.',
    shadowClass: 'card-shadow-purple',
    borderClass: 'border-purple-200/80',
    iconClass: 'bg-purple-50 text-purple-600 border-purple-200/80',
    linkClass: 'text-purple-700 hover:text-purple-800',
  },
  {
    icon: Handshake,
    title: 'CRM & B2B Order Pipeline',
    href: '/crm',
    description:
      'Convert custom manufacturing quotations and dealer inquiries directly into production orders with live delivery tracking.',
    shadowClass: 'card-shadow-orange',
    borderClass: 'border-orange-200/80',
    iconClass: 'bg-orange-50 text-orange-600 border-orange-200/80',
    linkClass: 'text-orange-700 hover:text-orange-800',
  },
];

export default function ManufacturingWhyUs({ onOpenModal }) {
  return (
    <section className="section-padding bg-slate-50 border-b border-slate-200/70 relative">
      <div className="site-container">
        <div className="section-header">
          <span className="section-eyebrow">CONNECTED ENTERPRISE ECOSYSTEM</span>
          <h2>Native Sync Across Finance, Workforce &amp; Sales</h2>
          <p>
            Unlike standalone shop-floor tools that require brittle API connectors, ISARVA Manufacturing shares one real-time database with Accounting, HRMS, and CRM.
          </p>
        </div>

        {/* 3 Connected Module Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 mb-12">
          {CONNECTED_MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.title}
                className={`rounded-2xl bg-white border p-6 text-left flex flex-col justify-between ${mod.borderClass} ${mod.shadowClass}`}
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-4 ${mod.iconClass}`}
                  >
                    <Icon size={22} />
                  </div>
                  <h3 className="mb-2">{mod.title}</h3>
                  <p className="mb-5">{mod.description}</p>
                </div>

                <Link
                  href={mod.href}
                  className={`inline-flex items-center gap-1.5 text-sm font-bold transition-colors ${mod.linkClass}`}
                >
                  <span>Explore {mod.title.split(' ')[0]}</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            );
          })}
        </div>

        {/* India & GCC Statutory Readiness Band */}
        <div className="rounded-3xl bg-white border border-emerald-200/80 p-6 sm:p-8 lg:p-10 card-shadow-emerald">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
            <div className="lg:col-span-7 space-y-4">
              <span className="section-eyebrow">REGIONAL STATUTORY COMPLIANCE</span>
              <h2>Built for Indian GST &amp; Saudi ZATCA Phase 2 Plants</h2>
              <p>
                Operate factories across India and GCC with localized tax rules, multi-currency procurement, and statutory e-way and e-invoicing automation built directly into every dispatch.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-semibold text-slate-800">
                  <FlagIcon code="IN" className="w-5 h-3.5" />
                  <span>India: GST IRN, E-Way Bill &amp; Job-Work ITC-04</span>
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-semibold text-slate-800">
                  <FlagIcon code="SA" className="w-5 h-3.5" />
                  <span>Saudi Arabia: ZATCA Phase 2 &amp; VAT Ledgers</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 p-6 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#007a55]">
                <ShieldCheck size={18} />
                <span>Ready for Multi-Plant Rollout</span>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-[#007a55] shrink-0 mt-0.5" />
                  <span>Go live in 2–4 weeks with guided BOM &amp; stock migration</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-[#007a55] shrink-0 mt-0.5" />
                  <span>Role-based access across storekeepers, supervisors &amp; CFOs</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-[#007a55] shrink-0 mt-0.5" />
                  <span>Dedicated India &amp; GCC implementation engineers</span>
                </li>
              </ul>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenModal('demo', 'Manufacturing ERP')}
                  className="btn-brand-primary w-full justify-center cursor-pointer"
                >
                  <span>Schedule a Plant Consultation</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
