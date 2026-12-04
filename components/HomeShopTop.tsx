import Link from 'next/link';
import { getWixClient } from '@/lib/wix-server';
import {
  t,
  localeHref,
  translateProductName,
  FEATURED_PRODUCT_SLUG,
  type Locale,
} from '@/lib/i18n';
import { isPreorder, preorderBadge } from '@/lib/partner-products';
import { sortCatalog, isFoilBuddyTool } from '@/lib/catalog-order';
import { addToCart } from '@/app/[locale]/shop/actions';
import FoilBuddyPicker, { type PickerModel } from './FoilBuddyPicker';
import { partnerExtra } from '@/lib/partner-products';
import ContestBanner from './ContestBanner';
import { MadeInBayonne } from './FrenchFlag';
import FrenchFlag from './FrenchFlag';
import { getReviewStats } from '@/lib/reviews';

type P = {
  _id?: string | null;
  slug?: string | null;
  name?: string | null;
  media?: { mainMedia?: { image?: { url?: string | null } | null } | null } | null;
  priceData?: { formatted?: { price?: string | null } | null } | null;
  price?: { formatted?: { price?: string | null } | null } | null;
};

const priceOf = (p: P) => p.priceData?.formatted?.price ?? p.price?.formatted?.price ?? '';

const TRUST_ICONS = [
  // sold = star
  <path key="s" d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />,
  // bayonne = pin
  <path key="b" d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />,
  // free shipping = truck
  <path key="t" d="M1 3h15v13H1z M16 8h4l3 3v5h-7z M5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />,
];

