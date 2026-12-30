'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { useInView } from 'framer-motion';
import Scene3D from '../scene3d/Scene3D';
import { workerScene } from '../scene3d/workerScene';

const restaurant = (country) => workerScene('restaurant', { country, settled: true }, () => import('./scene/restaurantScene').then((scene) => scene.createRestaurant));
const LOAD = { IN: restaurant('IN'), SA: restaurant('SA') };
const POSTER = { IN: '/images/pos/restaurant-3d.webp', SA: '/images/pos/restaurant-3d-sa.webp' };

// Fills its parent, which must be positioned.
export default function RestaurantScene({ country = 'IN', mood = 'open' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.15 });

  return (
    <div ref={ref} className="absolute inset-0">
      <span className="sr-only">
        A small restaurant seen from above: guests sit down, orders appear on the kitchen screen, a waiter brings the food, the bill is printed and a
        rider collects a delivery order.
      </span>
      <Scene3D
        key={country}
        load={LOAD[country] || LOAD.IN}
        poster={POSTER[country] || POSTER.IN}
        running={inView}
        mood={mood}
        // Browsers without 3D get a picture instead
        fallback={<Image src="/images/pos/hero-clean.png" alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-contain" />}
      />
    </div>
  );
}
