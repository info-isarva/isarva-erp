import BpoPageContent from '../../../components/bpo/BpoPageContent';
import { jsonLdHtml, softwareProduct } from '../../../lib/structured-data';

const title = 'BPO & ITES Software – Shifts, Attendance & Payroll | ISARVA ERP';
const description =
  'Software for BPO and ITES companies: plan day and night shifts, record biometric attendance, add overtime and night allowance, and run payroll in one system.';
const url = 'https://www.isarvaerp.com/verticals/bpo-ites';
const ogImage = '/images/og/hrms-og.jpg';

export const metadata = {
  title,
  description,
  keywords:
    'BPO software, ITES software, BPO payroll software, call center shift scheduling software, BPO attendance software, night shift allowance payroll, 24/7 shift roster software',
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
        alt: 'ISARVA HRMS for BPO and ITES companies',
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
  path: '/verticals/bpo-ites',
  name: 'ISARVA for BPO and ITES',
  description,
  category: 'BusinessApplication',
  image: ogImage,
});

export default function BpoVerticalPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(JSON_LD)} />
      <BpoPageContent />
    </>
  );
}
