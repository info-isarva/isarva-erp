'use client';

import React from 'react';
import Image from 'next/image';
import { QrCode, Car, Zap, Barcode } from 'lucide-react';
import { withSaudiCopy, SAUDI_ORDER_MODES } from '../../lib/content/pos-saudi';

export default function PosOutlets({ countryCode = 'IN' }) {
  const isSaudi = countryCode === 'SA';

  const outlets = [
    { title: 'Food Courts & Canteens', image: '/images/pos/outlets/outlet-food-court.jpg' },
    { title: 'Café & Coffee Shops', image: '/images/pos/outlets/outlet-cafe.jpg' },
    { title: 'Fine Dining', image: '/images/pos/outlets/outlet-fine-dine.jpg' },
    { title: 'Bar & Lounges', image: '/images/pos/outlets/outlet-bar.jpg' },
    { title: 'Pizzerias', image: '/images/pos/outlets/outlet-pizza.jpg' },
    { title: 'QSR & Fast Food', image: '/images/pos/outlets/outlet-qsr.jpg' },
    { title: 'Desserts & Sweets', image: '/images/pos/outlets/outlet-desserts.jpg' },
    { title: 'Large Multi-Chains', image: '/images/pos/outlets/outlet-chains.jpg' },
    { title: 'Bakery & Pastry', image: '/images/pos/outlets/outlet-bakery.jpg' },
    { title: 'Cloud Kitchens', image: '/images/pos/outlets/outlet-cloud-kitchen.jpg' },
  ];

  const orderModes = [
    {
      icon: QrCode,
      title: 'Guest QR Table Ordering',
      text: isSaudi
        ? 'Seated guests scan a table QR code on their phone to browse the bilingual menu and send orders straight to the kitchen.'
        : 'Seated guests scan a table QR code on their phone to browse the menu and send orders straight to the kitchen.',
      shadow: 'card-shadow-emerald',
      border: 'border-emerald-200/80',
      iconBg: 'bg-emerald-100 text-emerald-700',
    },
    {
      icon: Car,
      title: 'Drive-Thru Ordering',
      text: 'Records the customer’s vehicle number plate and phone number for fast car-lane service and quick handoff.',
      shadow: 'card-shadow-blue',
      border: 'border-blue-200/80',
      iconBg: 'bg-blue-100 text-blue-700',
    },
    {
      icon: Zap,
      title: 'Quick Serve Counter Mode',
      text: 'Extra-fast counter billing with minimal taps built for cafés, bakeries, juice bars, and food trucks.',
      shadow: 'card-shadow-orange',
      border: 'border-amber-200/80',
      iconBg: 'bg-amber-100 text-amber-700',
    },
    {
      icon: Barcode,
      title: 'Barcode Scanning Mode',
      text: 'Scan packaged snacks, bottled drinks, or bakery boxes with a barcode scanner for instant retail billing.',
      shadow: 'card-shadow-purple',
      border: 'border-purple-200/80',
      iconBg: 'bg-purple-100 text-purple-700',
    },
  ];

  return (
    <section id="outlets" className="section-padding bg-slate-50/70 scroll-mt-20">
      <div className="site-container">

        {/* Section Header */}
        <div data-aos="fade-up" data-aos-duration="600" className="section-header">
          <div className="section-eyebrow mb-3">
            Tailored Formats
          </div>
          <h2 className="mb-4 capitalize">
            Built for Every Type of{' '}
            <span className="bg-gradient-to-r from-[#059669] via-[#007a55] to-[#0d9488] bg-clip-text text-transparent">
              Food Business
            </span>
          </h2>
          <p className="max-w-2xl mx-auto">
            {isSaudi
              ? 'Whether you run a specialty café in Riyadh or a 50-branch restaurant chain across Saudi Arabia, ISARVA adapts to your floor, menu, and bilingual workflow.'
              : 'Whether you operate a single boutique café counter or a 50-branch restaurant chain across India, ISARVA adapts to your floor structure, menu, and service workflow.'}
          </p>
        </div>

        {/* 10 Outlets Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6">
          {outlets.map((outlet, idx) => (
            <div
              key={idx}
              data-aos="fade-up"
              data-aos-delay={(idx % 5) * 70 + 80}
              data-aos-duration="600"
              className="card-shadow-emerald flex flex-col items-center text-center p-3.5 sm:p-5 rounded-2xl bg-white border border-emerald-200/70 group"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-emerald-100 shadow-md mb-4 bg-emerald-50 shrink-0">
                <Image
                  src={outlet.image}
                  alt={outlet.title}
                  width={192}
                  height={192}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 block"
                  loading="lazy"
                />
              </div>
              <h3 className="as-h4 line-clamp-2">
                {outlet.title}
              </h3>
            </div>
          ))}
        </div>

        {/* Extra Order Channels Highlight */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {(isSaudi ? withSaudiCopy(orderModes, SAUDI_ORDER_MODES) : orderModes).map((mode, idx) => {
            const Icon = mode.icon;
            return (
              <div
                key={mode.title}
                data-aos="fade-up"
                data-aos-delay={idx * 80 + 100}
                data-aos-duration="600"
                className={`${mode.shadow} ${mode.border} rounded-2xl border bg-white p-5 text-left flex flex-col`}
              >
                <span className={`mb-3.5 flex h-11 w-11 items-center justify-center rounded-xl ${mode.iconBg}`}>
                  <Icon size={21} aria-hidden="true" />
                </span>
                <h3 className="mb-2">{mode.title}</h3>
                <p>{mode.text}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
