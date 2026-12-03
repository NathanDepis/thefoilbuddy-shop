import type { Locale } from '@/lib/i18n';

/**
 * Products sold on thefoilbuddy.com but made by partners (Dortokai, A3D Sport).
 * Drives the brand byline, the pre-order notice, and hides blocks that only
 * make sense for the Foil Buddy titanium tools (Titan 2 warning, stock line).
 */
export type PartnerExtra = {
  brand: string;
  byline: Record<Locale, string>;
  href: string;
  /** ISO date (YYYY-MM-DD) from which pre-orders ship. Absent = in stock. */
  preorderShipsFrom?: string;
};

// Pre-order ship date: to be confirmed once A3D confirms delivery (~mid-December).
const A3D_SHIPS_FROM = '2026-12-20';

export const PARTNER_PRODUCTS: Record<string, PartnerExtra> = {
  'leash-foil-lotura-dortokai': {
    brand: 'Dortokai',
    byline: {
      fr: 'by Dortokai, petite boutique basque',
      en: 'by Dortokai, a small Basque surf shop',
    },
    href: 'https://dortokai.eu/',
  },
  'pochette-etanche-a3d-sport': {
    brand: 'A3D Sport',
    byline: { fr: 'by A3D Sport', en: 'by A3D Sport' },
    href: 'https://a3dsport.fr/',
    preorderShipsFrom: A3D_SHIPS_FROM,
  },
  'mouthmount-a3d-sport': {
    brand: 'A3D Sport',
    byline: { fr: 'by A3D Sport', en: 'by A3D Sport' },
    href: 'https://a3dsport.fr/',
    preorderShipsFrom: A3D_SHIPS_FROM,
  },
};

export function partnerExtra(slug: string | null | undefined): PartnerExtra | undefined {
  if (!slug) return undefined;
  return PARTNER_PRODUCTS[slug.normalize('NFC')];
}

export function isPartnerProduct(slug: string | null | undefined): boolean {
  return Boolean(partnerExtra(slug));
}

function formatShipDate(locale: Locale, iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  return new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    timeZone: 'Europe/Paris',
  }).format(d);
}

/** "Précommande — expédition à partir du 20 décembre" / "Pre-order — ships from 20 December". */
export function preorderLabel(locale: Locale, slug: string | null | undefined): string | undefined {
  const iso = partnerExtra(slug)?.preorderShipsFrom;
  if (!iso) return undefined;
  const date = formatShipDate(locale, iso);
  return locale === 'fr'
    ? `Précommande — expédition à partir du ${date}`
    : `Pre-order — ships from ${date}`;
}

export function preorderBadge(locale: Locale): string {
  return locale === 'fr' ? 'Précommande' : 'Pre-order';
}
