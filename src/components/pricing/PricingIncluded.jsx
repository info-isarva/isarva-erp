import React from 'react';
import { Rocket, ShieldCheck, Headphones, RefreshCw, Lock, Smartphone } from 'lucide-react';
import { PRICING_INCLUDED } from '../../lib/content/pricing';

const ICONS = { Rocket, ShieldCheck, Headphones, RefreshCw, Lock, Smartphone };

export default function PricingIncluded() {
  return (
    <section className="section-padding bg-white">
      <div className="site-container relative z-10">
        <div className="section-header" data-aos="fade-up">
          <span className="section-eyebrow">In every plan</span>
          <h2>Included at no extra cost</h2>
          <p>No hidden setup fees. Every ISARVA plan comes with the essentials to go live with confidence.</p>
        </div>

        {/* One calm panel (not separate cards) so it reads differently from the add-on cards below */}
        <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-brand-50 via-white to-white card-shadow-faq-emerald p-5 sm:p-10" data-aos="fade-up">
          <div className="absolute inset-0 bg-mesh-green opacity-40 pointer-events-none" aria-hidden="true" />
          <ul className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6 sm:gap-y-8 text-left">
            {PRICING_INCLUDED.map((item, i) => {
              const Icon = ICONS[item.icon] || Rocket;
              return (
                <li key={item.title} className="flex items-start gap-4 min-w-0" data-aos="fade-up" data-aos-delay={100 + i * 70}>
                  <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shrink-0">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3>{item.title}</h3>
                    <p className="mt-1">{item.desc}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
