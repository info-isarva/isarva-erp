import React from 'react';
import { ArrowRight } from 'lucide-react';

// What the rings around the tables mean
const STATES = [
  ['bg-emerald-400', 'Free'],
  ['bg-amber-400', 'Occupied'],
  ['bg-rose-400', 'Billing'],
];

// The opening words of the tour; the 3D restaurant stands beside them.
export default function RestaurantHero({ country = 'IN', onOpenModal }) {
  const saudi = country === 'SA';

  return (
    <div className="flex flex-col items-center pb-2 pt-10 text-center lg:items-start lg:p-0 lg:text-left">
      <span className="section-eyebrow mb-4">Restaurant Software</span>
      <h1 className="mb-4">Software That Runs Your Floor</h1>
      <p className="mb-6 max-w-xl">
        From seating guests to printing the bill. See every table by area, send orders to the kitchen, accept{' '}
        {saudi ? 'HungerStation and Jahez' : 'Swiggy and Zomato'} deliveries, track stock and print {saudi ? 'VAT' : 'GST'}-ready receipts, without
        switching between five different apps.
      </p>
      <div className="flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row lg:justify-start">
        <button type="button" onClick={() => onOpenModal('demo')} className="btn-brand-primary w-full sm:w-auto">
          <span>Book a Demo</span>
          <ArrowRight size={17} className="shrink-0" />
        </button>
        <a href="#floor-plan" className="btn-brand-secondary w-full sm:w-auto">
          <span>See How It Works</span>
        </a>
      </div>
      <div className="mt-6 flex justify-center gap-5 text-sm font-semibold text-white lg:mt-8">
        {STATES.map(([dot, name]) => (
          <span key={name} className="flex items-center gap-2">
            <span className={`h-3 w-3 rounded-full ${dot}`} aria-hidden="true" />
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
