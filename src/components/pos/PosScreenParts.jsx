import React from 'react';
import { BarChart3, Bike, ChefHat, CreditCard, Home, LayoutGrid, Package, ShoppingBag } from 'lucide-react';

const POS_MENU = [
  ['home', Home],
  ['floor', LayoutGrid],
  ['billing', CreditCard],
  ['takeaway', ShoppingBag],
  ['online', Bike],
  ['kitchen', ChefHat],
  ['stock', Package],
  ['reports', BarChart3],
];

export const money = (amount, isSaudi, decimals = 0) => {
  const text = amount.toLocaleString(isSaudi ? 'en-US' : 'en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return isSaudi ? `SAR ${text}` : `₹${text}`;
};

/** Tablet frame with a side menu and green title bar. `menu` is a list of [key, Icon]. */
export function PosScreen({ label, menu = POS_MENU, active, title, subtitle, aside, children }) {
  return (
    <div role="group" aria-label={label} className="card-shadow-emerald w-full rounded-3xl bg-slate-900 p-2 text-left sm:p-3">
      <div className="flex overflow-hidden rounded-2xl bg-slate-50">
        <div className="hidden w-12 shrink-0 flex-col items-center gap-2 bg-brand-900 py-4 sm:flex" aria-hidden="true">
          {menu.map(([key, Icon]) => (
            <span key={key} className={`flex h-9 w-9 items-center justify-center rounded-lg ${key === active ? 'bg-emerald-600 text-white' : 'text-emerald-200/70'}`}>
              <Icon size={18} />
            </span>
          ))}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3 bg-emerald-700 px-3 py-3 text-white sm:px-4">
            <span className="min-w-0">
              <span className="block truncate text-sm font-bold">{title}</span>
              <span className="block truncate text-xs text-emerald-100">{subtitle}</span>
            </span>
            {aside}
          </div>
          <div className="p-3 sm:p-4">{children}</div>
        </div>
      </div>
    </div>
  );
}

/** Row of equal tabs. `options` is a list of [value, label]. */
export function PosTabs({ options, value, onChange }) {
  return (
    <div className="mb-3 flex gap-1 rounded-xl bg-slate-200/70 p-1">
      {options.map(([key, text]) => (
        <button
          key={key}
          type="button"
          aria-pressed={key === value}
          onClick={() => onChange(key)}
          className={`flex-1 rounded-lg px-1 py-2 text-xs font-bold transition-colors ${key === value ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

/** Dark strip along the bottom of a screen that sums up what is selected. */
export function PosSummary({ title, note, value }) {
  return (
    <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-brand-900 px-3 py-2.5 text-white" aria-live="polite">
      <span className="min-w-0">
        <span className="block text-sm font-bold">{title}</span>
        <span className="block text-xs text-emerald-100">{note}</span>
      </span>
      <span className="shrink-0 text-base font-extrabold">{value}</span>
    </div>
  );
}
