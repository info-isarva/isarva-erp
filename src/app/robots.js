const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.isarvaerp.com';

// Keep CMS/API private; all marketing pages are open
const PRIVATE_PATHS = ['/admin', '/api/'];

// AI tools that read or cite pages. A crawler follows only the group that names it, so the private paths are repeated for these.
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot'
];

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: PRIVATE_PATHS },
      { userAgent: AI_CRAWLERS, allow: '/', disallow: PRIVATE_PATHS }
    ],
    sitemap: `${SITE_URL}/sitemap.xml`
  };
}
