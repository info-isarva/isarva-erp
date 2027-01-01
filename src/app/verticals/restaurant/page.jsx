import RestaurantPageContent from '../../../components/restaurant/RestaurantPageContent';
import { jsonLdHtml, softwareProduct } from '../../../lib/structured-data';

const title = 'Restaurant Management Software & Billing | ISARVA ERP';
const description =
  'Restaurant software: tables, KDS, billing, recipe costing, shifts & branches for India & Saudi Arabia.';
const url = 'https://www.isarvaerp.com/verticals/restaurant';
const ogImage = '/images/og/restaurant-vertical-og.jpg';

export const metadata = {
  title,
  description,
  keywords:
    'restaurant management software, restaurant ERP, restaurant software India, restaurant software Saudi Arabia, recipe costing software, restaurant inventory software, multi branch restaurant software',
  alternates: {
    canonical: url,
  },
  openGraph: {
    title,
    description,
    url,
    siteName: 'ISARVA ERP',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ogImage,
        secureUrl: `https://www.isarvaerp.com${ogImage}`,
        width: 1200,
        height: 630,
        alt: 'ISARVA restaurant software showing a live table plan',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [ogImage],
  },
};

const JSON_LD = softwareProduct({
  path: '/verticals/restaurant',
  name: 'ISARVA for Restaurants',
  description,
  category: 'BusinessApplication',
  image: ogImage,
});

export default function RestaurantVerticalPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(JSON_LD)} />
      <RestaurantPageContent />
    </>
  );
}
