import { REGIONAL_PAIRS } from './routes';
import { SITE_URL } from './structured-data';

// Full metadata (canonical, hreflang, Open Graph, Twitter) for a page, from its few unique values.
export function pageMetadata({ path, title, description, keywords, image = '/isarva-og.jpg', imageAlt = title, type = 'website', article }) {
  const url = `${SITE_URL}${path}`;
  const pair = REGIONAL_PAIRS.find((paths) => paths.includes(path));
  const saudi = path.startsWith('/sa');
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
      ...(pair && {
        languages: { 'en-IN': `${SITE_URL}${pair[0]}`, 'en-SA': `${SITE_URL}${pair[1]}`, 'x-default': `${SITE_URL}${pair[0]}` }
      })
    },
    openGraph: {
      title,
      description,
      url,
      siteName: saudi ? 'ISARVA ERP Saudi Arabia' : 'ISARVA ERP',
      locale: saudi ? 'en_SA' : 'en_IN',
      type,
      ...article,
      images: [{ url: image, secureUrl: `${SITE_URL}${image}`, width: 1200, height: 630, alt: imageAlt, type: 'image/jpeg' }]
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] }
  };
}
