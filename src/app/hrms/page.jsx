import HrmsPageContent from '../../components/hrms/HrmsPageContent';
import { jsonLdHtml, softwareProduct } from '../../lib/structured-data';

export const metadata = {
  title: 'ISARVA HRMS – Payroll, Attendance & Compliance Software',
  description: 'HRMS & payroll software: biometric/GPS attendance, PF, ESI, TDS & WPS compliance. Live in 2–5 days.',
  keywords: 'HRMS software India, Payroll software India, Biometric attendance software, GPS attendance app, PF ESI TDS compliance software, Employee self service portal, Cloud payroll ERP, Saudi Arabia WPS payroll',
  alternates: {
    canonical: 'https://www.isarvaerp.com/hrms',
    languages: {
      'en-IN': 'https://www.isarvaerp.com/hrms',
      'en-SA': 'https://www.isarvaerp.com/sa/hrms',
      'x-default': 'https://www.isarvaerp.com/hrms',
    },
  },
  openGraph: {
    title: 'ISARVA HRMS – Payroll, Attendance & Compliance Software',
    description: 'Automate monthly payroll, manage shifts, sync biometric punches, and generate 1-click statutory payslips with ISARVA HRMS.',
    url: 'https://www.isarvaerp.com/hrms',
    siteName: 'ISARVA ERP',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/og/hrms-og.jpg',
        secureUrl: 'https://www.isarvaerp.com/images/og/hrms-og.jpg',
        width: 1200,
        height: 630,
        alt: 'ISARVA HRMS & Payroll Dashboard Interface',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ISARVA HRMS & Payroll Software – Automated Workforce Platform',
    description: 'Automate payroll, track biometric attendance, ensure 100% statutory tax compliance, and empower staff on mobile & web.',
    images: ['/images/og/hrms-og.jpg'],
  },
};

const JSON_LD = softwareProduct({
  path: '/hrms',
  name: 'ISARVA HRMS & Payroll',
  description: metadata.description,
  category: 'BusinessApplication',
  image: '/images/og/hrms-og.jpg'
});

export default function HrmsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(JSON_LD)} />
      <HrmsPageContent />
    </>
  );
}
