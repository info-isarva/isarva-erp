'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight, ArrowRight, Barcode, BellRing, Blocks, FolderTree, Percent, SlidersHorizontal, Tags, Warehouse } from 'lucide-react';
import StockScene, { STOCK_BEATS } from './StockScene';
import { LazyVisual, Reveal, SectionHead, useBeats } from './shared';

const POINTS = [
  { icon: Tags, text: 'Add products with pricing and tax (GST, IGST, Cess & Non-Cess)' },
  { icon: Percent, text: 'Tax inclusive / exclusive options' },
  { icon: Barcode, text: 'Barcode generation built in' },
  { icon: BellRing, text: 'Reorder level and reorder quantity alerts' },
  { icon: Blocks, text: 'BOM / Bundle–Combo — join multiple products into one sellable item' },
  { icon: Warehouse, text: 'Multi-warehouse support' },
  { icon: ArrowLeftRight, text: 'Stock transfer between warehouses' },
  { icon: SlidersHorizontal, text: 'Stock adjustment for corrections' },
  { icon: FolderTree, text: 'One-level product categories for easy browsing' },
];

const STAY = 5000; // ms each point stays open
const LEFT_COUNT = 5; // points on the left of the shelf on desktop, the rest go right

export default function BillingInventory({ onOpenDemoModal }) {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [picked, setPicked] = useState(false);
  const [ref, phase, playing] = useBeats(active, STOCK_BEATS);
  const moving = playing && !hovering && !picked;

  // Moves on by itself until a point is pointed at; a click or tap keeps that point open.
  useEffect(() => {
    if (!moving) return undefined;
    const timer = setTimeout(() => setActive((active + 1) % POINTS.length), STAY);
    return () => clearTimeout(timer);
  }, [moving, active]);

  const renderPoint = ({ icon: Icon, text }, i) => {
    const isActive = i === active;
    return (
      <li key={text} className="relative flex border-b border-slate-200 lg:grow">
        <button
          type="button"
          aria-current={isActive ? 'true' : undefined}
          onPointerEnter={(event) => {
            if (event.pointerType !== 'mouse') return;
            setHovering(true);
            setActive(i);
          }}
          onClick={() => {
            setPicked(true);
            setActive(i);
          }}
          className={`flex w-full items-center gap-3.5 py-3 text-left text-base font-semibold transition-colors duration-300 ${isActive ? 'text-billsoft' : 'text-slate-700'}`}
        >
          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${isActive ? 'bg-billsoft text-white' : 'bg-blue-50 text-billsoft'}`}>
            <Icon size={19} />
          </span>
          <span>{text}</span>
        </button>
        {isActive && (
          <motion.span
            key={moving ? 'running' : 'held'}
            initial={{ scaleX: moving ? 0 : 1 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: moving ? STAY / 1000 : 0, ease: 'linear' }}
            className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-billsoft"
            aria-hidden="true"
          />
        )}
      </li>
    );
  };

  return (
    <section id="inventory" className="scroll-mt-20 bg-white section-padding-sm !py-10 lg:!py-14">
      <div className="site-container">
        <SectionHead
          label="Inventory Module"
          title="Know Your Stock. Never Run Short."
          intro
          tagline="Products, pricing, barcodes, and warehouses — all under control."
        />

        <Reveal className="mx-auto mb-6 max-w-3xl text-center">
          <p>
            Build your catalogue with clear pricing and tax settings. Generate barcodes, set reorder levels, manage
            warehouses, and sell combo items with Bundle / BOM support.
          </p>
        </Reveal>

        <div className="lg:grid lg:grid-cols-4 lg:gap-10">
          {/* Phones: the shelf stays under the header while the points scroll */}
          <div ref={ref} className="sticky top-20 z-10 -mx-4 bg-white px-4 py-2 lg:static lg:order-2 lg:col-span-2 lg:mx-0 lg:p-0">
            <div className="mx-auto max-w-sm lg:max-w-lg">
              <LazyVisual ratio="480 / 440">
                <StockScene step={active} phase={phase} />
              </LazyVisual>
            </div>
          </div>
          <ul className="flex flex-col lg:order-1" onPointerLeave={() => setHovering(false)}>
            {POINTS.slice(0, LEFT_COUNT).map(renderPoint)}
          </ul>
          <ul className="flex flex-col lg:order-3" onPointerLeave={() => setHovering(false)}>
            {POINTS.slice(LEFT_COUNT).map((point, i) => renderPoint(point, i + LEFT_COUNT))}
          </ul>
        </div>

        <div className="mt-8 flex justify-center">
          <button type="button" onClick={onOpenDemoModal} className="billsoft-primary-btn-blue w-full sm:w-auto">
            <span>Organize Your Inventory</span>
            <ArrowRight size={17} className="shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
}
