'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeftRight, ArrowRight, Barcode, BellRing, Blocks, FolderTree, Package, Percent, SlidersHorizontal, Tags, Warehouse } from 'lucide-react';
import { Reveal, SectionHead, useLoop } from './shared';

const POINTS = [
  { icon: Tags, text: 'Add products with pricing and tax (GST, IGST, Cess & Non-Cess)', wide: true },
  { icon: Percent, text: 'Tax inclusive / exclusive options' },
  { icon: Barcode, text: 'Barcode generation built in' },
  { icon: BellRing, text: 'Reorder level and reorder quantity alerts' },
  { icon: Blocks, text: 'BOM / Bundle–Combo — join multiple products into one sellable item' },
  { icon: Warehouse, text: 'Multi-warehouse support' },
  { icon: ArrowLeftRight, text: 'Stock transfer between warehouses' },
  { icon: SlidersHorizontal, text: 'Stock adjustment for corrections' },
  { icon: FolderTree, text: 'One-level product categories for easy browsing' },
];

const LOOP = { duration: 5, repeat: Infinity, ease: 'easeInOut' };

// Decorative: a box moves between two warehouses, stock drops, the reorder alert rings.
function StockMotion() {
  const [ref, looping] = useLoop();

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-4 text-left sm:inset-x-6 sm:bottom-6 sm:p-5">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-billsoft text-white">
          <Warehouse size={21} />
        </span>
        <div className="relative h-11 flex-1">
          <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-blue-300" />
          <motion.span
            className="absolute inset-y-0 left-0 flex w-full items-center"
            animate={looping ? { x: ['0%', '85%', '85%'], opacity: [0, 1, 1, 0] } : { x: '42%', opacity: 1 }}
            transition={looping ? { ...LOOP, times: [0, 0.5, 1], opacity: { ...LOOP, times: [0, 0.1, 0.5, 0.6] } } : { duration: 0 }}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 text-amber-950">
              <Package size={17} />
            </span>
          </motion.span>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-billsoft text-white">
          <Warehouse size={21} />
        </span>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <div className="relative h-2.5 flex-1 rounded-full bg-slate-200">
          <motion.span
            className="absolute inset-0 origin-left rounded-full bg-billsoft"
            animate={looping ? { scaleX: [0.85, 0.2, 0.2, 0.85] } : { scaleX: 0.3 }}
            transition={looping ? { ...LOOP, times: [0, 0.5, 0.85, 1] } : { duration: 0 }}
          />
          <span className="absolute -inset-y-1 left-1/4 w-0.5 bg-rose-500" />
        </div>
        <motion.span
          className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-2.5 py-1 text-xs font-bold text-rose-800"
          animate={looping ? { opacity: [0.35, 0.35, 1, 1, 0.35], scale: [1, 1, 1.08, 1, 1] } : { opacity: 1 }}
          transition={looping ? { ...LOOP, times: [0, 0.45, 0.52, 0.85, 1] } : { duration: 0 }}
        >
          <BellRing size={13} />
          Reorder level
        </motion.span>
      </div>
    </div>
  );
}

export default function BillingInventory({ onOpenDemoModal }) {
  return (
    <section id="inventory" className="scroll-mt-20 bg-white section-padding-sm !py-10 lg:!py-14">
      <div className="site-container">
        <SectionHead
          label="Inventory Module"
          title="Know Your Stock. Never Run Short."
          tagline="Products, pricing, barcodes, and warehouses — all under control."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <div className="relative h-96 overflow-hidden rounded-3xl lg:h-full">
              <Image
                src="/images/erp-features/erp-inventory-warehouse.jpg"
                alt="Warehouse worker checking stock on a tablet"
                fill
                sizes="(min-width: 1024px) 60vw, 130vw"
                className="object-cover object-left"
              />
              <StockMotion />
            </div>
          </Reveal>

          <div className="text-left lg:col-span-7">
            <Reveal>
              <p className="mb-7">
                Build your catalogue with clear pricing and tax settings. Generate barcodes, set reorder levels, manage
                warehouses, and sell combo items with Bundle / BOM support.
              </p>
            </Reveal>

            <ul className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {POINTS.map(({ icon: Icon, text, wide }, i) => (
                <Reveal key={text} as="li" delay={(i % 4) * 0.07} y={16} className={wide ? 'sm:col-span-2' : ''}>
                  <span className={`flex h-full items-center gap-4 rounded-xl p-4 text-base font-medium text-slate-800 ${wide ? 'bg-blue-100' : 'bg-blue-50'}`}>
                    <Icon size={22} className="shrink-0 text-billsoft" />
                    <span>{text}</span>
                  </span>
                </Reveal>
              ))}
            </ul>

            <button type="button" onClick={onOpenDemoModal} className="billsoft-primary-btn-blue w-full sm:w-auto">
              <span>Organize Your Inventory</span>
              <ArrowRight size={17} className="shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
