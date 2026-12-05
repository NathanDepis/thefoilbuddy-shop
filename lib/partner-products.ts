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
const A3D_SHIPS_FROM = '2026-12-31';

export const PARTNER_PRODUCTS: Record<string, PartnerExtra> = {
  'leash-foil-lotura-dortokai': {
    brand: 'Dortokai',
    byline: {
      fr: 'by Dortokai, petite boutique basée à Hendaye, au Pays basque',
      en: 'by Dortokai, a small shop based in Hendaye, in the Basque Country',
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

/**
 * Foil Buddy products on pre-order with no ship date yet (new tool series).
 * Not partner products: they keep the tool blocks (Titan 2 warning, bundle promo).
 */
const PREORDER_NO_DATE = new Set<string>([]);

/** True for any pre-order product (partner with a date, or Foil Buddy without date). */
export function isPreorder(slug: string | null | undefined): boolean {
  if (!slug) return false;
  return Boolean(partnerExtra(slug)?.preorderShipsFrom) || PREORDER_NO_DATE.has(slug.normalize('NFC'));
}

/** "Précommande — expédition fin décembre" / "Pre-order — ships end of December" (A3D, 05/12). */
export function preorderLabel(locale: Locale, slug: string | null | undefined): string | undefined {
  if (slug && PREORDER_NO_DATE.has(slug.normalize('NFC'))) {
    return locale === 'fr'
      ? 'Bientôt disponible — précommande, date d\'expédition à confirmer'
      : 'Coming soon — pre-order, ship date to be confirmed';
  }
  const iso = partnerExtra(slug)?.preorderShipsFrom;
  if (!iso) return undefined;
  return locale === 'fr' ? 'Précommande — expédition fin décembre' : 'Pre-order — ships end of December';
}

/** Wix product ids of pre-order products (used in the cart, where only ids are known). */
export const PREORDER_WIX_IDS = new Set<string>([
  '1bd15d52-5e26-4dc3-948d-a77c428401b4', // A3D pochette
  'c04cd725-9417-47f2-8447-1de5ea9689f5', // A3D Mouthmount
]);
export function preorderCartNote(locale: Locale): string {
  return locale === 'fr' ? 'Précommande — expédition fin décembre' : 'Pre-order — ships end of December';
}

export function preorderBadge(locale: Locale): string {
  return locale === 'fr' ? 'Précommande' : 'Pre-order';
}

/** Why a partner product belongs with the TheFoilBuddy app (product page + shop note). */
export const PARTNER_APP_BLOCK: Record<string, Record<Locale, { kicker: string; text: string }>> = {
  'mouthmount-a3d-sport': {
    fr: {
      kicker: "Avec l'app TheFoilBuddy",
      text: "Filme ta session à la première personne. Dans l'app TheFoilBuddy, le monteur vidéo cale ta vidéo sur ta trace GPS : ta vitesse s'affiche sur les images, au bon moment. Tu en sors un clip avec tes stats, prêt à partager.",
    },
    en: {
      kicker: 'With the TheFoilBuddy app',
      text: 'Film your session first-person. In the TheFoilBuddy app, the video editor syncs your footage with your GPS track: your speed shows on screen, at the right moment. You get a clip with your stats, ready to share.',
    },
  },
  'pochette-etanche-a3d-sport': {
    fr: {
      kicker: "Avec l'app TheFoilBuddy",
      text: "Ton téléphone vient sur l'eau avec toi, au sec. Lance l'enregistrement dans l'app TheFoilBuddy avant de partir : le GPS trace ta session, et le coach IA te débriefe au retour. Et s'il y a un pépin, ton téléphone est sur toi.",
    },
    en: {
      kicker: 'With the TheFoilBuddy app',
      text: "Your phone comes on the water with you, kept dry. Start recording in the TheFoilBuddy app before you paddle out: GPS tracks your session, and the AI coach debriefs you back on the beach. And if something goes wrong, your phone is on you.",
    },
  },
};
