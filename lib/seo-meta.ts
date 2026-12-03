import type { Locale } from '@/lib/i18n';

/**
 * Click-oriented <title> (<= 60 chars) and meta description (<= 155 chars)
 * per page and locale. Tuned 2026-11-04 from Search Console (Oct: 1.24K
 * impressions, 62 clicks; queries "the foil buddy", "foil buddy tool").
 */
export type SeoMeta = { title: string; description: string };

export const HOME_META: Record<Locale, SeoMeta> = {
  fr: {
    title: 'Foil Buddy : outil foil flottant en titane + app gratuite',
    description:
      'Clé Torx T30/T40/T45 en titane qui flotte, à glisser dans ta combi pour régler ton foil sur le spot. Et l’app foil gratuite : spots, vent, GPS, coach IA.',
  },
  en: {
    title: 'Foil Buddy: floating titanium foil tool + free foil app',
    description:
      'Floating titanium Torx T30/T40/T45 key that fits in your wetsuit: adjust your foil on the beach. Plus the free foil app: spots, wind, GPS, AI coach.',
  },
};

export const SHOP_META: Record<Locale, SeoMeta> = {
  fr: {
    title: 'Outils foil flottants en titane T30/T40/T45 | Foil Buddy',
    description:
      'Outils foil en titane grade 5 qui flottent et ne rouillent pas : clé Torx T30/T40/T45, coupe-ligne. Dès 34,95 €, livraison offerte en France.',
  },
  en: {
    title: 'Floating titanium foil tools T30/T40/T45 | Foil Buddy',
    description:
      'Grade 5 titanium foil tools that float and never rust: Torx T30/T40/T45 key, line cutter. From €34.95, 14-day returns.',
  },
};

export const PRODUCT_META: Record<Locale, Record<string, SeoMeta>> = {
  fr: {
    'double-torx-coupe-ligne-ceramique': {
      title: 'Double Torx T30/T40 + coupe-ligne céramique | Foil Buddy',
      description:
        'Le tool foil qui flotte, avec coupe-ligne : Torx T30/T40 et lame céramique dans l’encoche CUT. Tient dans la combi. 49 €.',
    },
    'tool-titanium-torx-t30-t45-green-red': {
      title: 'Clé foil flottante titane Torx T30/T40 | Foil Buddy',
      description:
        'Le tool foil qui flotte : Torx T30 pour le stab, T40 pour l’aile avant. Titane grade 5, zéro rouille, tient dans la combi. 39,95 €.',
    },
    'tool-titanium-torx-t30-t45-yellow-orange': {
      title: 'Clé foil flottante titane Torx T30/T45 | Foil Buddy',
      description:
        'Le tool foil qui flotte : Torx T30 pour le stab, T45 pour l’aile avant. Titane grade 5, zéro rouille, tient dans la combi. 39,95 €.',
    },
    'outil-flottant-coupe-ligne-clé-torx-t45': {
      title: 'Single Torx + coupe-ligne flottant (1 clé T30, T40 ou T45) | Foil Buddy',
      description:
        'Clé Torx T45 et coupe-ligne en un seul outil flottant : règle ton foil, coupe-ligne intégré, titane qui ne rouille pas. 34,95 €.',
    },
    'leash-foil-lotura-dortokai': {
      title: 'Leash foil Lotura 100 % textile by Dortokai | Foil Buddy',
      description:
        'Leash de surf foil court (125 cm) et plat, sans métal ni plastique, conçu au Pays basque par Dortokai. Prone et SUP foil. 29 €.',
    },
    'pochette-etanche-a3d-sport': {
      title: 'Pochette étanche téléphone A3D Sport | Foil Buddy',
      description:
        'Pochette étanche à bandoulière pour téléphone, clés et papiers, avec fenêtre photo au dos. Par A3D Sport. Précommande, 39 €.',
    },
    'mouthmount-a3d-sport': {
      title: 'Mouthmount A3D Sport : support caméra en bouche | Foil Buddy',
      description:
        'Support de caméra tenu en bouche pour filmer ton foil à la première personne, embout souple, idéal caméra 360°. Précommande, 29 €.',
    },
  },
  en: {
    'double-torx-coupe-ligne-ceramique': {
      title: 'Double Torx T30/T40 + ceramic line cutter | Foil Buddy',
      description:
        'The floating foil tool, now with a line cutter: Torx T30/T40 and a ceramic blade in the CUT notch. Fits in your wetsuit. €49.',
    },
    'tool-titanium-torx-t30-t45-green-red': {
      title: 'Floating titanium foil tool Torx T30/T40 | Foil Buddy',
      description:
        'The foil tool that floats: Torx T30 for the stabilizer, T40 for the front wing. Grade 5 titanium, never rusts, fits in your wetsuit. €39.95.',
    },
    'tool-titanium-torx-t30-t45-yellow-orange': {
      title: 'Floating titanium foil tool Torx T30/T45 | Foil Buddy',
      description:
        'The foil tool that floats: Torx T30 for the stabilizer, T45 for the front wing. Grade 5 titanium, never rusts, fits in your wetsuit. €39.95.',
    },
    'outil-flottant-coupe-ligne-clé-torx-t45': {
      title: 'Single Torx + line cutter, floating (1 key: T30, T40 or T45) | Foil Buddy',
      description:
        'Torx T45 key and line cutter in one floating tool: adjust your foil, built-in line cutter, rust-proof titanium. €34.95.',
    },
    'leash-foil-lotura-dortokai': {
      title: 'Lotura foil leash, 100% textile, by Dortokai | Foil Buddy',
      description:
        'Short (125 cm), flat surf foil leash with no metal or plastic parts, designed in the Basque Country by Dortokai. Prone and SUP foil. €29.',
    },
    'pochette-etanche-a3d-sport': {
      title: 'A3D Sport waterproof phone pouch | Foil Buddy',
      description:
        'Waterproof shoulder pouch for your phone, keys and papers, with a camera window on the back. By A3D Sport. Pre-order, €39.',
    },
    'mouthmount-a3d-sport': {
      title: 'A3D Sport Mouthmount: mouth camera mount | Foil Buddy',
      description:
        'Camera mount held in your mouth to film your foiling in first person. Soft mouthpiece, ideal with a 360 camera. Pre-order, €29.',
    },
  },
};

export function productMeta(locale: Locale, slug: string | null | undefined): SeoMeta | undefined {
  if (!slug) return undefined;
  return PRODUCT_META[locale]?.[slug.normalize('NFC')];
}
