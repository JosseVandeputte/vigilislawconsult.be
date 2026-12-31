import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site-url';

// Generated as robots.txt at build time (also with the static FTP export)
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Booking (behind an access code) and admin: nothing to find for search engines
      disallow: ['/admin', '/reservatie'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
