'use client';

import React, { useCallback, useMemo, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { PackageCheck, Send } from 'lucide-react';
import Scene3D from '../scene3d/Scene3D';
import { workerScene } from '../scene3d/workerScene';
import FloatingBadge from '../billsoft/billing/FloatingBadge';
import BillsoftInvoiceVisual from './BillsoftInvoiceVisual';

// Hero slide "BillSoft": the 3D billing counter from the BillSoft page, timed to finish within one slide.
// It bills in the visitor's currency: rupees with GST in India, riyals with VAT in Saudi Arabia.
const POSTER = '/images/home/counter-in.webp';
const counterLoader = (country) =>
  workerScene('counter', { banner: true, settled: true, country }, () => import('../billsoft/billing/billingCounter').then((scene) => scene.createBillingCounter));

export default function BillsoftVisual({ active = true, country = 'IN', label }) {
  const load = useMemo(() => counterLoader(country), [country]);
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.2 });
  const [pops, setPops] = useState({ scan: 0, invoice: 0 });
  const handleEvent = useCallback((name) => setPops((all) => ({ ...all, [name]: all[name] + 1 })), []);

  return (
    <div ref={ref} className="absolute inset-0">
      <span className="sr-only">
        {label || `A billing counter scanning products, adding up the bill and printing a ${country === 'SA' ? 'VAT' : 'GST'} invoice`}
      </span>
      <Scene3D
        load={load}
        poster={country === 'IN' ? POSTER : undefined}
        running={active && inView}
        onEvent={handleEvent}
        // Browsers without 3D get the drawn invoice instead
        fallback={<BillsoftInvoiceVisual active={active} country={country} label={label} />}
      />
      <FloatingBadge icon={Send} title="Invoice Sent" text="Email & WhatsApp" delay={0.7} pops={pops.invoice} compact className="right-3 top-3 sm:right-4 sm:top-4" />
      <FloatingBadge icon={PackageCheck} title="Stock Updated" text="Live across branches" delay={0.95} pops={pops.scan} compact className="bottom-3 left-3 sm:bottom-4 sm:left-4" />
    </div>
  );
}

