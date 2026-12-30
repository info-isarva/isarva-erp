'use client';

import React, { useCallback, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { PackageCheck, Send } from 'lucide-react';
import Scene3D from '../scene3d/Scene3D';
import { workerScene } from '../scene3d/workerScene';
import FloatingBadge from '../billsoft/billing/FloatingBadge';
import BillsoftInvoiceVisual from './BillsoftInvoiceVisual';

// Hero slide "BillSoft": the 3D billing counter from the BillSoft page, timed to finish within one slide.
const POSTER = '/images/home/counter-in.webp';
const loadCounter = workerScene('counter', { banner: true, settled: true }, () => import('../billsoft/billing/billingCounter').then((scene) => scene.createBillingCounter));

function CounterVisual({ active, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.2 });
  const [pops, setPops] = useState({ scan: 0, invoice: 0 });
  const handleEvent = useCallback((name) => setPops((all) => ({ ...all, [name]: all[name] + 1 })), []);

  return (
    <div ref={ref} className="absolute inset-0">
      <span className="sr-only">
        {label || 'A billing counter scanning products, adding up the bill and printing a GST invoice'}
      </span>
      <Scene3D
        load={loadCounter}
        poster={POSTER}
        running={active && inView}
        onEvent={handleEvent}
        // Browsers without 3D get the drawn invoice instead
        fallback={<BillsoftInvoiceVisual active={active} label={label} />}
      />
      <FloatingBadge icon={Send} title="Invoice Sent" text="Email & WhatsApp" delay={0.7} pops={pops.invoice} compact className="right-3 top-3 sm:right-4 sm:top-4" />
      <FloatingBadge icon={PackageCheck} title="Stock Updated" text="Live across branches" delay={0.95} pops={pops.scan} compact className="bottom-3 left-3 sm:bottom-4 sm:left-4" />
    </div>
  );
}

// The counter bills in rupees with GST, so other countries keep the drawn invoice.
export default function BillsoftVisual({ active = true, country = 'IN', label }) {
  if (country !== 'IN') return <BillsoftInvoiceVisual active={active} country={country} label={label} />;
  return <CounterVisual active={active} label={label} />;
}
