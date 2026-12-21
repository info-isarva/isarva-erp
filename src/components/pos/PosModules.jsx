'use client';

import React from 'react';
import { ZoomIn, Check, BookOpen, Gift, Bike, CheckCircle2 } from 'lucide-react';

export default function PosModules({ countryCode = 'IN', onOpenLightbox }) {
  const isSaudi = countryCode === 'SA';

  const modules = [
    {
      num: '01',
      tag: 'Floor Management',
      title: 'Live Floor Plan — Know Which Tables Are Free, Dining, or Billing',
      description: 'Open the visual floor view grouped by dining area with live color status. Switch seats, merge group tables onto one bill, and check every open unpaid order before closing.',
      pills: ['Main Hall', 'Family Section', 'Change Table', 'Merge Tables', 'Temp Bills'],
      bullets: [
        'Custom layout zones matching your exact dining room architecture',
        'Live color indicators: Green (Free), Amber (Occupied), Rose (Billing)',
        'One-tap Change Table and Merge Tables for large groups',
        'Save & Print Temporary Bills plus Unpaid Bills Overview across all channels',
      ],
      image: '/images/pos/feature-floor-tables.png',
      alt: 'Restaurant Floor Plan and Table Status View',
      reverse: false,
    },
    {
      num: '02',
      tag: 'Counter & Cashier',
      title: isSaudi
        ? 'Counter Billing — mada, Apple Pay, STC Pay & ZATCA 15% VAT QR'
        : 'Counter Billing — UPI, Split Checks, Credit Accounts & GST Invoices',
      description: isSaudi
        ? 'Settle checks quickly in Arabic (RTL) or English: split by guest or amount, accept cards, Apple Pay, STC Pay, gift cards, or vouchers, and print dual-language ZATCA Phase 2 receipts.'
        : 'Settle checks quickly from one screen: split by guest or amount, accept Cash, UPI, cards, wallets, gift cards, or vouchers, and print GST-compliant tax invoices.',
      pills: isSaudi
        ? [
            'Cash (SAR)',
            'mada / Visa / Mastercard',
            'Apple Pay & STC Pay',
            'Contactless SoftPOS',
            'Split by Guest or Amount',
            'Gift Cards & Food Vouchers',
            'Loyalty Points & Customer Credit',
            'ZATCA 15% VAT QR',
          ]
        : [
            'Cash',
            'UPI (GPay, PhonePe, Paytm)',
            'Debit & Credit Cards',
            'Split by Guest or Amount',
            'Gift Cards & Food Vouchers',
            'Loyalty Points & Customer Credit',
            'GST Tax Invoice',
          ],
      bullets: isSaudi
        ? [
            'Full right-to-left Arabic & English billing screens and dual-language receipts',
            'ZATCA Phase 2 15% VAT breakdown, official QR code, and tamper-proof audit trail',
            'Custom service, packing, parking, and delivery charges with proper VAT rules',
            'Customer credit accounts, void/discount audit logs, and cash drawer float reconciliation',
          ]
        : [
            'Automatic CGST, SGST, and IGST breakdowns plus one-click bulk tax updates by category',
            'Breakfast, lunch, and dinner menu timetables plus drink size & price matrix',
            'Custom service, packing, parking, and delivery charges with proper GST rules',
            'Customer credit accounts, void/discount audit logs, and cash drawer float reconciliation',
          ],
      image: '/images/pos/smart-billing-counter.jpg',
      alt: 'Cashier Counter Billing Screen and Receipt Printer',
      reverse: true,
    },
    {
      num: '03',
      tag: 'Raw Materials & Stock',
      title: 'Real-Time Inventory — Prep Yield, Multi-Zone & PO Verification',
      description: 'Track raw ingredients automatically from recipe BOMs, calculate usable portions from bulk purchases, move stock across storage zones, and verify deliveries against purchase orders.',
      pills: ['Prep Yield & Waste', 'Multiple Storage Zones', 'PO Delivery Check', 'Instant Sold Out'],
      bullets: [
        'Automatic ingredient deduction driven by menu item recipe BOMs',
        'Prep yield & waste tracking (e.g., whole chicken to cleaned portions) for accurate food costs',
        'Track stock across Main Store, Kitchen, Bar, Walk-in Freezer, and Pastry with zone transfers',
        'Verify supplier deliveries (invoice number, batch date, unit cost) against purchase orders',
      ],
      image: '/images/pos/smart-inventory-counter.jpg',
      alt: 'Restaurant Inventory and Stock Control Management',
      reverse: false,
    },
    {
      num: '04',
      tag: 'Executive Reporting',
      title: 'Sales & Shift BI — Real-Time Figures & Staff Attendance',
      description: 'Owners and managers monitor live revenue, cover turnover, bestsellers, gross margins, and staff shift attendance before closing the day.',
      pills: ['Shift Day-Close', 'Unpaid Bills View', 'Staff Time Clock', 'Audit Logs'],
      bullets: [
        'Automated X-Reports and Z-Reports generated at shift close with one tap',
        'View every open, unsettled bill across dine-in, takeaway, and delivery in one place',
        'Built-in Staff Time Clock for shift & break attendance with 4-digit role PINs',
        'Void & discount audit logs with mandatory reasons, SMS alerts, and one-click backups',
      ],
      image: '/images/pos/smart-reports.png',
      alt: 'Sales Analytics Dashboard and Shift Performance Reports',
      reverse: true,
    },
    {
      num: '05',
      tag: 'Online Orders',
      title: isSaudi
        ? 'Online Orders — HungerStation, Jahez & Keeta on One Screen'
        : 'Online Orders — Swiggy, Zomato & Direct Orders on One Screen',
      description: isSaudi
        ? 'Stop juggling separate delivery tablets at your counter. Incoming orders from HungerStation, Jahez, Keeta, and your direct web store arrive on one unified board with instant kitchen routing, separate app pricing, and courier or in-house rider dispatch tracking.'
        : 'Stop juggling multiple delivery tablets. Incoming orders from Swiggy, Zomato, and your direct web store arrive on one unified board with instant kitchen routing, separate online pricing, and rider dispatch tracking.',
      pills: isSaudi
        ? ['HungerStation', 'Jahez', 'Keeta', 'Direct Web Store', 'Separate App Pricing']
        : ['Swiggy', 'Zomato', 'Direct Web Store', 'Separate Online Pricing', 'Own Riders'],
      bullets: [
        'Accept or reject incoming online orders with one tap and zero re-typing',
        'Set separate online app pricing to protect dine-in margins across aggregators',
        'Instant "Sold Out" button on the Kitchen Display (KDS) blocks out-of-stock dishes immediately',
        'Prepaid delivery totals sync automatically into day-close reports and accounting exports',
      ],
      image: '/images/pos/smart-online-orders.jpg',
      alt: 'Online Delivery Aggregator Kanban Board',
      reverse: false,
    },
  ];

  // Newly added modules (06, 07, 08) rendered as a rich 3-card feature showcase
  const newModules = [
    {
      num: '06',
      tag: 'Accounting & Bookkeeping',
      title: 'Built-In Exports for QuickBooks, Zoho Books & Excel',
      description: isSaudi
        ? 'Map your sales, 15% VAT, mada/cash settlements, and daily shop expenses to your Chart of Accounts, track unpaid supplier bills, and export ready-to-import accounting journals for QuickBooks, Zoho Books, or Excel in one click.'
        : 'Map your sales, GST, UPI/card settlements, and expenses to your Chart of Accounts, track unpaid supplier bills, and export ready-to-import accounting journals for QuickBooks, Zoho Books, or Excel in one click.',
      icon: BookOpen,
      iconBg: 'bg-gradient-to-br from-blue-500 to-indigo-600',
      shadow: 'card-shadow-blue',
      border: 'border-blue-200/80',
      bullets: [
        'One-click QuickBooks, Zoho Books & Excel daily exports',
        'Chart of Accounts mapping for sales, tax, tenders & vouchers',
        'Supplier bills & payables tracking (paid vs. pending)',
        'Daily shop expense log (rent, gas, electricity, cleaning)',
      ],
    },
    {
      num: '07',
      tag: 'Loyalty, Gift Cards & Vouchers',
      title: 'Turn Walk-In Diners Into Regulars',
      description:
        'Search guests by mobile number at checkout to award or redeem loyalty points, run automated birthday bonuses and visit punch-cards, and sell or redeem prepaid gift cards and promotional food vouchers.',
      icon: Gift,
      iconBg: 'bg-gradient-to-br from-rose-400 to-pink-600',
      shadow: 'card-shadow-rose',
      border: 'border-rose-200/80',
      bullets: [
        'Customer profiles (CRM) lookup by phone or name at checkout',
        'Visit punch-cards & automated birthday bonus offers',
        'Prepaid branded gift cards with instant balance checks',
        'Single-use promotional food vouchers with custom rules',
      ],
    },
    {
      num: '08',
      tag: 'Own Delivery Riders & Fast Formats',
      title: 'Drive-Thru, Quick Serve, Barcode & QR Menu',
      description: isSaudi
        ? 'Equip your in-house drivers with a 4-digit PIN Rider screen to track deliveries and Cash-on-Delivery (COD) collections in SAR, run fast Drive-Thru lanes with car plate capture, scan packaged items with Barcode Mode, or let table guests self-order via QR code.'
        : 'Equip your in-house drivers with a 4-digit PIN Rider screen to track deliveries and Cash-on-Delivery (COD) cash, run fast Drive-Thru or Quick Serve counters, scan packaged items with Barcode Mode, or let table guests self-order via QR code.',
      icon: Bike,
      iconBg: 'bg-gradient-to-br from-emerald-400 to-[#059669]',
      shadow: 'card-shadow-emerald',
      border: 'border-emerald-200/80',
      bullets: [
        '4-digit PIN Driver mobile screen + Start/Mark Delivered status',
        isSaudi ? 'Cash-on-Delivery (COD) cash reconciliation in SAR' : 'Cash-on-Delivery (COD) cash reconciliation per rider',
        'Drive-Thru plate & phone capture + Quick Serve & Barcode Mode',
        'Guest QR Table Ordering straight to the kitchen screen',
      ],
    },
  ];

  return (
    <section id="modules" className="section-padding bg-white scroll-mt-20">
      <div className="site-container">

        {/* Section Header */}
        <div data-aos="fade-up" data-aos-duration="600" className="section-header">
          <div className="section-eyebrow mb-3">
            Module Deep-Dive
          </div>
          <h2 className="mb-4 capitalize">
            One Connected System for Your Entire{' '}
            <span className="bg-gradient-to-r from-[#059669] via-[#007a55] to-[#0d9488] bg-clip-text text-transparent">
              Service Flow
            </span>
          </h2>
          <p className="max-w-2xl mx-auto">
            {isSaudi
              ? 'From bilingual floor plans and ZATCA Phase 2 receipts to accounting exports, loyalty, and your own delivery fleet — zero duplicate data entry.'
              : 'From live floor plans and GST receipts to accounting exports, loyalty, and your own delivery fleet — zero duplicate data entry.'}
          </p>
        </div>

        {/* Alternating Deep-Dive Modules (01-05) */}
        <div className="space-y-16 lg:space-y-24">
          {modules.map((m, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              {/* Text Information Column */}
              <div
                data-aos={m.reverse ? 'fade-left' : 'fade-right'}
                data-aos-duration="700"
                className={`lg:col-span-6 flex flex-col items-start text-left ${m.reverse ? 'lg:order-2' : 'lg:order-1'}`}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-200 mb-4">
                  <span>{m.num}</span>
                  <span>·</span>
                  <span>{m.tag}</span>
                </div>

                <h3 className="mb-3.5">
                  {m.title}
                </h3>

                <p className="mb-6">
                  {m.description}
                </p>

                {/* Pills */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {m.pills.map((pill, pIdx) => (
                    <span
                      key={pIdx}
                      className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200/80"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                {/* Checkmarked Bullets */}
                <ul className="space-y-2.5 w-full">
                  {m.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-left">
                      <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span className="text-sm font-semibold text-slate-800 leading-snug">
                        {b}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Graphic / Screenshot Column */}
              <div
                data-aos={m.reverse ? 'fade-right' : 'fade-left'}
                data-aos-delay="150"
                data-aos-duration="700"
                className={`lg:col-span-6 flex justify-center ${m.reverse ? 'lg:order-1' : 'lg:order-2'}`}
              >
                <div
                  className="card-shadow-emerald relative cursor-pointer group w-full rounded-2xl overflow-hidden border border-emerald-200/80 bg-slate-900"
                  onClick={() => onOpenLightbox(m.image, m.alt)}
                  title="Click to enlarge"
                >
                  <img
                    src={m.image}
                    alt={m.alt}
                    className="w-full h-auto aspect-[16/10] object-cover group-hover:scale-105 transition-transform duration-500 block"
                    onError={(e) => {
                      e.currentTarget.src = '/images/pos-card-preview.jpg';
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/25">
                    <span className="px-4 py-2 rounded-xl bg-white/95 text-[#059669] text-xs font-bold shadow-lg border border-emerald-100 inline-flex items-center gap-1.5">
                      <ZoomIn size={14} />
                      <span>Click to Enlarge</span>
                    </span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* New Modules 06, 07, 08 Showcase */}
        <div className="mt-16 lg:mt-24 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {newModules.map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.num}
                data-aos="fade-up"
                data-aos-delay={idx * 100 + 80}
                data-aos-duration="600"
                className={`${mod.shadow} ${mod.border} flex flex-col rounded-3xl border bg-white p-6 sm:p-7 text-left`}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${mod.iconBg} text-white shadow-sm`}>
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200/80">
                    <span>{mod.num}</span>
                    <span>·</span>
                    <span>{mod.tag}</span>
                  </span>
                </div>

                <h3 className="mb-3">
                  {mod.title}
                </h3>

                <p className="mb-5">
                  {mod.description}
                </p>

                <ul className="mt-auto space-y-2.5 pt-4 border-t border-slate-100">
                  {mod.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-left">
                      <CheckCircle2 size={16} className="text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-sm font-semibold text-slate-800 leading-snug">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
