// Pricing page data (/pricing).
// HOW TO ADD PRICES: set `price.IN` / `price.SA` to { monthly: 1499, yearly: 14990 } (numbers, per month / per year).
// While a price is null the card shows "Pricing on request" with a "Book a demo" button. Yearly saving % is calculated automatically.
// TODO (sales): confirm every tier limit marked "TODO" before launch.

export const PRICING_CURRENCY = {
  IN: { symbol: '₹', locale: 'en-IN', taxNote: 'Prices exclude 18% GST' },
  SA: { symbol: 'SAR ', locale: 'en-SA', taxNote: 'Prices exclude 15% VAT' }
};

const emptyPrice = () => ({ IN: { monthly: null, yearly: null }, SA: { monthly: null, yearly: null } });

export const TIER_NAMES = ['Starter', 'Growth', 'Enterprise'];

export const PRICING_PRODUCTS = [
  {
    id: 'pos',
    name: 'Restaurant POS',
    lead: 'Restaurant POS',
    href: '/restaurant-pos',
    tagline: 'Billing, KDS, online orders and recipe stock for restaurants, cafes and QSR chains.',
    // Pricing card (one card per product)
    subtitle: 'Run your restaurant with ease',
    price: emptyPrice(),
    features: ['Fast billing & POS', 'Kitchen display (KDS)', 'Menu & recipe stock', 'Sales reports & analytics'],
    tiers: [
      {
        id: 'starter',
        bestFor: 'Single outlet or cafe',
        price: emptyPrice(),
        highlights: ['1 outlet', 'Fast counter & split billing', 'Dynamic floor & table layouts', 'Daily sales reports']
      },
      {
        id: 'growth',
        popular: true,
        bestFor: 'Growing restaurants',
        price: emptyPrice(),
        highlights: ['Up to 3 outlets', 'Kitchen display (KDS)', 'Delivery aggregators on 1 board', 'Recipe BOM & stock depletion']
      },
      {
        id: 'enterprise',
        bestFor: 'Chains & cloud kitchens',
        price: emptyPrice(),
        highlights: ['Unlimited outlets', 'Central menu & pricing control', 'Shift analytics & day-close BI', 'Dedicated account manager']
      }
    ],
    comparison: [
      {
        group: 'Billing & orders',
        rows: [
          { label: 'Outlets', values: ['1', 'Up to 3', 'Unlimited'] }, // TODO
          { label: 'Counter & split billing', values: [true, true, true] },
          { label: 'Floor & table layouts', values: [true, true, true] },
          { label: 'Kitchen display (KDS)', values: [false, true, true] },
          { label: 'Online order aggregators', values: [false, true, true] }
        ]
      },
      {
        group: 'Stock & reporting',
        rows: [
          { label: 'Recipe BOM & stock depletion', values: [false, true, true] },
          { label: 'Central menu & pricing control', values: [false, false, true] },
          { label: 'Shift analytics & day-close BI', values: ['Basic', 'Standard', 'Advanced'] }
        ]
      }
    ]
  },
  {
    id: 'billsoft',
    name: 'Billing Software',
    lead: 'Billing Software',
    href: '/billsoft',
    tagline: 'GST & VAT accounting, e-invoicing and multi-branch books in one place.',
    subtitle: 'Smart accounting for your business',
    price: emptyPrice(),
    features: ['GST & ZATCA e-invoicing', 'Financial reports', 'Invoicing & billing', 'Multi-branch books'],
    tiers: [
      {
        id: 'starter',
        bestFor: 'Small businesses',
        price: emptyPrice(),
        highlights: ['1 business entity', 'GST / VAT invoicing', 'Customer & vendor ledgers', '13+ invoice themes']
      },
      {
        id: 'growth',
        popular: true,
        bestFor: 'Growing traders & distributors',
        price: emptyPrice(),
        highlights: ['Up to 3 branches', 'E-invoicing & e-way bills', 'Multi-warehouse stock', 'Bank reconciliation']
      },
      {
        id: 'enterprise',
        bestFor: 'Multi-entity groups',
        price: emptyPrice(),
        highlights: ['Unlimited branches', 'AI financial analytics & BI', 'Consolidated group reporting', 'Dedicated account manager']
      }
    ],
    comparison: [
      {
        group: 'Accounting & compliance',
        rows: [
          { label: 'Branches / entities', values: ['1', 'Up to 3', 'Unlimited'] }, // TODO
          { label: 'GST / VAT invoicing', values: [true, true, true] },
          { label: 'E-invoicing (IRN / ZATCA)', values: [false, true, true] },
          { label: 'E-way bill lifecycle', values: [false, true, true] },
          { label: 'Customer & vendor ledgers', values: [true, true, true] }
        ]
      },
      {
        group: 'Inventory & insights',
        rows: [
          { label: 'Multi-warehouse stock', values: [false, true, true] },
          { label: 'Bank reconciliation', values: [false, true, true] },
          { label: 'AI financial analytics & BI', values: [false, false, true] }
        ]
      }
    ]
  },
  {
    id: 'hrms',
    name: 'HRMS & Payroll',
    lead: 'HRMS',
    href: '/hrms',
    popular: true, // "Most popular" badge on the /pricing plan cards
    tagline: 'Attendance, payroll and statutory compliance from hire to retire.',
    subtitle: 'Manage your team with confidence',
    price: emptyPrice(),
    features: ['Employee management', 'Payroll processing', 'Attendance & leave', 'Statutory compliance'],
    tiers: [
      {
        id: 'starter',
        bestFor: 'Small teams',
        price: emptyPrice(),
        highlights: ['Digital employee records', 'Leave & shift workflows', 'Monthly payroll', 'Employee self-service']
      },
      {
        id: 'growth',
        popular: true,
        bestFor: 'Multi-location teams',
        price: emptyPrice(),
        highlights: ['Biometric device sync', 'Mobile GPS geofencing', 'PF, ESI, TDS / GOSI engine', 'Document onboarding']
      },
      {
        id: 'enterprise',
        bestFor: 'Large workforces',
        price: emptyPrice(),
        highlights: ['Multi-company payroll', 'Labour cost & retention analytics', 'Custom approval chains', 'Dedicated account manager']
      }
    ],
    comparison: [
      {
        group: 'People & attendance',
        rows: [
          { label: 'Employee records & documents', values: [true, true, true] },
          { label: 'Leave & shift workflows', values: [true, true, true] },
          { label: 'Biometric device sync', values: [false, true, true] },
          { label: 'Mobile GPS geofencing', values: [false, true, true] }
        ]
      },
      {
        group: 'Payroll & insights',
        rows: [
          { label: 'Payroll runs', values: ['Monthly', 'Monthly + off-cycle', 'Multi-company'] }, // TODO
          { label: 'Statutory engine (PF, ESI, TDS / GOSI)', values: ['Basic', true, true] },
          { label: 'Labour cost & retention analytics', values: [false, false, true] }
        ]
      }
    ]
  },
  {
    id: 'crm',
    name: 'CRM & Sales',
    lead: 'CRM',
    href: '/crm',
    tagline: 'Leads, pipeline, quotes and follow-ups in one connected record.',
    subtitle: 'Build stronger customer relationships',
    price: emptyPrice(),
    features: ['Lead management', 'Sales pipeline', 'Quotes & follow-ups', 'Business analytics'],
    tiers: [
      {
        id: 'starter',
        bestFor: 'Small sales teams',
        price: emptyPrice(),
        highlights: ['Central lead inbox', 'Visual deal pipeline', 'Calls & meetings calendar', 'Contact history']
      },
      {
        id: 'growth',
        popular: true,
        bestFor: 'Scaling sales teams',
        price: emptyPrice(),
        highlights: ['Automated lead distribution', 'Quotes in under 60 seconds', 'WhatsApp & email from the record', 'Quote-to-invoice in Billing Software']
      },
      {
        id: 'enterprise',
        bestFor: 'Multi-team organisations',
        price: emptyPrice(),
        highlights: ['Sales velocity & revenue analytics', 'Custom pipelines per team', 'Role-based access', 'Dedicated account manager']
      }
    ],
    comparison: [
      {
        group: 'Pipeline',
        rows: [
          { label: 'Lead inbox & contact history', values: [true, true, true] },
          { label: 'Visual deal pipeline', values: [true, true, true] },
          { label: 'Automated lead distribution', values: [false, true, true] },
          { label: 'Custom pipelines per team', values: [false, false, true] }
        ]
      },
      {
        group: 'Quotes & insights',
        rows: [
          { label: 'Quotations', values: ['Basic', true, true] },
          { label: 'Quote-to-invoice in Billing Software', values: [false, true, true] },
          { label: 'Sales velocity & revenue analytics', values: [false, false, true] }
        ]
      }
    ]
  }
];

