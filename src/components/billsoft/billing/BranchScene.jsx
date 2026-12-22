'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, KeyRound, Lock, Store, Warehouse, Building2 } from 'lucide-react';

// One user, three branches and a permission panel, acting out each point:
// 0 roles change what the user may do, 1 the user is linked to branches, 2 one login moves between branches.
export const BRANCH_BEATS = [
  [1400, 2800],
  [700, 1400, 2100],
  [900, 1800, 2700],
];

const SPRING = { type: 'spring', stiffness: 300, damping: 24 };
const SOFT = { duration: 0.45, ease: [0.22, 1, 0.36, 1] };

const ROLES = ['Owner', 'Accountant', 'Cashier'];
const ACTIONS = ['View', 'Create', 'Delete'];
// What each role may do, per module: [view, create, delete]
const MODULES = [
  { name: 'Sales', rights: [[1, 1, 1], [1, 1, 0], [1, 1, 0]] },
  { name: 'Purchase', rights: [[1, 1, 1], [1, 1, 0], [0, 0, 0]] },
  { name: 'Reports', rights: [[1, 1, 1], [1, 0, 0], [0, 0, 0]] },
  { name: 'Settings', rights: [[1, 1, 1], [0, 0, 0], [0, 0, 0]] },
];

const BRANCHES = [
  { icon: Building2, name: 'Head Office', city: 'Bengaluru', sales: '₹1.24L' },
  { icon: Store, name: 'Retail Store', city: 'Mysuru', sales: '₹68.4K' },
  { icon: Warehouse, name: 'Warehouse', city: 'Hubli', sales: '₹42.9K' },
];

function Toggle({ on, delay }) {
  return (
    <span className={`flex h-4 w-7 items-center rounded-full p-0.5 transition-colors duration-300 ${on ? 'bg-billsoft' : 'bg-slate-300'}`}>
      <motion.span initial={false} animate={{ x: on ? 12 : 0 }} transition={{ ...SPRING, delay }} className="h-3 w-3 rounded-full bg-white" />
    </span>
  );
}

