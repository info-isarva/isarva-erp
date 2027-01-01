'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';

const SOLUTION_TABS = [
  { id: 'all', label: 'All Solutions' },
  { id: 'pos', label: 'Restaurant POS' },
  { id: 'billsoft', label: 'Billing Software' },
  { id: 'hrms', label: 'HRMS & Payroll' },
  { id: 'crm', label: 'CRM & Sales' },
];
import {
  UtensilsCrossed,
  BarChart3,
  Users2,
  Handshake,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const SOLUTIONS_DATA = [
  {
    id: 'pos',
    category: 'pos',
    title: 'Restaurant POS Software',
    tagline: 'Order, KOT & table billing',
    badge: 'Hospitality & QSR Suite',
    description:
      'Lightning-fast point-of-sale engineered for restaurants, cafes, food trucks, and multi-outlet dining chains. Handle rush hours with zero friction.',
    accent: '#007a55',
    accentBg: '#dcf5e9',
    badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
    cardShadow: 'card-shadow-emerald',
    icon: UtensilsCrossed,
    link: '/restaurant-pos',
    actionText: 'Explore Restaurant POS',
    features: [
      'Visual table management & floor map billing',
      'Instant Kitchen Order Tickets (KOT) & KDS screen',
      'Split payments, discounts & loyalty wallet sync',
      'Offline billing engine with auto cloud sync',
    ],
  },
  {
    id: 'billsoft',
    category: 'billsoft',
    title: 'Billing Software',
    tagline: 'GST, billing & ledger',
    badge: 'Statutory GST & e-Invoicing',
    description:
      'Enterprise-grade financial accounting and invoicing built specifically for Indian GST and Saudi ZATCA compliance with automated reconciliation.',
    accent: '#2563eb',
    accentBg: '#dbeafe',
    badgeBg: 'bg-blue-50 text-blue-800 border-blue-200/80',
    cardShadow: 'card-shadow-blue',
    icon: BarChart3,
    link: '/billsoft',
    actionText: 'Explore Billing Software',
    features: [
      '1-click IRN e-invoicing & dynamic QR generation',
      'Automated GSTR-1, 2B, 3B filing & reconciliation',
      'Multi-currency ledger & automated bank reconciliation',
      'Real-time inventory valuation & stock aging analytics',
    ],
  },
  {
    id: 'hrms',
    category: 'hrms',
    title: 'HRMS & Payroll Software',
    tagline: 'Staff, biometric & payroll',
    badge: 'Workforce & Statutory Compliance',
    description:
      'All-in-one human resource suite from recruitment and attendance tracking to biometric automation and 1-click statutory payroll dispatch.',
    accent: '#7c3aed',
    accentBg: '#ede9fe',
    badgeBg: 'bg-purple-50 text-purple-800 border-purple-200/80',
    cardShadow: 'card-shadow-purple',
    icon: Users2,
    link: '/hrms',
    actionText: 'Explore HRMS & Payroll',
    features: [
      'Biometric machine integration & mobile GPS check-in',
      'Automated salary slips with PF, ESI, TDS & WPS compliance',
      'Leave approval hierarchies & overtime calculations',
      'Employee self-service portal with mobile app access',
    ],
  },
  {
    id: 'crm',
    category: 'crm',
    title: 'CRM & Sales Management',
    tagline: 'Leads & visual pipeline',
    badge: 'Revenue Velocity Engine',
    description:
      'Close deals faster with visual pipeline tracking, automated lead capture from web forms, WhatsApp integration, and predictive revenue forecasts.',
    accent: '#ea580c',
    accentBg: '#ffedd5',
    badgeBg: 'bg-orange-50 text-orange-800 border-orange-200/80',
    cardShadow: 'card-shadow-orange',
    icon: Handshake,
    link: '/crm',
    actionText: 'Explore CRM & Sales',
    features: [
      'Visual drag-and-drop Kanban deal pipeline',
      'Omnichannel lead capture with WhatsApp & Email sync',
      'Automated task reminders & follow-up escalations',
      'Sales team performance metrics & commission tracking',
    ],
  },
];

export default function CoreSolutionsGrid({ activeTab, onTabChange, onOpenModal }) {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      import('aos').then((m) => {
        const aos = m.default || m;
        aos?.refresh?.();
      });
    }
  }, [activeTab]);

  const filteredSolutions =
    activeTab === 'all'
      ? SOLUTIONS_DATA
      : SOLUTIONS_DATA.filter((item) => item.category === activeTab);

  return (
    <section id="core-modules" className="pt-12 pb-16 sm:pt-14 sm:pb-20 bg-white relative scroll-mt-20">
      <div className="site-container">
        {/* Section Header */}
        <div data-aos="fade-up" data-aos-duration="600" className="section-header text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="section-eyebrow">CORE MODULES</div>
          <h2>
            <span>Modular by Design. Powerful as One.</span>
          </h2>
          <p className="max-w-2xl mx-auto">
            Choose individual modules to resolve immediate operational bottlenecks, or deploy the complete suite as your comprehensive enterprise backbone.
          </p>
        </div>

        {/* Inline Module Filter Bar (Synced with Hero Pills) */}
        {onTabChange && (
          <div data-aos="fade-up" data-aos-delay="100" data-aos-duration="600" className="mb-8 sm:mb-10 flex flex-wrap items-center justify-center gap-2">
            {SOLUTION_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${isActive
                      ? 'bg-[#007a55] text-white shadow-sm'
                      : 'bg-slate-50 text-slate-700 hover:bg-emerald-50 hover:text-[#007a55] border border-slate-200'
                    }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        {/* 4 Core Solutions Grid - Aligned to full site-container width (no extra left/right whitespace) */}
        <div
          className={`grid gap-6 sm:gap-8 items-stretch w-full ${filteredSolutions.length === 1
              ? 'grid-cols-1 max-w-2xl mx-auto'
              : 'grid-cols-1 md:grid-cols-2'
            }`}
        >
          {filteredSolutions.map((sol, idx) => {
            const Icon = sol.icon;

            return (
              <div
                key={sol.id}
                data-aos="fade-up"
                data-aos-delay={(idx % 2) * 120 + 80}
                data-aos-duration="600"
                className={`card-ecosystem rounded-2xl p-6 sm:p-8 bg-white border ${sol.cardShadow} flex flex-col justify-between group`}
              >
                <div>
                  {/* Card Header: Icon + Badge */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 shadow-2xs"
                      style={{ background: sol.accentBg, color: sol.accent }}
                    >
                      <Icon size={24} strokeWidth={2.2} />
                    </div>

                    <span
                      className={`text-xs font-mono font-semibold px-2.5 py-1 rounded-lg border ${sol.badgeBg} truncate max-w-[200px]`}
                    >
                      {sol.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="mb-1">
                    <span>{sol.title}</span>
                  </h3>
                  <span className="text-xs text-slate-500 font-medium block mb-3">
                    {sol.tagline}
                  </span>

                  {/* Description (Native paragraph conforming to GEMINI.md) */}
                  <p className="mb-5">
                    {sol.description}
                  </p>

                  {sol.id === 'pos' && (
                    <p className="-mt-3 mb-4 text-xs">
                      <Link
                        href="/sa/restaurant-pos"
                        className="font-semibold text-[#007a55] hover:underline"
                      >
                        Saudi Arabia edition (Arabic RTL &amp; ZATCA Phase 2) &rarr;
                      </Link>
                    </p>
                  )}

                  {/* Key Capabilities Checklist */}
                  <div className="pt-2 mb-6 border-t border-slate-100">
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-2">
                      Key Highlights
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {sol.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2
                            size={14}
                            className="shrink-0 mt-0.5"
                            style={{ color: sol.accent }}
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-3">
                  <Link
                    href={sol.link}
                    className="btn-shimmer border border-transparent border-t-white/40 w-full sm:flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-5 rounded-xl text-xs sm:text-sm font-bold text-white transition-all shadow-md hover:scale-[1.01]"
                    style={{ background: sol.accent }}
                  >
                    <span>{sol.actionText}</span>
                    <ArrowRight size={14} />
                  </Link>

                  <button
                    type="button"
                    onClick={() => onOpenModal?.('demo', sol.title)}
                    className="btn-brand-secondary w-full sm:w-auto py-3 px-5 text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer"
                  >
                    Demo
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
