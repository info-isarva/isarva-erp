// One list of public pages: used by the sitemap, the page-level structured data and the footer date.
// `lastModified` is the date the page's own content last changed. Update only the page you edited:
// a shared or build-time date on every page is a false freshness signal, so Google ignores it.
export const ROUTES = [
  { path: '/', lastModified: '2026-12-30', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/sa', lastModified: '2026-12-30', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/about', lastModified: '2026-12-31', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/solutions', lastModified: '2026-12-30', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/erp-features', lastModified: '2026-12-30', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/why-choose-us', lastModified: '2026-12-31', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/contact', lastModified: '2026-12-30', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/billsoft', lastModified: '2026-12-30', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/sa/billsoft', lastModified: '2026-12-31', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/restaurant-pos', lastModified: '2026-12-30', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/sa/restaurant-pos', lastModified: '2026-12-31', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/hrms', lastModified: '2026-12-30', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/sa/hrms', lastModified: '2026-12-31', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/crm', lastModified: '2026-12-28', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/sa/crm', lastModified: '2026-12-31', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/pricing', lastModified: '2026-12-30', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/verticals/restaurant', lastModified: '2026-12-28', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/verticals/manufacturing', lastModified: '2026-12-28', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/verticals/bpo-ites', lastModified: '2026-12-28', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/verticals/banking-financial-services', lastModified: '2026-12-30', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/blog', lastModified: '2026-12-31', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/blog/gst-e-invoicing-guide', lastModified: '2026-12-31', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/zatca-phase-2-guide', lastModified: '2026-12-31', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/compare', lastModified: '2026-12-31', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/compare/petpooja', lastModified: '2026-12-31', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/compare/foodics', lastModified: '2026-12-31', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/compare/tally', lastModified: '2026-12-31', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/compare/zoho-books', lastModified: '2026-12-31', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/privacy-policy', lastModified: '2026-12-31', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/terms', lastModified: '2026-12-31', changeFrequency: 'yearly', priority: 0.3 }
];

// Pages that exist in an India and a Saudi version: [India path, Saudi path]
export const REGIONAL_PAIRS = [
  ['/', '/sa'],
  ['/billsoft', '/sa/billsoft'],
  ['/restaurant-pos', '/sa/restaurant-pos'],
  ['/hrms', '/sa/hrms'],
  ['/crm', '/sa/crm']
];

// The Saudi version of a page for Saudi visitors, or the same link when there is none.
export const regionalHref = (href, country) =>
  (country === 'SA' && REGIONAL_PAIRS.find(([india]) => india === href)?.[1]) || href;

// ISO date of a page's last content change; undefined for pages that are not public.
export const lastModifiedFor = (path) => ROUTES.find((route) => route.path === path)?.lastModified;

export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric' });