export default function BranchScene({ step, phase }) {
  const role = step === 0 ? Math.min(phase, 2) : 1;
  // Branch states: linked to the user, and the one being viewed
  const linked = BRANCHES.map((_, i) => {
    if (step === 1) return i < 2 && phase > i;
    return i < 2 || step === 2;
  });
  const blocked = step === 1 && phase >= 3;
  const viewing = step === 2 ? Math.min(Math.max(phase - 1, 0), 2) : -1;
  const focusPanel = step === 0;

  return (
    <div className="overflow-hidden rounded-3xl border border-indigo-100 bg-white card-shadow-indigo" role="img" aria-label="One user with a role, linked to several branches, using one login">
      <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-4 py-2.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        <span className="ml-3 truncate text-xs font-semibold text-slate-500">
          Settings <span className="text-slate-300">/</span> <span className="text-billsoft">Users &amp; Branches</span>
        </span>
      </div>

      <div className="p-4 sm:p-5" aria-hidden="true">
        {/* The user, their role and their single login */}
        <div className="flex items-center gap-2 rounded-2xl bg-indigo-50 p-2.5 sm:gap-3 sm:p-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white sm:h-11 sm:w-11 sm:text-sm">PS</span>
          <span className="min-w-0 grow">
            <span className="block truncate text-sm font-bold text-slate-900">Priya Sharma</span>
            <span className="flex items-center gap-1 whitespace-nowrap text-xs text-slate-500">
              <KeyRound size={12} className="shrink-0" />
              One login
            </span>
          </span>
          <AnimatePresence mode="wait" initial={false}>
            {step === 2 ? (
              <motion.span
                key={`view-${viewing}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="flex shrink-0 items-center gap-1 rounded-lg border border-indigo-200 bg-white px-2 py-1.5 text-xs font-bold text-indigo-700"
              >
                {BRANCHES[viewing].city}
                <ChevronDown size={13} />
              </motion.span>
            ) : (
              <motion.span
                key={`role-${role}`}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.25 }}
                className="shrink-0 rounded-full bg-billsoft px-3 py-1 text-xs font-bold text-white"
              >
                {ROLES[role]}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Links from the user down to each branch */}
        <div className="relative hidden h-6 sm:block">
          <span className="absolute left-1/2 top-0 h-3 w-0.5 -translate-x-1/2 bg-indigo-300" />
          <span className="absolute top-3 h-0.5 bg-slate-200" style={{ left: '16.67%', right: '16.67%' }} />
          {[0, 1, 2].map((i) => (
            <span key={i} className="absolute top-3 h-3 w-0.5 -translate-x-1/2 bg-slate-200" style={{ left: `${16.67 + i * 33.33}%` }}>
              <motion.span
                className="block h-full w-full origin-top bg-indigo-600"
                initial={false}
                animate={{ scaleY: linked[i] ? 1 : 0 }}
                transition={SOFT}
              />
            </span>
          ))}
        </div>

        {/* Branches */}
        <div className="mt-3 grid grid-cols-1 gap-2 sm:mt-0 sm:grid-cols-3 sm:gap-3">
          {BRANCHES.map(({ icon: Icon, name, city, sales }, i) => {
            const isLinked = linked[i];
            const isViewing = i === viewing;
            const isBlocked = blocked && i === 2;
            return (
              <motion.div
                key={name}
                initial={false}
                animate={{ scale: isViewing ? 1.03 : 1, opacity: isLinked || isBlocked ? 1 : 0.5 }}
                transition={SPRING}
                className={`relative flex items-center gap-3 rounded-xl border px-3 py-2 text-left transition-colors duration-300 sm:block sm:p-3 sm:text-center ${isViewing ? 'border-indigo-600 bg-indigo-600 text-white' : isLinked ? 'border-indigo-200 bg-white' : 'border-dashed border-slate-300 bg-slate-50'}`}
              >
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg sm:mx-auto transition-colors duration-300 ${isViewing ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-600'}`}>
                  <Icon size={16} />
                </span>
                <span className="min-w-0 grow sm:mt-1.5 sm:block">
                  <span className={`block text-xs font-bold leading-tight ${isViewing ? 'text-white' : 'text-slate-900'}`}>{name}</span>
                  <span className={`block truncate text-xs ${isViewing ? 'text-indigo-100' : 'text-slate-500'}`}>{city}</span>
                </span>
                <span className={`shrink-0 text-right text-xs font-bold sm:mt-1 sm:block sm:text-center ${isViewing ? 'text-white' : 'text-slate-400'}`}>
                  {step === 2 ? `Today ${sales}` : isBlocked ? 'No access' : isLinked ? 'Assigned' : 'Not assigned'}
                </span>
                {isLinked && step === 1 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={SPRING}
                    className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white"
                  >
                    <Check size={12} />
                  </motion.span>
                )}
                {isBlocked && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={SPRING}
                    className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-slate-500 text-white"
                  >
                    <Lock size={11} />
                  </motion.span>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Permission page for the user's role */}
        <motion.div
          initial={false}
          animate={{ opacity: focusPanel ? 1 : 0.55 }}
          transition={SOFT}
          className={`mt-4 rounded-2xl border p-3 transition-colors duration-300 sm:p-4 ${focusPanel ? 'border-blue-200 bg-blue-50' : 'border-slate-200 bg-white'}`}
        >
          <div className="mb-2 grid grid-cols-12 items-center gap-2 text-xs font-semibold text-slate-400">
            <span className="col-span-3 sm:col-span-6"><span className="hidden sm:inline">Permissions · </span>{ROLES[role]}</span>
            {ACTIONS.map((action) => (
              <span key={action} className="col-span-3 text-center sm:col-span-2">{action}</span>
            ))}
          </div>
          {MODULES.map(({ name, rights }, row) => (
            <div key={name} className="grid grid-cols-12 items-center gap-2 border-t border-slate-200 py-1.5">
              <span className="col-span-3 text-xs font-bold text-slate-700 sm:col-span-6 sm:text-sm">{name}</span>
              {rights[role].map((on, col) => (
                <span key={ACTIONS[col]} className="col-span-3 flex justify-center sm:col-span-2">
                  <Toggle on={Boolean(on)} delay={(row * 3 + col) * 0.03} />
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
