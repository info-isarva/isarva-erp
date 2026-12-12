'use client';

import React from 'react';
import {
  CheckCircle2,
  Cpu,
  FlaskConical,
  Hammer,
  Package,
  Settings,
  Utensils,
} from 'lucide-react';

const SUB_VERTICALS = [
  {
    icon: Settings,
    title: 'Discrete Manufacturing',
    tag: 'Machinery & Auto Parts',
    description:
      'Manage multi-level assemblies, serial-numbered components, engineering revisions, and make-to-order job schedules.',
    bullets: ['Multi-level BOM revisions', 'Serial & warranty tracking', 'Assembly line routing'],
    shadowClass: 'card-shadow-blue',
    borderClass: 'border-blue-200/80',
    iconClass: 'bg-blue-50 text-blue-600 border-blue-200/80',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    icon: FlaskConical,
    title: 'Process & Batch Production',
    tag: 'Chemicals & Pharma',
    description:
      'Formulate recipe-based batches with yield percentages, co-products, expiry controls, and lot-wise COA documentation.',
    bullets: ['Formula & recipe scaling', 'Batch expiry & FIFO rules', 'Lab QC inspection logs'],
    shadowClass: 'card-shadow-purple',
    borderClass: 'border-purple-200/80',
    iconClass: 'bg-purple-50 text-purple-600 border-purple-200/80',
    badgeClass: 'bg-purple-50 text-purple-700 border-purple-200',
  },
  {
    icon: Hammer,
    title: 'Engineering & Fabrication',
    tag: 'CNC & Metal Works',
    description:
      'Quote custom fabrication jobs accurately, track sheet/bar raw material offcuts, and manage vendor plating or heat treatment.',
    bullets: ['Custom job costing', 'Subcontracting challans', 'Offcut & scrap tracking'],
    shadowClass: 'card-shadow-orange',
    borderClass: 'border-orange-200/80',
    iconClass: 'bg-orange-50 text-orange-600 border-orange-200/80',
    badgeClass: 'bg-orange-50 text-orange-700 border-orange-200',
  },
  {
    icon: Cpu,
    title: 'Electronics & Assembly',
    tag: 'PCB & Appliances',
    description:
      'Handle high-SKU component kits, vendor kitting shortages, barcode serialization, and multi-stage functional testing.',
    bullets: ['Alternate component BOMs', 'Barcode serial trace', 'Burn-in & QA test gates'],
    shadowClass: 'card-shadow-indigo',
    borderClass: 'border-indigo-200/80',
    iconClass: 'bg-indigo-50 text-indigo-600 border-indigo-200/80',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    icon: Utensils,
    title: 'FMCG & Food Processing',
    tag: 'Food & Beverage',
    description:
      'Scale daily production batches, track raw ingredient shelf life, manage packaging UOMs, and sync distributor dispatch.',
    bullets: ['Shelf-life & batch alerts', 'Multi-pack UOM conversion', 'Distributor E-Way bills'],
    shadowClass: 'card-shadow-emerald',
    borderClass: 'border-emerald-200/80',
    iconClass: 'bg-emerald-50 text-[#007a55] border-emerald-200/80',
    badgeClass: 'bg-emerald-50 text-[#007a55] border-emerald-200',
  },
  {
    icon: Package,
    title: 'Plastics, Packaging & Textiles',
    tag: 'Molding & Rolls',
    description:
      'Optimize shift-based molding presses, convert weight-to-unit stock, track dye/resin lots, and minimize changeover waste.',
    bullets: ['Mold & machine runtime', 'Dual UOM (Kg / Pcs / Roll)', 'Shift yield reporting'],
    shadowClass: 'card-shadow-teal',
    borderClass: 'border-teal-200/80',
    iconClass: 'bg-teal-50 text-teal-600 border-teal-200/80',
    badgeClass: 'bg-teal-50 text-teal-700 border-teal-200',
  },
];

export default function ManufacturingSubVerticals() {
  return (
    <section className="section-padding bg-white border-b border-slate-200/70 relative">
      <div className="site-container">
        <div className="section-header">
          <span className="section-eyebrow">BUILT FOR YOUR FACTORY MODEL</span>
          <h2>Tailored Across Manufacturing Sub-Verticals</h2>
          <p>
            Whether you build custom engineered equipment, process chemical batches, or assemble high-volume consumer goods, ISARVA adapts to your floor rules without heavy customization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {SUB_VERTICALS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`rounded-2xl bg-white border p-6 text-left flex flex-col justify-between ${item.borderClass} ${item.shadowClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${item.iconClass}`}
                    >
                      <Icon size={21} strokeWidth={2.2} />
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full border text-xs font-bold ${item.badgeClass}`}
                    >
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mb-2">{item.title}</h3>
                  <p className="mb-5">{item.description}</p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-slate-100">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700 text-left"
                    >
                      <CheckCircle2 size={15} className="text-[#007a55] shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
