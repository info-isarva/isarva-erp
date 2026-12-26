import React from 'react';
import { Check, ScanBarcode } from 'lucide-react';

const MONEY = {
  IN: (n) => `₹${n.toLocaleString('en-IN')}`,
  SA: (n) => `SAR ${n.toLocaleString('en-US')}`,
};
const pick = (country, india, saudi) => (country === 'SA' ? saudi : india);
const moneyOf = (country) => MONEY[country] || MONEY.IN;

const STATUS = {
  free: 'border-2 border-brand-500 bg-white text-brand-700',
  dining: 'border-2 border-amber-400 bg-amber-400 text-slate-900',
  bill: 'border-2 border-rose-400 bg-rose-400 text-slate-900',
};
const AREAS = [
  { name: 'Main hall', tables: [['1', 'dining'], ['2', 'free'], ['3', 'bill']] },
  { name: 'Family', tables: [['4', 'free'], ['5', 'free'], ['6', 'dining']] },
  { name: 'Outdoor', tables: [['7', 'dining'], ['8', 'free']] },
  { name: 'VIP', tables: [['9', 'dining']] },
];

export function FineDiningScreen({ phase }) {
  return (
    <div className="grid h-full grid-cols-2 gap-2 sm:gap-3">
      {AREAS.map(({ name, tables }) => {
        const merged = name === 'Family' && phase >= 1;
        const shown = merged ? [['4 + 5', phase >= 2 ? 'dining' : 'free'], tables[2]] : tables;
        return (
          <div key={name} className="rounded-lg bg-slate-100 p-2.5 sm:p-3.5">
            <span className="block text-xs font-semibold text-slate-600 sm:text-sm">{name}</span>
            <span className="mt-2 flex flex-wrap gap-1.5 sm:gap-2.5">
              {shown.map(([label, status]) => (
                <span key={label} className={`flex h-8 items-center justify-center rounded-md text-xs font-bold transition-colors duration-500 sm:h-11 sm:text-base ${label.length > 1 ? 'w-16 sm:w-24' : 'w-8 sm:w-11'} ${STATUS[status]}`}>{label}</span>
              ))}
            </span>
          </div>
        );
      })}
    </div>
  );
}

const quickItems = (country) =>
  pick(
    country,
    [['Veg burger', 120], ['Chicken wrap', 160], ['Fries', 90], ['Cola', 60], ['Nuggets', 140], ['Milkshake', 130]],
    [['Beef burger', 24], ['Chicken wrap', 20], ['Fries', 10], ['Cola', 6], ['Nuggets', 18], ['Milkshake', 16]],
  );
const TAPS = [0, 2, 3]; // burger, fries, cola

export function QuickServeScreen({ phase, country }) {
  const money = moneyOf(country);
  const items = quickItems(country);
  const tapped = TAPS.slice(0, phase);
  const extra = phase >= 4; // extra cheese on the burger
  const total = tapped.reduce((sum, i) => sum + items[i][1], extra ? pick(country, 30, 3) : 0);
  return (
    <div className="flex h-full flex-col gap-2 sm:gap-3">
      <div className="grid flex-1 grid-cols-3 gap-2 sm:gap-3">
        {items.map(([name, price], i) => {
          const on = tapped.includes(i);
          return (
            <span key={name} className={`flex flex-col justify-between rounded-lg p-2 transition-colors duration-300 sm:p-3 ${on ? 'bg-crm-dark text-white' : 'bg-orange-50 text-slate-900'}`}>
              <span className="text-xs font-bold sm:text-base">{name}</span>
              <span className="text-xs tabular-nums sm:text-sm">{money(price)}</span>
            </span>
          );
        })}
      </div>
      <span className="flex items-center justify-between rounded-lg bg-slate-100 px-3 py-2.5 font-bold text-slate-900 sm:px-4">
        <span className="text-sm sm:text-base">
          Order 48
          <span className={`ml-2 rounded-full bg-orange-200 px-2 py-0.5 text-xs transition-opacity duration-300 sm:text-sm ${extra ? 'opacity-100' : 'opacity-0'}`}>+ Extra cheese</span>
        </span>
        <span className="text-lg tabular-nums sm:text-2xl">{money(total)}</span>
      </span>
    </div>
  );
}

