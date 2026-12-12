import ManufacturingPageContent from '../../../components/manufacturing/ManufacturingPageContent';
import { jsonLdHtml, softwareProduct } from '../../../lib/structured-data';

const title = 'Manufacturing ERP Software – BOM, Production, QC & GST | ISARVA ERP';
const description =
  'End-to-end Manufacturing ERP for India and GCC: multi-level BOM, manufacturing orders, work centers, job-work subcontracting, quality checks, and GST compliance.';
const url = 'https://www.isarvaerp.com/verticals/manufacturing';
const ogImage = '/images/manufacturing/manufacturing-shop-floor.jpg';

export const metadata = {
  title,
  description,
  keywords:
    'Manufacturing ERP software India, BOM software, production planning ERP, manufacturing order tracking, work center job cards, subcontracting job work GST ITC-04, quality control ERP, batch manufacturing software',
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
        alt: 'ISARVA Manufacturing ERP — Shop Floor, BOM & Quality Control Platform',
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
