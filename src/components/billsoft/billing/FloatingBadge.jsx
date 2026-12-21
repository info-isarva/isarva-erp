'use client';

import React from 'react';
import { motion } from 'framer-motion';

// `pops` goes up each time the counter does what the badge says, and the badge jumps.
// `compact` leaves out the small text on phones, where the badge would cover the counter.
export default function FloatingBadge({ icon: Icon, title, text, className, delay, pops, compact = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute ${className}`}
    >
      <motion.div
        key={pops}
        animate={pops ? { scale: [1, 1.12, 1], y: [0, -8, 0] } : undefined}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`flex items-center gap-2.5 rounded-2xl border bg-white text-left card-shadow-blue sm:px-4 sm:py-3 ${compact ? 'px-2 py-1.5' : 'px-3 py-2.5'}`}
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-billsoft text-white">
          <Icon size={17} />
        </span>
        <span>
          <span className="block text-sm font-bold text-slate-900">{title}</span>
          <span className={`text-xs text-slate-600 ${compact ? 'hidden sm:block' : 'block'}`}>{text}</span>
        </span>
      </motion.div>
    </motion.div>
  );
}