export function CafeScreen({ phase, country }) {
  const money = moneyOf(country);
  const sizes = pick(country, [['Small', 140], ['Medium', 170], ['Large', 200]], [['Small', 12], ['Medium', 15], ['Large', 18]]);
  const visits = phase >= 3 ? 7 : 6;
  return (
    <div className="flex h-full flex-col justify-between gap-2.5">
      <div>
        <span className="flex items-center justify-between gap-2 text-sm font-bold text-slate-900 sm:text-base">
          Cappuccino
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs sm:text-sm">Breakfast menu</span>
        </span>
        <span className="mt-1.5 grid grid-cols-3 gap-2">
          {sizes.map(([name, price], i) => (
            <span key={name} className={`rounded-lg px-2 py-2 text-xs transition-colors duration-300 sm:px-3 sm:text-sm ${i === 1 && phase >= 1 ? 'bg-teal-700 text-white' : 'bg-teal-50 text-slate-800'}`}>
              <span className="block font-bold">{name}</span>
              <span className="tabular-nums">{money(price)}</span>
            </span>
          ))}
        </span>
      </div>
      <span className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-colors duration-300 ${phase >= 2 ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-700'}`}>
        <ScanBarcode size={24} className="shrink-0" aria-hidden="true" />
        <span className="flex-1 text-sm font-bold">{phase >= 2 ? 'Cookie box' : 'Scan a packed item'}</span>
        {phase >= 2 && <span className="text-sm font-bold tabular-nums">{money(pick(country, 250, 22))}</span>}
      </span>
      <span className="block">
        <span className="block text-xs font-semibold text-slate-600 sm:text-sm">Visit card</span>
        <span className="mt-1.5 grid max-w-sm grid-cols-10 gap-1 sm:gap-2">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} className={`flex aspect-square items-center justify-center rounded-full border-2 transition-colors duration-500 ${i < visits ? 'border-teal-700 bg-teal-700 text-white' : 'border-slate-300'}`}>
              {i < visits && <Check size={12} strokeWidth={3.5} aria-hidden="true" />}
            </span>
          ))}
        </span>
      </span>
    </div>
  );
}

const TRIP = ['Rider chosen', 'On the way', 'Delivered', 'Cash handed in'];

export function CloudKitchenScreen({ phase, country }) {
  const money = moneyOf(country);
  const orders = pick(
    country,
    [['Swiggy', '2 biryani, 1 raita', 640], ['Zomato', '1 thali, 2 lassi', 420], ['Your website', '3 rolls', 390]],
    [['HungerStation', '2 kabsa, 1 salad', 118], ['Jahez', '1 grill box', 85], ['Your online menu', '3 shawarma', 48]],
  );
  return (
    <div className="flex h-full flex-col gap-2 sm:gap-3">
      {orders.map(([app, items, amount], i) => {
        const inNow = i < phase;
        return (
          <span key={app} className={`flex flex-1 items-center gap-3 rounded-lg px-3 transition-colors duration-500 sm:px-4 ${inNow ? 'bg-blue-50' : 'border-2 border-dashed border-slate-200'}`}>
            {inNow ? (
              <>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-slate-900 sm:text-lg">{app}</span>
                  <span className="block text-xs text-slate-600 sm:text-sm">{items}</span>
                </span>
                <span className="whitespace-nowrap text-sm font-bold tabular-nums text-slate-900 sm:text-lg">{money(amount)}</span>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white sm:h-9 sm:w-9"><Check size={16} strokeWidth={3} aria-hidden="true" /></span>
              </>
            ) : (
              <span className="text-sm text-slate-600">Waiting for the next order</span>
            )}
          </span>
        );
      })}
      <span className={`rounded-lg px-3 py-2 transition-colors duration-500 sm:px-4 ${phase >= 4 ? 'bg-violet-100' : 'bg-slate-100'}`}>
        <span className="flex justify-between gap-2 text-xs font-bold text-slate-900 sm:text-sm">
          <span>Your rider</span>
          <span>{phase >= 4 ? TRIP[Math.min(phase - 4, 3)] : 'Waiting'}</span>
        </span>
        <span className="mt-1.5 grid grid-cols-4 gap-1" aria-hidden="true">
          {TRIP.map((stop, i) => <span key={stop} className={`h-1.5 rounded-full transition-colors duration-500 ${phase >= i + 4 ? 'bg-violet-600' : 'bg-slate-300'}`} />)}
        </span>
      </span>
    </div>
  );
}
