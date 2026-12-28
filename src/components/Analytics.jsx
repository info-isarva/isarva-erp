'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { GA_MEASUREMENT_ID, canTrack, gtag } from '../lib/tracking';

// Loads Google Analytics once the page is ready. Moving between pages is counted by Analytics itself.
export default function Analytics() {
  const pathname = usePathname();
  const admin = Boolean(pathname?.startsWith('/admin'));

  useEffect(() => {
    if (!canTrack()) return;
    // Google's own switch: keeps the admin area out of the reports
    window[`ga-disable-${GA_MEASUREMENT_ID}`] = admin;
    if (admin || document.getElementById('google-analytics')) return;
    gtag('js', new Date());
    gtag('config', GA_MEASUREMENT_ID);
    const script = document.createElement('script');
    script.id = 'google-analytics';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
  }, [admin]);

  return null;
}
