'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import RestaurantHero from './RestaurantHero';
import TourStop, { TOUR_STOPS } from './TourStop';
import RestaurantScene from './RestaurantScene';

const EDGES = [
  'inset-y-0 -left-0.5 w-10 bg-gradient-to-r lg:w-24',
  'inset-y-0 -right-0.5 w-10 bg-gradient-to-l lg:w-24',
  'inset-x-0 top-0 h-6 bg-gradient-to-b lg:h-32',
  'inset-x-0 bottom-0 h-6 bg-gradient-to-t lg:h-24',
];

// The words of one stop. On large screens they stay beside the restaurant and give way to the next stop in the same place.
function Words({ active, children }) {
  return (
    <div
      className={`transition-all lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:pt-20 ${
        active ? 'duration-300 lg:pointer-events-auto lg:delay-200' : 'duration-200 lg:invisible lg:opacity-0'
      }`}
    >
      {children}
    </div>
  );
}

const COLUMN = 'z-10 lg:pointer-events-none lg:col-span-5 lg:col-start-1 lg:row-span-3 lg:row-start-1';
const MARK = 'pointer-events-none absolute inset-0 scroll-mt-80 sm:scroll-mt-96 lg:scroll-mt-0';
const [FLOOR, KITCHEN] = TOUR_STOPS;
// A stop begins once its part of the page has risen into the upper half of the window
const REACHED = { margin: '0px 0px -40% 0px' };

// Shows one point after the other until the visitor chooses one
function usePoints(count, active) {
  const [point, setPoint] = useState(0);
  const [picked, setPicked] = useState(false);

  useEffect(() => {
    if (!active || picked) return undefined;
    const timer = setInterval(() => setPoint((now) => (now + 1) % count), 7000);
    return () => clearInterval(timer);
  }, [count, active, picked]);

  const pick = (i) => {
    setPicked(true);
    setPoint(i);
  };
  return [point, pick];
}

// One 3D restaurant that stays in place while the visitor scrolls from stop to stop. On phones the words pass below it.
export default function RestaurantTour({ country = 'IN', onOpenModal }) {
  const floor = useRef(null);
  const kitchen = useRef(null);
  const inFloor = useInView(floor, REACHED);
  const atKitchen = useInView(kitchen, REACHED);
  const atFloor = inFloor && !atKitchen;
  const reduced = useReducedMotion();
  const [floorPoint, pickFloor] = usePoints(FLOOR.points.length, atFloor && !reduced);
  const [kitchenPoint, pickKitchen] = usePoints(KITCHEN.points.length, atKitchen && !reduced);
  const closeUp = atFloor || atKitchen;
  const mood = atKitchen ? KITCHEN.points[kitchenPoint].mood : atFloor ? FLOOR.points[floorPoint].mood : 'open';

  return (
    <section id="overview" className="pre-footer-cta-dark relative overflow-x-clip bg-brand-900 lg:-mt-20">
      <div className="site-container lg:grid lg:grid-cols-12">
        {/* One window of scrolling for each stop */}
        <div className="hidden h-screen lg:col-start-1 lg:row-start-1 lg:block" aria-hidden="true" />
        <div className="hidden h-screen lg:col-start-1 lg:row-start-2 lg:block" aria-hidden="true" />
        <div className="hidden h-screen lg:col-start-1 lg:row-start-3 lg:block" aria-hidden="true" />
        <div className={COLUMN}>
          <Words active={!closeUp}>
            <RestaurantHero country={country} onOpenModal={onOpenModal} />
          </Words>
        </div>
        <div className="sticky top-20 z-20 -mx-4 h-64 bg-brand-900 sm:mx-0 sm:h-96 lg:top-0 lg:z-0 lg:col-span-7 lg:col-start-6 lg:row-span-3 lg:row-start-1 lg:-mr-12 lg:h-screen lg:self-start">
          {/* Below the menu bar: its blur would otherwise be worked out again for every 3D picture */}
          <div className="absolute inset-x-0 bottom-0 top-0 lg:top-20">
            <RestaurantScene country={country} mood={mood} />
            {/* Close up, the building runs past the picture: fade it out at the edges */}
            {EDGES.map((edge) => (
              <span
                key={edge}
                className={`pointer-events-none absolute from-brand-900 to-transparent transition-opacity duration-700 ${edge} ${closeUp ? 'opacity-100' : 'opacity-0'}`}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>
        {/* Each stop also marks its part of the page: its words on phones, its window of scrolling on large screens */}
        <div className={`relative lg:static ${COLUMN}`}>
          <div ref={floor} id={FLOOR.id} className={`${MARK} lg:inset-y-1/3`} aria-hidden="true" />
          <Words active={atFloor}>
            <TourStop stop={FLOOR} current={floorPoint} onPick={pickFloor} />
          </Words>
        </div>
        <div className={`relative lg:static ${COLUMN}`}>
          <div ref={kitchen} id={KITCHEN.id} className={`${MARK} lg:top-auto lg:h-1/3`} aria-hidden="true" />
          <Words active={atKitchen}>
            <TourStop stop={KITCHEN} current={kitchenPoint} onPick={pickKitchen} />
          </Words>
        </div>
      </div>
    </section>
  );
}
