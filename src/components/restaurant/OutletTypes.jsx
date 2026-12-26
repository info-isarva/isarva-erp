'use client';

import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { SectionHead, useBeats } from '../billsoft/billing/shared';
import { CafeShop, CloudKitchenShop, FineDiningShop, QuickServeShop } from './ShopFronts';
import { CafeScreen, CloudKitchenScreen, FineDiningScreen, QuickServeScreen } from './OutletScreens';

const outletsFor = (country) => {
  const apps = country === 'SA' ? 'HungerStation, Jahez, Keeta' : 'Swiggy, Zomato';
  return [
    {
      name: 'Fine dining', Shop: FineDiningShop, Screen: FineDiningScreen,
      start: 'Your rooms, laid out as they are', end: 'Tables 4 and 5 joined for a party of 8',
      title: 'See every room at once',
      points: ['Tables grouped by hall, family, outdoor and VIP', 'Move guests or join tables with one tap', 'Split the bill by guest or by amount'],
    },
    {
      name: 'Fast food', Shop: QuickServeShop, Screen: QuickServeScreen,
      start: 'Tap the items', end: 'Order 48 sent to the kitchen',
      title: 'Keep the queue moving',
      points: ['A quick counter screen with very few taps', 'Add-ons such as extra cheese in one tap', 'Drive-thru orders by number plate and phone number', 'Keeps billing even when the internet drops'],
    },
    {
      name: 'Café', Shop: CafeShop, Screen: CafeScreen,
      start: 'Pick a size', end: '7 of 10 visits on this guest’s card',
      title: 'Sizes, snacks and regulars',
      points: ['Drink sizes and prices under one item', 'Breakfast, lunch and dinner menus that change by the clock', 'Scan packed snacks and bakery boxes', 'Points, visit cards and birthday rewards'],
    },
    {
      name: 'Cloud kitchen', Shop: CloudKitchenShop, Screen: CloudKitchenScreen,
      start: 'Waiting for orders', end: 'Delivered, and the cash is handed in',
      title: 'Every delivery app in one list',
      points: [`${apps} and your own online menu together`, 'Set different prices for the delivery apps', 'Follow your own rider until the cash is handed in'],
    },
  ];
};

const BEATS = [[1400, 2800], [1000, 1900, 2800, 3700, 4700], [1100, 2400, 3700], [900, 1800, 2700, 3900, 5000, 6100, 7200]];
const STAY = [7500, 7500, 7500, 10000];

export default function OutletTypes({ country = 'IN' }) {
  const [open, setOpen] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [stageRef, phase, playing] = useBeats(open, BEATS);
  const outlets = outletsFor(country);

  useEffect(() => {
    if (!playing || pinned || hovering) return undefined;
    const timer = setTimeout(() => setOpen((i) => (i + 1) % BEATS.length), STAY[open]);
    return () => clearTimeout(timer);
  }, [open, playing, pinned, hovering]);

  const { Screen, name, start, end } = outlets[open];
  const finished = phase >= BEATS[open].length;

  return (
    <section id="outlet-types" className="section-padding bg-white">
      <div className="site-container">
        <SectionHead
          label="Your Kind of Place"
          title="Fits the Way You Serve"
          tagline="Choose a place on the street to see how the screen changes."
        />

        <div ref={stageRef} onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}>
          <div className="mx-auto grid max-w-4xl grid-cols-4 gap-1 border-b-4 border-slate-400 sm:gap-8">
            {outlets.map(({ name: label, Shop }, i) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setPinned(true);
                  setOpen(i);
                }}
                aria-pressed={i === open}
                className="group flex min-w-0 flex-col justify-end text-center"
              >
                <span className={`mb-1 text-xs font-bold transition-colors duration-300 sm:mb-2 sm:text-base ${i === open ? 'text-slate-900' : 'text-slate-600 group-hover:text-slate-900'}`}>{label}</span>
                <Shop lit={i === open} />
              </button>
            ))}
          </div>

          <div className="mx-auto mt-8 grid max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="text-left lg:col-span-5">
              <div className="grid">
                {outlets.map(({ name: label, title, points }, i) => (
                  <div key={label} aria-hidden={i !== open} className={`col-start-1 row-start-1 transition-opacity duration-300 ${i === open ? '' : 'invisible opacity-0'}`}>
                    <h3>{title}</h3>
                    <ul className="mt-3 space-y-2.5 text-base text-slate-700">
                      {points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <Check size={18} className="mt-1 shrink-0 text-brand-500" aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl card-shadow-emerald lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border-4 border-orange-300 bg-white text-left">
                <div className="h-60 p-3 sm:h-72 sm:p-5">
                  <Screen key={name} phase={phase} country={country} />
                </div>
                <div className={`px-4 py-3 text-sm font-bold text-white transition-colors duration-500 sm:px-5 sm:text-base ${finished ? 'bg-brand-600' : 'bg-crm-dark'}`} aria-live={pinned ? 'polite' : 'off'}>
                  {finished ? end : start}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
