'use client';

import React from 'react';
import {
  BarChart3,
  CheckCircle2,
  Clock,
  Cloud,
  Cpu,
  Database,
  Headphones,
  Layers,
  Lock,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import { renderTitleWithGradient } from '../lib/render-title';
import EcosystemTree from './EcosystemTree';

const ICON_MAP = {
  BarChart3,
  CheckCircle2,
  Clock,
  Cloud,
  Cpu,
  Database,
  Headphones,
  Layers,
  Lock,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  TrendingUp,
  Users,
  Zap,
};

export default function WhyChooseSection({ whyChoose }) {
  const items = whyChoose?.items || [];

  return (
    <section id="why-choose" className="section-padding relative scroll-mt-20 overflow-hidden bg-emerald-50">
      <span id="features" className="absolute -top-24" />

      <div className="site-container">
        <div data-aos="fade-up" data-aos-duration="600" className="section-header">
          <div className="section-eyebrow">{whyChoose?.badge || 'A FULLY CONNECTED ECOSYSTEM'}</div>
          <h2>{renderTitleWithGradient(whyChoose?.title || 'A Fully Connected Ecosystem')}</h2>
          <p className="mx-auto max-w-2xl">
            {whyChoose?.subtitle ||
              'All your modules work together, giving you real-time data and complete control across your business.'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-2 xl:gap-16">
          <div data-aos="fade-up" data-aos-duration="600">
            <EcosystemTree />
          </div>

          <ul className="grid grid-cols-1 gap-x-8 text-left sm:grid-cols-2">
            {items.map((item, index) => {
              const Icon = ICON_MAP[item.iconName] || ShieldCheck;
              return (
                <li key={item.id || index} className="flex gap-4 border-t border-emerald-200 py-5 sm:flex-col sm:gap-3 sm:py-6">
                  <Icon size={28} className="shrink-0 text-emerald-700" aria-hidden="true" />
                  <div>
                    <h3 className="mb-1">{item.title}</h3>
                    <p>{item.description}</p>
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