export const SUITE_BUNDLE = {
  name: 'ISARVA Full Suite',
  subtitle: 'Everything in one platform',
  // Card bullets (shorter than `points`)
  features: ['All four products included', 'One shared dashboard', 'Priority onboarding', 'Dedicated account manager'],
  tagline: 'POS, Billing Software, HRMS and CRM on one shared ledger — one subscription, one login, one support team.',
  price: emptyPrice(),
  points: [
    'All four products, connected in real time',
    'Sales, stock, payroll and pipeline in one dashboard',
    'Single subscription with no per-user penalty',
    'Priority onboarding and data migration'
  ]
};

export const PRICING_ADDONS = [
  { icon: 'Store', title: 'Extra branch or outlet', desc: 'Add locations to any plan without changing tier.' },
  { icon: 'FileCheck2', title: 'E-invoicing pack', desc: 'IRN / ZATCA e-invoicing for plans that do not include it.' },
  { icon: 'MessageCircle', title: 'WhatsApp messaging', desc: 'Send invoices, payslips and reminders on WhatsApp.' },
  { icon: 'DatabaseZap', title: 'Data migration', desc: 'We move your data from Tally, Busy or spreadsheets.' },
  { icon: 'GraduationCap', title: 'On-site training', desc: 'Hands-on sessions for your team at your location.' },
  { icon: 'Fingerprint', title: 'Biometric devices', desc: 'Supply and setup of attendance hardware.' }
];

