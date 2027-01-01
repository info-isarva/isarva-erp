'use client';

import React from 'react';
import {
  LayoutGrid,
  CreditCard,
  MonitorCheck,
  Package,
  Zap,
  BarChart3,
  BookOpen,
  Gift,
  Bike,
  Clock,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { withSaudiCopy, SAUDI_CAPABILITIES } from '../../lib/content/pos-saudi';

export default function PosCapabilities({ countryCode = 'IN' }) {
  const isSaudi = countryCode === 'SA';

  const capabilities = [
    {
      title: 'Dynamic Floor & Smarter Table Tools',
      tag: 'Floor View',
      tagColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      iconBg: 'bg-gradient-to-br from-emerald-400 to-[#059669]',
      shadow: 'card-shadow-emerald',
      border: 'border-emerald-200/80',
      description:
        'Color-coded tables by area (Main Hall, Family, Outdoor, VIP) with one-tap Change Table, Merge Tables for large groups, and Save & Print Temporary Bills.',
      icon: LayoutGrid,
    },
    {
      title: 'Fast Counter, Split & Credit Billing',
      tag: isSaudi ? 'SAR & ZATCA' : 'UPI & GST',
      tagColor: 'bg-blue-100 text-blue-700 border-blue-200',
      iconBg: 'bg-gradient-to-br from-blue-500 to-indigo-600',
      shadow: 'card-shadow-blue',
      border: 'border-blue-200/80',
      description: isSaudi
        ? 'Accept Cash (SAR), mada, Visa/Mastercard, Apple Pay, STC Pay, SoftPOS, gift cards, and vouchers. Split by guest or amount, track unpaid bills, and issue ZATCA 15% VAT QR receipts.'
        : 'Accept Cash, UPI (GPay, PhonePe, Paytm), cards, wallets, gift cards, and vouchers. Split by guest or amount, manage customer credit accounts, and issue GST tax invoices.',
      icon: CreditCard,
    },
    {
      title: 'Paperless KDS & Instant "Sold Out"',
      tag: 'Zero Lag KOT',
      tagColor: 'bg-amber-100 text-amber-800 border-amber-200',
      iconBg: 'bg-gradient-to-br from-amber-400 to-orange-600',
      shadow: 'card-shadow-orange',
      border: 'border-amber-200/80',
      description:
        'Route orders straight to grill, bar, or dessert screens with live countdown timers. Chefs can mark dishes "Sold Out" instantly, blocking waiters and cashiers from ordering them.',
      icon: MonitorCheck,
    },
    {
      title: 'Recipe Yield, Zones & PO Stock Check',
      tag: 'Cost Control',
      tagColor: 'bg-teal-100 text-teal-800 border-teal-200',
      iconBg: 'bg-gradient-to-br from-teal-400 to-emerald-600',
      shadow: 'card-shadow-teal',
      border: 'border-teal-200/80',
      description:
        'Auto-deduct ingredients, track prep yield and waste from bulk purchases, manage transfers across Main Store, Kitchen, Bar, Freezer, and Pastry, and verify supplier deliveries against POs.',
      icon: Package,
    },
    {
      title: isSaudi
        ? 'HungerStation, Jahez & Keeta Sync'
        : 'Swiggy, Zomato & Direct Order Sync',
      tag: 'Omni-Channel',
      tagColor: 'bg-purple-100 text-purple-700 border-purple-200',
      iconBg: 'bg-gradient-to-br from-purple-500 to-indigo-600',
      shadow: 'card-shadow-purple',
      border: 'border-purple-200/80',
      description: isSaudi
        ? 'Stop juggling tablets. Incoming orders from HungerStation, Jahez, Keeta, and your direct web store arrive on one unified board with separate online pricing and dispatch tracking.'
        : 'Stop juggling tablets. Incoming orders from Swiggy, Zomato, and your direct web store arrive on one unified board with separate online pricing and rider dispatch tracking.',
      icon: Zap,
    },
    {
      title: 'Accounting Export & Bookkeeping',
      tag: 'Finance Ready',
      tagColor: 'bg-indigo-100 text-indigo-700 border-indigo-200',
      iconBg: 'bg-gradient-to-br from-indigo-500 to-blue-600',
      shadow: 'card-shadow-indigo',
      border: 'border-indigo-200/80',
      description: isSaudi
        ? 'One-click exports for QuickBooks, Zoho Books & Excel with 15% VAT and food cost entries. Map Chart of Accounts, track supplier bills, and log daily shop expenses.'
        : 'One-click exports for QuickBooks, Zoho Books & Excel with GST and food cost entries. Map Chart of Accounts, track supplier bills, and log daily shop expenses.',
      icon: BookOpen,
    },
    {
      title: 'Loyalty, Gift Cards & Food Vouchers',
      tag: 'Guest Retention',
      tagColor: 'bg-rose-100 text-rose-700 border-rose-200',
      iconBg: 'bg-gradient-to-br from-rose-400 to-pink-600',
      shadow: 'card-shadow-rose',
      border: 'border-rose-200/80',
      description:
        'Look up regular guests by phone number to view points balances, run visit punch-cards and birthday rewards, sell prepaid gift cards, and redeem custom meal vouchers.',
      icon: Gift,
    },
    {
      title: 'Own Riders, Drive-Thru & QR Menu',
      tag: 'Extra Channels',
      tagColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-600',
      shadow: 'card-shadow-emerald',
      border: 'border-emerald-200/80',
      description: isSaudi
        ? 'Equip in-house drivers with a 4-digit PIN mobile screen and SAR COD tracking, run Drive-Thru lanes with plate capture, Quick Serve counters, Barcode Mode, and Guest QR Table Ordering.'
        : 'Equip in-house drivers with a 4-digit PIN mobile screen and COD tracking, run Drive-Thru lanes with plate capture, Quick Serve counters, Barcode Mode, and Guest QR Table Ordering.',
      icon: Bike,
    },
    {
      title: 'Smarter Menu, Timetables & Pricing',
      tag: 'Menu Control',
      tagColor: 'bg-amber-100 text-amber-800 border-amber-200',
      iconBg: 'bg-gradient-to-br from-amber-500 to-orange-500',
      shadow: 'card-shadow-orange',
      border: 'border-amber-200/80',
      description:
        'Schedule breakfast/lunch/dinner menus automatically, group drink sizes under one item, set service/packing/delivery charges, and apply one-click bulk tax updates by category.',
      icon: SlidersHorizontal,
    },
    {
      title: 'Shift BI & Day-Close Overview',
      tag: 'Live Insights',
      tagColor: 'bg-blue-100 text-blue-700 border-blue-200',
      iconBg: 'bg-gradient-to-br from-blue-500 to-sky-600',
      shadow: 'card-shadow-blue',
      border: 'border-blue-200/80',
      description:
        'Track hourly revenue, cover turnover, bestsellers, and every open unpaid bill across dine-in, takeaway, and delivery before closing the day.',
      icon: BarChart3,
    },
    {
      title: 'Staff Time Clock, Roles & PINs',
      tag: 'Team Control',
      tagColor: 'bg-teal-100 text-teal-800 border-teal-200',
      iconBg: 'bg-gradient-to-br from-teal-500 to-emerald-600',
      shadow: 'card-shadow-teal',
      border: 'border-teal-200/80',
      description:
        'Employees clock in and out on the POS for shifts and breaks. Assign 4-digit PINs and custom permissions for Managers, Cashiers, Waiters, Kitchen Staff, and Riders.',
      icon: Clock,
    },
    {
      title: 'Audit Logs, SMS Alerts & Backups',
      tag: 'Security',
      tagColor: 'bg-purple-100 text-purple-700 border-purple-200',
      iconBg: 'bg-gradient-to-br from-purple-500 to-violet-600',
      shadow: 'card-shadow-purple',
      border: 'border-purple-200/80',
      description:
        'Require reasons and manager approval for every void or discount to stop till theft, plus automated SMS alerts and one-click menu exports and backups.',
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="features" className="section-padding bg-gradient-to-b from-slate-50/60 via-white to-slate-50/60 scroll-mt-20">
      <div className="site-container">

        {/* Section Header */}
        <div data-aos="fade-up" data-aos-duration="600" className="section-header">
          <div className="section-eyebrow mb-3">
            Core Capabilities
          </div>
          <h2 className="mb-4 capitalize">
            Everything Your Restaurant Needs to{' '}
            <span className="bg-gradient-to-r from-[#059669] via-[#007a55] to-[#0d9488] bg-clip-text text-transparent">
              Run Smooth Shifts
            </span>
          </h2>
          <p className="max-w-2xl mx-auto">
            {isSaudi
              ? 'From bilingual floor plans and kitchen tickets to mada/Apple Pay billing, ZATCA 15% VAT e-invoicing, accounting exports, and own-rider delivery.'
              : 'From live floor plans and kitchen tickets to UPI split billing, GST invoicing, accounting exports, loyalty programs, and own-rider delivery.'}
          </p>
        </div>

        {/* 12 Capabilities Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {(isSaudi ? withSaudiCopy(capabilities, SAUDI_CAPABILITIES) : capabilities).map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <div
                key={idx}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 80 + 80}
                data-aos-duration="600"
                className={`${cap.shadow} ${cap.border} p-6 sm:p-7 rounded-2xl bg-white border flex flex-col justify-between group text-left`}
              >
                <div className="flex flex-col items-start">
                  <div className="flex w-full items-center justify-between gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-xl ${cap.iconBg} flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300 shrink-0`}>
                      <Icon size={22} className="text-white" aria-hidden="true" />
                    </div>
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold border ${cap.tagColor}`}>
                      {cap.tag}
                    </span>
                  </div>
                  <h3 className="mb-2.5">
                    {cap.title}
                  </h3>
                  <p>
                    {cap.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
