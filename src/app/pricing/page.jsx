import PricingPageContent from '../../components/pricing/PricingPageContent';
import { getSiteDetails } from '../../lib/content-store';

const title = 'ISARVA ERP Pricing – POS, BillSoft, HRMS & CRM Plans';
const description =
  'Compare ISARVA ERP plans for Restaurant POS, BillSoft accounting, HRMS payroll and CRM. No per-user penalty, GST & ZATCA ready, with a Full Suite bundle.';
const url = 'https://www.isarvaerp.com/pricing';

// Details saved in /admin show here within about a minute.
export const revalidate = 60;

export const metadata = {
  title,
  description,
  keywords:
    'ISARVA ERP pricing, restaurant POS pricing, GST accounting software price, HRMS payroll software pricing, CRM software pricing, ERP plans India, ERP plans Saudi Arabia',
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: 'ISARVA ERP',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/isarva-og.jpg',
        secureUrl: 'https://www.isarvaerp.com/isarva-og.jpg',
        width: 1200,
        height: 630,
        alt: title,
        type: 'image/jpeg'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/isarva-og.jpg']
  }
};

export default async function PricingPage() {
  const siteDetails = await getSiteDetails();

  return <PricingPageContent siteDetails={siteDetails} />;
}