function QuickAdd({ id, locale, label, compact }: { id: string; locale: Locale; label: string; compact?: boolean }) {
  return (
    <form action={addToCart.bind(null, id, 1, undefined, locale)}>
      <button
        type="submit"
        className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#9ED63A] text-[#0B3C5D] font-bold hover:shadow-[0_0_24px_rgba(158,214,58,0.4)] transition ${
          compact ? 'w-full px-3 py-2 text-sm' : 'px-6 py-3'
        }`}
      >
        {label}
      </button>
    </form>
  );
}

/** Home top: compact hero carrying the featured new tool (photo, price, add to cart),
 * trust chips, then the Foil Buddy tools grid straight away. */
export default async function HomeShopTop({ locale, heading }: { locale: Locale; heading?: { title: string; subtitle: string } }) {
  const all = t(locale);
  const d = all.landing;
  const fr = locale === 'fr';

  let items: P[] = [];
  try {
    const { client } = await getWixClient(locale);
    const res = await client.products.queryProducts().find();
    items = sortCatalog((res.items ?? []) as P[]);
  } catch {
    items = [];
  }
  const featured = items.find((p) => (p.slug ?? '').normalize('NFC') === FEATURED_PRODUCT_SLUG);
  const tools = items.filter((p) => isFoilBuddyTool(p.slug) && p._id !== featured?._id);
  const news = items.filter((p) => partnerExtra(p.slug));
  const models = buildModels(tools, locale);
  const prices = models.map((m) => m.priceValue).filter((n) => n > 0);
  const minModel = models.find((m) => m.priceValue === Math.min(...prices));

  const L = {
    newBadge: all.shop.newBadge,
    add: all.product.addToCart,
    see: fr ? 'Voir le détail' : 'See details',
    kicker: fr ? 'Nouveau Foil Buddy' : 'New Foil Buddy',
    pitch: fr
      ? 'Le Double Torx en titane qui flotte, avec une lame céramique pour couper filet ou ligne.'
      : 'The floating titanium Double Torx, now with a ceramic blade to cut a net or a line.',
    newTitle: fr ? 'Ils viennent d\'arriver' : 'Just arrived',
    seeAll: fr ? 'Toute la boutique' : 'Whole shop',
    allTitle: fr ? 'Toute la boutique' : 'Whole shop',
  };

  const rv = ['tool-titanium-torx-t30-t45-yellow-orange', 'tool-titanium-torx-t30-t45-green-red', 'outil-flottant-coupe-ligne-clé-torx-t45'].map(getReviewStats);
  const rvCount = rv.reduce((a, r) => a + r.count, 0);
  const rvAvg = rvCount ? rv.reduce((a, r) => a + r.average * r.count, 0) / rvCount : 0;
  const rvTxt = rvAvg.toFixed(1).replace('.', fr ? ',' : '.');
  const H = {
    kicker: fr ? 'Nouveau · Double Torx + coupe-ligne' : 'New · Double Torx + line cutter',
    title: fr ? 'La clé Torx qui flotte. Maintenant avec un coupe-ligne.' : 'The Torx key that floats. Now with a line cutter.',
    sub: fr
      ? 'Deux clés Torx en titane (T30 + T40 ou T45) et une lame céramique dans l’encoche CUT : tu règles ton foil sur l’eau, et tu coupes une ligne si tu restes accroché.'
      : 'Two titanium Torx keys (T30 + T40 or T45) and a ceramic blade in the CUT notch: adjust your foil on the water, and cut a line if you get caught.',
    rating: fr ? `${rvTxt}/5 · ${rvCount} avis clients` : `${rvTxt}/5 · ${rvCount} customer reviews`,
    sold: fr ? 'Plus de 1000 Foil Buddy vendus' : 'Over 1,000 Foil Buddy sold',
    shop: fr ? 'Voir la boutique' : 'Shop all',
  };

  const PL = {
    title: 'The Foil Buddy',
    from: fr ? 'à partir de' : 'from',
    fromPrice: minModel?.price ?? '',
    pitch: fr
      ? "La clé Torx qui flotte, accrochée à ton harnais ou ton leash. Choisis ton modèle, ton coloris, c'est parti."
      : 'The floating Torx key, clipped to your harness or leash. Pick your model and colour, done.',
    model: fr ? 'Modèle' : 'Model',
    add: all.product.addToCart,
    see: fr ? 'Voir la fiche' : 'See details',
    bundle: all.shop.bundlePromo,
  };

  return (
    <>
      <ContestBanner locale={locale} />

      {/* ====== HERO : the new tool, real video, value prop in 5 s ====== */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0B3C5D] via-[#091E2C] to-[#041320] p-5 sm:p-10 mb-4">
        <div
          className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, #4DB8C7 0%, transparent 70%)' }}
        />
        <div className="relative grid md:grid-cols-[1fr_minmax(0,460px)] gap-5 md:gap-10 items-center">
          <div>
            <p className="inline-flex items-center gap-1.5 rounded-full bg-[#9ED63A]/15 border border-[#9ED63A]/40 px-3 py-1 text-[11px] uppercase tracking-widest text-[#9ED63A] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9ED63A] animate-pulse" />
              {H.kicker}
            </p>
            <h1 className="mt-3 text-[1.75rem] sm:text-5xl font-bold leading-[1.08] tracking-tight text-white">
              {heading?.title ?? H.title}
            </h1>
            <p className="mt-3 text-sm sm:text-lg text-white/75 leading-relaxed">{heading?.subtitle ?? H.sub}</p>
            <p className="mt-3 text-sm font-semibold text-white">
              <MadeInBayonne locale={locale} />
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/80">
              <span className="text-[#FFC937]" aria-hidden>★★★★★</span>
              <span>{H.rating}</span>
              <span className="text-white/40">·</span>
              <span>{H.sold}</span>
            </p>
            <div className="hidden md:flex mt-6 flex-wrap items-center gap-3">
              {featured?._id && <QuickAdd id={featured._id} locale={locale} label={`${L.add} · ${priceOf(featured)}`} />}
              <Link href={localeHref(locale, '/shop')} className="inline-flex items-center rounded-full border border-white/25 px-6 py-3 font-semibold text-white hover:bg-white/10 transition">
                {H.shop} →
              </Link>
            </div>
          </div>

          <div>
            <Link
              href={localeHref(locale, `/shop/${featured?.slug ?? FEATURED_PRODUCT_SLUG}`)}
              className="relative block aspect-[16/10] md:aspect-square rounded-2xl overflow-hidden bg-black"
            >
              <video
                src="/dt-coupe/demo-rotation.mp4"
                poster="/dt-coupe/demo-rotation.jpg"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label={H.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 rounded-full bg-[#9ED63A] text-[#0B3C5D] text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5">
                {L.newBadge}
              </span>
              {featured && (
                <span className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl bg-black/55 backdrop-blur px-3 py-2 text-white">
                  <span className="text-sm font-semibold leading-tight">
                    {translateProductName(locale, featured.slug ?? undefined, featured.name ?? undefined) ?? featured.name}
                  </span>
                  <span className="text-base font-bold">{priceOf(featured)}</span>
                </span>
              )}
            </Link>
            <div className="md:hidden mt-3 grid grid-cols-2 gap-2">
              {featured?._id && <QuickAdd id={featured._id} locale={locale} label={L.add} compact />}
              <Link href={localeHref(locale, '/shop')} className="inline-flex items-center justify-center rounded-full border border-white/25 px-3 py-2 text-sm font-semibold text-white">
                {H.shop} →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ====== FOIL BUDDY (one block, all variants) ====== */}
      {models.length > 0 && (
        <section id="tools" className="mb-6 scroll-mt-24">
          <FoilBuddyPicker models={models} locale={locale} L={PL} />
        </section>
      )}

      {/* ====== NEW ARRIVALS ====== */}
      {news.length > 0 && (
        <section id="new" className="mb-8 scroll-mt-24">
          <div className="flex items-baseline justify-between mb-3">
            <h2 className="text-xl sm:text-2xl font-semibold text-white">{L.newTitle}</h2>
            <Link href={`${localeHref(locale, '/shop')}#catalogue`} className="text-sm text-[#4DB8C7] py-2 -my-2">
              {L.seeAll} →
            </Link>
          </div>
          <ul className="-mx-4 px-4 sm:mx-0 sm:px-0 flex sm:grid sm:grid-cols-3 gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory pb-2 sm:pb-0 [scrollbar-width:none]">
            {news.map((p) => {
              const extra = partnerExtra(p.slug);
              const pre = isPreorder(p.slug);
              return (
                <li key={p._id} className="snap-start shrink-0 w-[42%] sm:w-auto">
                  <Link
                    href={localeHref(locale, `/shop/${p.slug}`)}
                    className="group flex flex-col h-full rounded-2xl border border-white/10 bg-white/5 overflow-hidden hover:border-[#4DB8C7]/60 transition"
                  >
                    <div className="relative aspect-square sm:aspect-[5/4] bg-white overflow-hidden">
                      {p.media?.mainMedia?.image?.url && (
                        <img src={p.media.mainMedia.image.url} alt={p.name ?? ''} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                      )}
                      <span
                        className={`absolute top-2 left-2 rounded-full text-[#0B3C5D] text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 ${
                          pre ? 'bg-[#FFC937]' : 'bg-[#9ED63A]'
                        }`}
                      >
                        {pre ? preorderBadge(locale) : L.newBadge}
                      </span>
                    </div>
                    <div className="p-3 flex-1 flex flex-col">
                      <h3 className="text-sm font-semibold text-white leading-snug line-clamp-2 min-h-[2.5em] sm:min-h-0">
                        {translateProductName(locale, p.slug ?? undefined, p.name ?? undefined) ?? p.name}
                      </h3>
                      {extra && <p className="text-[11px] text-white/50 mt-0.5 line-clamp-1">{extra.byline[locale]}</p>}
                      <div className="mt-auto pt-2 flex items-center justify-between">
                        <span className="text-base font-bold text-white">{priceOf(p)}</span>
                        <span className="text-xs text-[#4DB8C7]">{L.see.split(' ')[0]} →</span>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}


      {heading && items.length > 0 && (
        <section id="catalogue" className="mb-10 scroll-mt-24">
          <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">{L.allTitle}</h2>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {items.map((p) => {
              const extra = partnerExtra(p.slug);
              const pre = isPreorder(p.slug);
              return (
                <li key={p._id}>
                  <Link
                    href={localeHref(locale, `/shop/${p.slug}`)}
                    className="group flex flex-col h-full rounded-2xl border border-white/10 bg-white/5 overflow-hidden hover:border-[#4DB8C7]/60 transition"
                  >
                    <div className="relative aspect-square bg-white overflow-hidden">
                      {p.media?.mainMedia?.image?.url && (
                        <img src={p.media.mainMedia.image.url} alt={p.name ?? ''} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                      )}
                      {pre && (
                        <span className="absolute top-2 left-2 rounded-full bg-[#FFC937] text-[#0B3C5D] text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5">
                          {preorderBadge(locale)}
                        </span>
                      )}
                    </div>
                    <div className="p-3 flex-1 flex flex-col">
                      <h3 className="text-sm font-semibold text-white leading-snug line-clamp-2">
                        {translateProductName(locale, p.slug ?? undefined, p.name ?? undefined) ?? p.name}
                      </h3>
                      {extra && <p className="text-[11px] text-white/50 mt-0.5 line-clamp-1">{extra.byline[locale]}</p>}
                      <div className="mt-auto pt-2 flex items-center justify-between">
                        <span className="text-base font-bold text-white">{priceOf(p)}</span>
                        <span className="text-xs text-[#4DB8C7]">{L.see.split(' ')[0]} →</span>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
        {d.trustBar.map((item, i) => (
          <span
            key={item}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] uppercase tracking-wider ${
              i === 0 ? 'border-[#FFC937]/50 bg-[#FFC937]/10 text-[#FFC937] font-semibold' : 'border-white/15 bg-white/5 text-white/70'
            }`}
          >
            {i === 1 ? (
              <FrenchFlag className="w-[16px] h-[11px]" />
            ) : (
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={i === 0 ? '' : 'text-[#4DB8C7]'}>
                {TRUST_ICONS[i]}
              </svg>
            )}
            {item}
          </span>
        ))}
      </section>

    </>
  );
}

const COLORS: Record<string, { fr: string; en: string; c: [string, string] }> = {
  'Rouge-Vert': { fr: 'Rouge-vert', en: 'Red-green', c: ['#E2332B', '#2BA84A'] },
  'Jaune-Orange': { fr: 'Jaune-orange', en: 'Yellow-orange', c: ['#F6D21E', '#F27A1A'] },
};

const MODEL_LABELS: Record<string, { fr: [string, string]; en: [string, string] }> = {
  'tool-titanium-torx-t30-t45-green-red': {
    fr: ['T30/T40', 'Le classique : Torx T30 et T40, les plus courants sur les foils.'],
    en: ['T30/T40', 'The classic: Torx T30 and T40, the most common on foils.'],
  },
  'tool-titanium-torx-t30-t45-yellow-orange': {
    fr: ['T30/T45', 'Torx T30 et T45, pour les foils montés en T45.'],
    en: ['T30/T45', 'Torx T30 and T45, for foils assembled with T45 screws.'],
  },
  'outil-flottant-coupe-ligne-clé-torx-t45': {
    fr: ['Single Torx + coupe-ligne', '1 seule clé Torx (T30, T40 ou T45) avec coupe-ligne intégré.'],
    en: ['Single Torx + line cutter', 'Just 1 Torx key (T30, T40 or T45) with a built-in line cutter.'],
  },
};

const OPTION_LABELS: Record<string, { fr: string; en: string }> = {
  color: { fr: 'Coloris', en: 'Colour' },
  couleur: { fr: 'Coloris', en: 'Colour' },
  size: { fr: 'Clé Torx', en: 'Torx key' },
};

type RawProduct = P & {
  productOptions?: Array<{
    name?: string | null;
    choices?: Array<{ value?: string | null; description?: string | null; media?: { items?: Array<{ image?: { url?: string | null } | null }> | null } | null }> | null;
  }> | null;
  priceData?: { price?: number | null; formatted?: { price?: string | null } | null } | null;
};

function buildModels(tools: P[], locale: Locale): (PickerModel & { priceValue: number })[] {
  return (tools as RawProduct[])
    .filter((p) => p._id && p.slug)
    .map((p) => {
      const slug = (p.slug ?? '').normalize('NFC');
      const ml = MODEL_LABELS[slug]?.[locale];
      return {
        id: p._id!,
        slug,
        label: ml?.[0] ?? translateProductName(locale, slug, p.name ?? undefined) ?? '',
        sub: ml?.[1] ?? '',
        price: priceOf(p),
        priceValue: p.priceData?.price ?? 0,
        image: p.media?.mainMedia?.image?.url ?? undefined,
        href: localeHref(locale, `/shop/${p.slug}`),
        options: (p.productOptions ?? [])
          .filter((o) => o.name && (o.choices?.length ?? 0) > 0)
          .map((o) => ({
            name: o.name!,
            label: OPTION_LABELS[o.name!.toLowerCase()]?.[locale] ?? o.name!,
            choices: (o.choices ?? [])
              .filter((c) => c.value)
              .map((c) => ({
                value: c.value!,
                label: COLORS[c.value!]?.[locale] ?? c.description ?? c.value!,
                colors: COLORS[c.value!]?.c,
                // Wix's red-green T30/T40 choice photo is a lifestyle shot (glass of water): keep the clean main photo.
                image:
                  slug === 'tool-titanium-torx-t30-t45-green-red' && c.value === 'Rouge-Vert'
                    ? undefined
                    : c.media?.items?.[0]?.image?.url ?? undefined,
              })),
          })),
      };
    })
    .sort((a, b) => rankModel(a.slug) - rankModel(b.slug));
}

function rankModel(slug: string): number {
  const i = Object.keys(MODEL_LABELS).indexOf(slug);
  return i < 0 ? 99 : i;
}
