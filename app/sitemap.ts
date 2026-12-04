import type { MetadataRoute } from 'next';
import { FRAGRANCES } from '@/lib/catalog';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/shop', '/best-sellers', '/find-your-scent', '/gallery', '/gift-builder', '/gift-cards', '/about', '/wholesale', '/contact', '/faq', '/shipping-returns', '/privacy', '/terms'];
  const now = new Date();
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: now, changeFrequency: 'weekly' as const, priority: p === '' ? 1 : 0.7 })),
    ...FRAGRANCES.map((f) => ({ url: `${SITE_URL}/fragrance/${f.slug}`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.8 })),
  ];
}
