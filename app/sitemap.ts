import type { MetadataRoute } from 'next';
import { LOCALES } from '@/lib/i18n';
import { PRODUCT_META } from '@/lib/seo-meta';
import { COMPARE_LANGS, COMPARE_PATHS } from '@/lib/compare-apps';

const SITE = 'https://www.thefoilbuddy.com';

const PRODUCT_PATHS = Object.keys(PRODUCT_META.fr).map((s) => `/shop/${encodeURIComponent(s)}`);
const STATIC_PATHS = ['', '/shop', '/app', '/ia', '/about', ...PRODUCT_PATHS, '/privacy', '/terms', '/legal', '/returns'];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const compareAlt = Object.fromEntries(COMPARE_LANGS.map((l) => [l, `${SITE}${COMPARE_PATHS[l]}`]));
  const compare = COMPARE_LANGS.map((l) => ({
    url: `${SITE}${COMPARE_PATHS[l]}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
    alternates: { languages: compareAlt },
  }));
  return [...compare, ...LOCALES.flatMap((locale) =>
    STATIC_PATHS.map((path) => ({
      url: `${SITE}/${locale}${path}`,
      lastModified: now,
      changeFrequency: path === '' || path === '/shop' ? ('weekly' as const) : ('monthly' as const),
      priority: path === '' ? 1 : path === '/shop' || path === '/app' || path.startsWith('/shop/') ? 0.9 : 0.5,
      alternates: {
        languages: Object.fromEntries(LOCALES.map((l) => [l, `${SITE}/${l}${path}`])),
      },
    })),
  )];
}
