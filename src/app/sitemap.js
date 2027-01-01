const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.isarvaerp.com';

const PUBLIC_ROUTES = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/sa', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/solutions', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/erp-features', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/why-choose-us', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/billsoft', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/restaurant-pos', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/sa/restaurant-pos', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/hrms', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/crm', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/pricing', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/verticals/restaurant', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/verticals/manufacturing', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/verticals/bpo-ites', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/verticals/banking-financial-services', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.3 }
];

// Pages that exist in an India and a Saudi version: [India path, Saudi path]
const REGIONAL_PAIRS = [
  ['/', '/sa'],
  ['/restaurant-pos', '/sa/restaurant-pos']
];

const urlFor = (path) => `${SITE_URL}${path === '/' ? '' : path}`;

function alternatesFor(path) {
  const pair = REGIONAL_PAIRS.find((paths) => paths.includes(path));
  if (!pair) return {};
  const [india, saudi] = pair.map(urlFor);
  return { alternates: { languages: { 'en-IN': india, 'en-SA': saudi, 'x-default': india } } };
}

// No lastModified: a build-time date on every page is a false freshness signal, so Google ignores it.
export default function sitemap() {
  return PUBLIC_ROUTES.map((route) => ({
    url: urlFor(route.path),
    ...alternatesFor(route.path),
    changeFrequency: route.changeFrequency,
    priority: route.priority
  }));
}
