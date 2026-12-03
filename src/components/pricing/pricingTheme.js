import { UtensilsCrossed, ReceiptText, Users2, Handshake } from 'lucide-react';
import { PRICING_CURRENCY } from '../../lib/content/pricing';

// Static class strings per module (never build Tailwind class names from parts).
export const MODULE_THEME = {
  pos: {
    icon: UtensilsCrossed,
    tab: 'bg-pos text-white border-pos',
    tabActive: 'bg-white text-pos-dark ring-1 ring-pos/30 shadow-sm',
    tabHover: 'text-slate-600 hover:bg-white hover:text-pos-dark hover:ring-1 hover:ring-pos/20',
    iconHover: 'bg-white text-slate-500 group-hover:bg-pos-light group-hover:text-pos',
    card: 'card-shadow-emerald border-emerald-200/80',
    btn: 'btn-pos',
    text: 'text-pos',
    bar: 'bg-pos',
    rowActive: 'border-pos/70 bg-pos-light/60',
    ring: 'ring-2 ring-pos/50',
    radio: 'border-pos bg-pos text-white',
    chip: 'bg-pos-light text-pos',
    head: 'bg-pos-light text-pos-dark',
    glow: 'bg-gradient-to-b from-pos via-pos/40 to-pos-light',
    tint: 'bg-gradient-to-b from-pos-light to-white',
    colTint: 'bg-pos-light/60'
  },
  billsoft: {
    icon: ReceiptText,
    tab: 'bg-billsoft text-white border-billsoft',
    tabActive: 'bg-white text-billsoft-dark ring-1 ring-billsoft/30 shadow-sm',
    tabHover: 'text-slate-600 hover:bg-white hover:text-billsoft-dark hover:ring-1 hover:ring-billsoft/20',
    iconHover: 'bg-white text-slate-500 group-hover:bg-billsoft-light group-hover:text-billsoft',
    card: 'card-shadow-blue border-blue-200/80',
    btn: 'btn-billsoft',
    text: 'text-billsoft',
    bar: 'bg-billsoft',
    rowActive: 'border-billsoft/70 bg-billsoft-light/60',
    ring: 'ring-2 ring-billsoft/50',
    radio: 'border-billsoft bg-billsoft text-white',
    chip: 'bg-billsoft-light text-billsoft',
    head: 'bg-billsoft-light text-billsoft-dark',
    glow: 'bg-gradient-to-b from-billsoft via-billsoft/40 to-billsoft-light',
    tint: 'bg-gradient-to-b from-billsoft-light to-white',
    colTint: 'bg-billsoft-light/60'
  },
  hrms: {
    icon: Users2,
    tab: 'bg-hrms text-white border-hrms',
    tabActive: 'bg-white text-hrms-dark ring-1 ring-hrms/30 shadow-sm',
    tabHover: 'text-slate-600 hover:bg-white hover:text-hrms-dark hover:ring-1 hover:ring-hrms/20',
    iconHover: 'bg-white text-slate-500 group-hover:bg-hrms-light group-hover:text-hrms',
    card: 'card-shadow-purple border-violet-200/80',
    btn: 'btn-hrms',
    text: 'text-hrms',
    bar: 'bg-hrms',
    rowActive: 'border-hrms/70 bg-hrms-light/60',
    ring: 'ring-2 ring-hrms/50',
    radio: 'border-hrms bg-hrms text-white',
    chip: 'bg-hrms-light text-hrms',
    head: 'bg-hrms-light text-hrms-dark',
    glow: 'bg-gradient-to-b from-hrms via-hrms/40 to-hrms-light',
    tint: 'bg-gradient-to-b from-hrms-light to-white',
    colTint: 'bg-hrms-light/60'
  },
  crm: {
    icon: Handshake,
    tab: 'bg-crm text-white border-crm',
    tabActive: 'bg-white text-crm-dark ring-1 ring-crm/30 shadow-sm',
    tabHover: 'text-slate-600 hover:bg-white hover:text-crm-dark hover:ring-1 hover:ring-crm/20',
    iconHover: 'bg-white text-slate-500 group-hover:bg-crm-light group-hover:text-crm',
    card: 'card-shadow-orange border-orange-200/80',
    btn: 'btn-crm',
    text: 'text-crm',
    bar: 'bg-crm',
    rowActive: 'border-crm/70 bg-crm-light/60',
    ring: 'ring-2 ring-crm/50',
    radio: 'border-crm bg-crm text-white',
    chip: 'bg-crm-light text-crm',
    head: 'bg-crm-light text-crm-dark',
    glow: 'bg-gradient-to-b from-crm via-crm/40 to-crm-light',
    tint: 'bg-gradient-to-b from-crm-light to-white',
    colTint: 'bg-crm-light/60'
  }
};

// Returns { amount, symbol, value, suffix, was } for display, or null when the price is not set yet.
// `was` = the monthly price struck through when yearly billing is cheaper.
export function getDisplayPrice(price, countryCode, billing) {
  const p = price?.[countryCode];
  if (!p) return null;
  const { symbol, locale } = PRICING_CURRENCY[countryCode] || PRICING_CURRENCY.IN;
  const num = (n) => Math.round(n).toLocaleString(locale);

  if (billing === 'yearly' && typeof p.yearly === 'number') {
    const value = num(p.yearly / 12);
    const was = typeof p.monthly === 'number' && p.monthly > p.yearly / 12 ? `${symbol}${num(p.monthly)}` : null;
    return { amount: `${symbol}${value}`, symbol, value, suffix: '/month, billed yearly', was };
  }
  if (typeof p.monthly === 'number') {
    const value = num(p.monthly);
    return { amount: `${symbol}${value}`, symbol, value, suffix: '/month', was: null };
  }
  return null;
}

// Best yearly saving across all products, e.g. 17 (percent). 0 when prices are not set.
export function getMaxYearlySaving(products, countryCode) {
  let best = 0;
  products.forEach((product) =>
    product.tiers.forEach(({ price }) => {
      const p = price?.[countryCode];
      if (p && p.monthly && p.yearly) {
        best = Math.max(best, Math.round((1 - p.yearly / (p.monthly * 12)) * 100));
      }
    })
  );
  return best;
}
