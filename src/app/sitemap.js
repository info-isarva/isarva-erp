import { REGIONAL_PAIRS, ROUTES } from '../lib/routes';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.isarvaerp.com';

const urlFor = (path) => `${SITE_URL}${path === '/' ? '' : path}`;

function alternatesFor(path) {
  const pair = REGIONAL_PAIRS.find((paths) => paths.includes(path));
  if (!pair) return {};
  const [india, saudi] = pair.map(urlFor);
  return { alternates: { languages: { 'en-IN': india, 'en-SA': saudi, 'x-default': india } } };
}

export default function sitemap() {
  return ROUTES.map(({ path, lastModified, changeFrequency, priority }) => ({
    url: urlFor(path),
    lastModified,
    ...alternatesFor(path),
    changeFrequency,
    priority
  }));
}
