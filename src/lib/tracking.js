// Google codes of the live site. Both are public (they appear in the page source); an empty one switches its part off.

// Google Analytics > Admin > Data streams > Measurement ID, like G-XXXXXXXXXX
export const GA_MEASUREMENT_ID = 'G-V4M1NJQEYL';

// Search Console > Settings > Ownership verification > HTML tag: only the text inside content="..."
export const GOOGLE_SITE_VERIFICATION = 'OmZM2GwHFLzz-JcVZ0r1eXFg6nb2MMGJbbOfhaVQWRM';

// Only real visitors count: not local work, not preview copies
const LIVE_HOSTS = ['isarvaerp.com', 'www.isarvaerp.com'];

export const canTrack = () => Boolean(GA_MEASUREMENT_ID) && LIVE_HOSTS.includes(window.location.hostname);

export function gtag() {
  window.dataLayer = window.dataLayer || [];
  // Google's script expects the arguments object itself, not an array
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

/** Counts a sent enquiry. Never pass names, emails, phone numbers or messages: Google does not allow personal data. */
export function trackLead({ form, product, country }) {
  try {
    if (canTrack()) gtag('event', 'generate_lead', { form_type: form, product: product || 'General', market: country });
  } catch {
    // Counting must never get in the way of an enquiry
  }
}
