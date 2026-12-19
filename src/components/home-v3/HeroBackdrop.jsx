'use client';

import React, { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

// Open-sky background of the home banner: a sky tint, pale hills and roads that lead to the picture.
// The shapes never change; only the colours fade when the slide changes.

const PALETTES = {
  overview: { sky: '#d6ebfd', sun: '#b9defb', far: '#e2f4ea', mid: '#d0ecdd', near: '#bfe3cf', line: '#007a55' },
  billsoft: { sky: '#dfe9ff', sun: '#c6d9fe', far: '#e6eeff', mid: '#d8e5ff', near: '#c8dafe', line: '#2563eb' },
  'restaurant-pos': { sky: '#d9f5ea', sun: '#b9ebd6', far: '#e2f7ee', mid: '#d0f0e2', near: '#bce8d4', line: '#059669' },
  hrms: { sky: '#ece7fe', sun: '#d9cffd', far: '#f0ecfe', mid: '#e5defe', near: '#d9cffd', line: '#7c3aed' },
  crm: { sky: '#ffeddd', sun: '#fdd6b8', far: '#fff1e6', mid: '#ffe6d3', near: '#fdd9bf', line: '#ea580c' },
};
const paletteOf = (id) => PALETTES[id] || PALETTES.overview;

const fade = (property) => ({ transition: `${property} 1s ease` });

const HILLS = {
  far: 'M-60 110 C 160 40 360 60 560 96 S 960 130 1180 66 S 1420 60 1500 84 V 260 H -60 Z',
  mid: 'M-60 150 C 120 170 300 120 520 134 S 900 190 1120 128 S 1400 110 1500 140 V 260 H -60 Z',
  near: 'M-60 206 C 200 168 420 214 680 200 S 1120 168 1500 204 V 260 H -60 Z',
};

// Roads start under the picture on the right
const ROADS = [
  'M1120 88 C 960 88 860 126 700 166 S 320 206 -60 192',
  'M1120 88 C 1260 88 1360 104 1500 138',
];

export function HeroSun({ slideId }) {
  const { sun, line } = paletteOf(slideId);
  return (
    <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <div className="relative aspect-square h-full max-w-full">
        <div className="absolute inset-1 rounded-full border-2 opacity-20" style={{ borderColor: line, ...fade('border-color') }} />
        <div className="absolute inset-5 rounded-full sm:inset-6" style={{ backgroundColor: sun, ...fade('background-color') }} />
      </div>
    </div>
  );
}

export default function HeroBackdrop({ slideId }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const { sky, far, mid, near, line } = paletteOf(slideId);

  const pointer = useMotionValue(0);
  const shift = useSpring(pointer, { stiffness: 40, damping: 18 });
  const farX = useTransform(shift, [-1, 1], [7, -7]);
  const midX = useTransform(shift, [-1, 1], [14, -14]);
  const nearX = useTransform(shift, [-1, 1], [22, -22]);

  useEffect(() => {
    if (!inView || reduced) return undefined;
    const handleMove = (event) => {
      if (event.pointerType === 'mouse') pointer.set((event.clientX / window.innerWidth) * 2 - 1);
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [inView, reduced, pointer]);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* White behind the words, sky behind the picture: to the right on laptops, downwards on phones */}
      {[['hidden lg:block', 'to right, transparent 25%, black 80%'], ['lg:hidden', 'to bottom, transparent 20%, black 75%']].map(([show, stops]) => (
        <div
          key={show}
          className={`absolute inset-0 ${show}`}
          style={{ backgroundColor: sky, maskImage: `linear-gradient(${stops})`, WebkitMaskImage: `linear-gradient(${stops})`, ...fade('background-color') }}
        />
      ))}

      <svg viewBox="0 0 1440 240" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-auto min-h-36 w-full">
        <motion.path className="hidden sm:block" d={HILLS.far} style={{ x: farX, fill: far, ...fade('fill') }} />
        <motion.path d={HILLS.mid} style={{ x: midX, fill: mid, ...fade('fill') }} />
        <motion.g className="hidden xl:block" style={{ x: midX }}>
          {ROADS.map((road, i) => (
            <React.Fragment key={road}>
              <path d={road} fill="none" strokeWidth={7} strokeLinecap="round" stroke="#ffffff" strokeOpacity={0.75} />
              <path d={road} fill="none" strokeWidth={1.5} strokeDasharray="7 9" strokeOpacity={0.35} style={{ stroke: line, ...fade('stroke') }} />
              {inView && !reduced && (
                <motion.path
                  d={road}
                  fill="none"
                  strokeWidth={4}
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray="5 200"
                  style={{ stroke: line, ...fade('stroke') }}
                  initial={{ strokeDashoffset: 6, opacity: 0 }}
                  animate={{ strokeDashoffset: [6, -101], opacity: [0, 0.8, 0.8, 0] }}
                  transition={{ duration: i ? 3 : 6, delay: 1 + i * 2, repeat: Infinity, repeatDelay: i ? 6 : 3, ease: 'linear' }}
                />
              )}
            </React.Fragment>
          ))}
        </motion.g>
        <motion.path d={HILLS.near} style={{ x: nearX, fill: near, ...fade('fill') }} />
      </svg>
    </div>
  );
}
