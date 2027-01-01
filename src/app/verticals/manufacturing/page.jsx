import ManufacturingPageContent from '../../../components/manufacturing/ManufacturingPageContent';
import { jsonLdHtml, softwareProduct } from '../../../lib/structured-data';

const title = 'Manufacturing ERP – Stock, Production, Costing | ISARVA';
const description =
  'Plan production, track stock & product costs with shop-floor displays, QC checklists and GST or ZATCA billing.';
const url = 'https://www.isarvaerp.com/verticals/manufacturing';
const ogImage = '/images/manufacturing/manufacturing-shop-floor.jpg';

export const metadata = {
  title,
  description,
  keywords:
    'manufacturing ERP software India, production planning software, factory stock management, shop floor display, machine monitoring, quality inspection checklist, product costing software, manufacturing ERP Saudi Arabia',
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
        alt: 'ISARVA Manufacturing ERP — Stock, Shop Floor and Costing',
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
  path: '/verticals/manufacturing',
  name: 'ISARVA Manufacturing ERP',
  description,
  category: 'BusinessApplication',
  image: ogImage,
});

export default function ManufacturingVerticalPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(JSON_LD)} />
      <ManufacturingPageContent />
    </>
  );
}
