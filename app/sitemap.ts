import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site-url';

// Generated as sitemap.xml at build time (also with the static FTP export)
export const dynamic = 'force-static';

// Only public pages; the sections (Wie ben ik?, Ons aanbod, ...) live on the home page
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
