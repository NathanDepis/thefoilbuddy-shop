import { FEATURED_PRODUCT_SLUG } from '@/lib/i18n';
import { isPartnerProduct } from '@/lib/partner-products';

type Sortable = { slug?: string | null };

/** Featured new tool first, then the other Foil Buddy tools, then partner products. */
export function sortCatalog<T extends Sortable>(items: T[]): T[] {
  const rank = (p: T) => {
    const slug = (p.slug ?? '').normalize('NFC');
    if (slug === FEATURED_PRODUCT_SLUG) return 0;
    return isPartnerProduct(slug) ? 2 : 1;
  };
  return items
    .map((p, i) => ({ p, i }))
    .sort((a, b) => rank(a.p) - rank(b.p) || a.i - b.i)
    .map((x) => x.p);
}

export function isFoilBuddyTool(slug: string | null | undefined): boolean {
  return !isPartnerProduct(slug);
}