export const PRICING_INCLUDED = [
  { icon: 'Rocket', title: 'Guided onboarding', desc: 'Setup, configuration and go-live support.' },
  { icon: 'ShieldCheck', title: 'GST & ZATCA ready', desc: 'Statutory updates applied automatically.' },
  { icon: 'Headphones', title: 'Local support', desc: 'Phone, email and WhatsApp support in your time zone.' },
  { icon: 'RefreshCw', title: 'Free updates', desc: 'New features and fixes at no extra cost.' },
  { icon: 'Lock', title: 'Secure cloud', desc: 'Daily backups, encryption and role-based access.' },
  { icon: 'Smartphone', title: 'Mobile apps', desc: 'Web and mobile access included in every plan.' }
];

export const PRICING_FAQS = {
  badge: 'PRICING FAQ',
  title: 'Pricing Questions, Answered',
  subtitle: 'Everything you need to know about plans, billing and upgrades.',
  items: [
    { q: 'Do you charge per user?', a: 'No. ISARVA plans are priced per business, branch or module — not per user — so you can add staff without your bill jumping.' },
    { q: 'Can I start with one product and add more later?', a: 'Yes. Start with any single product and add others at any time. Moving to the Full Suite later counts what you already pay.' },
    { q: 'Is there a monthly and a yearly option?', a: 'Yes. You can pay monthly or yearly. Yearly billing costs less than paying month to month.' },
    { q: 'Are taxes included in the price?', a: 'Prices shown exclude GST in India and VAT in Saudi Arabia. Tax is added on your invoice.' },
    { q: 'Can I upgrade or downgrade my plan?', a: 'Yes. Upgrades apply immediately; downgrades apply from your next billing cycle.' },
    { q: 'Is onboarding included?', a: 'Every plan includes guided onboarding. Data migration and on-site training are available as add-ons.' }
  ]
};
