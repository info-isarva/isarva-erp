'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Tag } from 'lucide-react';

// Segmented "Yearly | Monthly" control; the green pill slides between options.
const OPTIONS = [
  { id: 'yearly', label: 'Yearly' },
  { id: 'monthly', label: 'Monthly' }
];

export default function BillingSwitch({ billing, onChange, saving = 0 }) {
  const reduce = useReducedMotion();

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <div role="group" aria-label="Billing period" className="inline-flex p-1 rounded-full bg-white border border-slate-200">
        {OPTIONS.map((opt) => {
          const active = billing === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(opt.id)}
              className={`relative min-h-11 px-6 rounded-full text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                active ? 'text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {active && (
                <motion.span
                  layoutId={reduce ? undefined : 'billing-pill'}
                  transition={{ type: 'spring', stiffness: 500, damping: 36 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-500 to-brand-700"
                  aria-hidden="true"
                />
              )}
              <span className="relative">{opt.label}</span>
            </button>
          );
        })}
      </div>

      {/* Only shown once real yearly/monthly prices are set */}
      {saving > 0 && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-sm font-semibold text-amber-700">
          <Tag size={14} aria-hidden="true" />
          Save {saving}%
        </span>
      )}
    </div>
  );
}
