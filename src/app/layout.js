import './globals.css';
import localFont from 'next/font/local';
import AosInitializer from '../components/AosInitializer';
import Analytics from '../components/Analytics';
import { GOOGLE_SITE_VERIFICATION } from '../lib/tracking';

// Site fonts (self-hosted, Fontshare ITF Free Font License: ./fonts/Fontshare-FFL-License.txt).
// Body text is Satoshi, headings are Cabinet Grotesk. The CSS variable names are kept
// (--font-inter = body, --font-space-grotesk = headings) so every existing style keeps working.
const bodyFont = localFont({
  src: './fonts/Satoshi-Variable.woff2',
  weight: '300 900',
  style: 'normal',
  variable: '--font-inter',
  display: 'swap',
  fallback: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
});

const headingFont = localFont({
  src: './fonts/CabinetGrotesk-Variable.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--font-space-grotesk',
  display: 'swap',
  fallback: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.isarvaerp.com'),
  title: 'ISARVA ERP | Smart Business Solutions for a Connected Tomorrow',
  description: 'Power your restaurant, retail and business operations with ISARVA ERP – featuring Restaurant POS, Accounting (BillSoft), HRMS and CRM with Indian GST and e-Invoicing compliance.',
  keywords: 'ISARVA ERP, Restaurant POS, BillSoft Accounting, GST e-Invoicing, HRMS, CRM, India Business Software',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  ...(GOOGLE_SITE_VERIFICATION && { verification: { google: GOOGLE_SITE_VERIFICATION } }),
  openGraph: {
    title: 'ISARVA ERP | Complete Business Management Platform',
    description: 'All-in-One ERP Platform featuring Restaurant POS, Accounting, HRMS, and CRM with Indian GST and e-Invoicing compliance.',
    url: 'https://www.isarvaerp.com',
    siteName: 'ISARVA ERP',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/isarva-og.jpg',
        secureUrl: 'https://www.isarvaerp.com/isarva-og.jpg',
        width: 1200,
        height: 630,
        alt: 'ISARVA ERP — Business Management, POS & Accounting Platform',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ISARVA ERP | Complete Business Management Platform',
    description: 'All-in-One ERP Platform featuring Restaurant POS, Accounting (BillSoft), HRMS, and CRM with Indian GST and e-Invoicing compliance.',
    images: ['/isarva-og.jpg'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${headingFont.variable}`}>
      <head>
        <link rel="icon" href="/favicon.png?v=2" type="image/png" sizes="512x512" />
      </head>
      <body className="antialiased bg-slate-50 text-slate-900 min-h-screen">
        <AosInitializer />
        <Analytics />
        {children}
      </body>
    </html>
  );
}
