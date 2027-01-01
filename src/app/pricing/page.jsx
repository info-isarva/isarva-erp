import PricingPageContent from '../../components/pricing/PricingPageContent';
import { getSiteDetails } from '../../lib/content-store';
import { PRICING_PRODUCTS } from '../../lib/content/pricing';
import { jsonLdHtml, pricedProducts, webPageGraph } from '../../lib/structured-data';

const title = 'ISARVA ERP Pricing – POS, BillSoft, HRMS & CRM Plans';
const description =
  'Compare ISARVA ERP plans: POS, BillSoft, HRMS & CRM. No per-user fees, GST & ZATCA ready. Free demo.';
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
        url: '/images/og/pricing-og.jpg',
        secureUrl: 'https://www.isarvaerp.com/images/og/pricing-og.jpg',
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
    images: ['/images/og/pricing-og.jpg']
  }
};

const PRICING_JSON_LD = webPageGraph({
  path: '/pricing',
  name: title,
  description,
  breadcrumbName: 'Pricing'
});
PRICING_JSON_LD['@graph'].push(...pricedProducts(PRICING_PRODUCTS));

export default async function PricingPage() {
  const siteDetails = await getSiteDetails();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(PRICING_JSON_LD)} />
      <PricingPageContent siteDetails={siteDetails} />
    </>
  );
}
