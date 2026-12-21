import PosPageContent from '../../../components/pos/PosPageContent';
import { jsonLdHtml, softwareProduct } from '../../../lib/structured-data';

export const metadata = {
  title: 'ISARVA Restaurant POS Saudi Arabia – ZATCA Phase 2, Arabic RTL & KDS',
  description: 'Bilingual Arabic & English Restaurant POS for Saudi Arabia with ZATCA Phase 2 15% VAT QR e-invoicing, mada/Apple Pay/STC Pay, HungerStation/Jahez/Keeta sync, KDS, and accounting exports.',
  keywords: 'Restaurant POS Saudi Arabia, ZATCA Phase 2 POS, Arabic English RTL restaurant POS, HungerStation POS integration, Jahez POS integration, Keeta POS integration, mada Apple Pay STC Pay POS, 15% VAT QR restaurant billing, Saudi cafe POS software',
  alternates: {
    languages: {
      'en-IN': 'https://www.isarvaerp.com/restaurant-pos',
      'en-SA': 'https://www.isarvaerp.com/sa/restaurant-pos',
      'x-default': 'https://www.isarvaerp.com/restaurant-pos',
    },
    canonical: 'https://www.isarvaerp.com/sa/restaurant-pos',
  },
  openGraph: {
    title: 'ISARVA Restaurant POS Saudi Arabia – ZATCA Phase 2, Arabic RTL & KDS',
    description: 'Bilingual Arabic & English restaurant management with live floor plans, KDS, HungerStation/Jahez/Keeta sync, and ZATCA Phase 2 15% VAT QR invoicing.',
    url: 'https://www.isarvaerp.com/sa/restaurant-pos',
    siteName: 'ISARVA ERP Saudi Arabia',
    locale: 'ar_SA',
    type: 'website',
    images: [
      {
        url: '/images/og/restaurant-pos-og.jpg',
        secureUrl: 'https://www.isarvaerp.com/images/og/restaurant-pos-og.jpg',
        width: 1200,
        height: 630,
        alt: 'ISARVA Restaurant POS Saudi Arabia — Bilingual ZATCA Phase 2 Cloud POS',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ISARVA Restaurant POS Saudi Arabia – ZATCA Phase 2 & Arabic RTL',
    description: 'Manage floor tables, fire KDS tickets, sync HungerStation/Jahez/Keeta, and issue ZATCA Phase 2 15% VAT bilingual receipts.',
    images: ['/images/og/restaurant-pos-og.jpg'],
  },
};

const JSON_LD = softwareProduct({
  path: '/sa/restaurant-pos',
  name: 'ISARVA Restaurant POS Saudi Arabia',
  description: metadata.description,
  category: 'BusinessApplication',
  image: '/images/og/restaurant-pos-og.jpg'
});

export default function SaudiRestaurantPosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(JSON_LD)} />
      <PosPageContent initialCountry="SA" />
    </>
  );
}
