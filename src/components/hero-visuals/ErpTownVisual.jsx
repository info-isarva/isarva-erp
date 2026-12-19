'use client';

import React, { useRef } from 'react';
import { useInView } from 'framer-motion';
import Scene3D from '../scene3d/Scene3D';
import ErpOverviewVisual from './ErpOverviewVisual';

// Hero slide 1: a small 3D town where one bill updates every part of the business.
const town = (country) => () =>
  import('../scene3d/businessTown').then((scene) => (container, options) => scene.createBusinessTown(container, { ...options, country }));
const LOAD = { IN: town('IN'), SA: town('SA') };

export default function ErpTownVisual({ active = true, country = 'IN', label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.2 });

  return (
    <div ref={ref} className="absolute inset-0">
      <span className="sr-only">
        {label || 'A small business town: one bill at the shop updates the warehouse, the office, the café and the owner’s phone through ISARVA ERP'}
      </span>
      <Scene3D
        load={LOAD[country] || LOAD.IN}
        running={active && inView}
        // Browsers without 3D get the drawn bill instead
        fallback={<ErpOverviewVisual active={active} country={country} label={label} />}
      />
    </div>
  );
}
