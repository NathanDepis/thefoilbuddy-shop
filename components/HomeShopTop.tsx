import Link from 'next/link';
import { getWixClient } from '@/lib/wix-server';
import {
  t,
  localeHref,
  translateProductName,
  isNewProduct,
  FEATURED_PRODUCT_SLUG,
  type Locale,
} from '@/lib/i18n';
import { isPreorder, preorderBadge } from '@/lib/partner-products';
import { sortCatalog, isFoilBuddyTool } from '@/lib/catalog-order';
import { addToCart } from '@/app/[locale]/shop/actions';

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
export default async function HomeShopTop({ locale }: { locale: Locale }) {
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
  const tools = items.filter((p) => isFoilBuddyTool(p.slug));

  const L = {
    newBadge: all.shop.newBadge,
    add: all.product.addToCart,
    see: fr ? 'Voir le détail' : 'See details',
    kicker: fr ? 'Nouveau Foil Buddy' : 'New Foil Buddy',
    pitch: fr
      ? 'Le Double Torx en titane qui flotte, avec une lame céramique pour couper filet ou ligne.'
      : 'The floating titanium Double Torx, now with a ceramic blade to cut a net or a line.',
    toolsTitle: fr ? 'Les Foil Buddy' : 'Foil Buddy tools',
    seeAll: fr ? 'Toute la boutique' : 'Whole shop',
  };

  return (
    <>
      {/* ====== HERO (compact, product-led) ====== */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0B3C5D] via-[#091E2C] to-[#041320] p-5 sm:p-10 mb-4">
        <div
          className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, #4DB8C7 0%, transparent 70%)' }}
        />
        <div className="relative grid md:grid-cols-[1fr_minmax(0,420px)] gap-5 md:gap-10 items-center">
          <div>
            <h1 className="text-[1.7rem] sm:text-5xl font-bold leading-[1.08] tracking-tight text-white">
              {d.title}
            </h1>
            <p className="hidden sm:block text-lg text-white/75 leading-relaxed mt-4">{d.subtitle}</p>
          </div>

          {featured?._id ? (
            <div className="rounded-2xl border border-[#9ED63A]/40 bg-white/[0.06] p-3 sm:p-4 flex gap-4 items-center md:flex-col md:items-stretch">
              <Link
                href={localeHref(locale, `/shop/${featured.slug}`)}
                className="relative shrink-0 w-32 h-32 sm:w-40 sm:h-40 md:w-full md:h-auto md:aspect-square rounded-xl overflow-hidden bg-white"
              >
                {featured.media?.mainMedia?.image?.url && (
                  <img
                    src={featured.media.mainMedia.image.url}
                    alt={translateProductName(locale, featured.slug ?? undefined, featured.name ?? undefined) ?? ''}
                    className="w-full h-full object-contain"
                  />
                )}
                <span className="absolute top-2 left-2 inline-flex items-center rounded-full bg-[#9ED63A] text-[#0B3C5D] text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5">
                  {L.newBadge}
                </span>
              </Link>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] uppercase tracking-widest text-[#9ED63A]">{L.kicker}</p>
                <Link href={localeHref(locale, `/shop/${featured.slug}`)} className="block font-semibold text-white leading-snug mt-0.5">
                  {translateProductName(locale, featured.slug ?? undefined, featured.name ?? undefined) ?? featured.name}
                </Link>
                <p className="hidden sm:block text-sm text-white/65 mt-1">{L.pitch}</p>
                <p className="text-xl font-bold text-white mt-1">{priceOf(featured)}</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <QuickAdd id={featured._id} locale={locale} label={L.add} />
                  <Link href={localeHref(locale, `/shop/${featured.slug}`)} className="text-sm text-[#4DB8C7] underline-offset-4 hover:underline">
                    {L.see}
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <Link
                href={localeHref(locale, '/shop')}
                className="inline-flex items-center gap-2 rounded-full bg-[#9ED63A] text-[#0B3C5D] font-semibold px-7 py-3.5"
              >
                {d.ctaShop}
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ====== TRUST CHIPS ====== */}
      <section className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-6">
        {d.trustBar.map((item, i) => (
          <span
            key={item}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] uppercase tracking-wider ${
              i === 0 ? 'border-[#FFC937]/50 bg-[#FFC937]/10 text-[#FFC937] font-semibold' : 'border-white/15 bg-white/5 text-white/70'
            }`}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={i === 0 ? '' : 'text-[#4DB8C7]'}>
              {TRUST_ICONS[i]}
            </svg>
            {item}
          </span>
        ))}
      </section>

      {/* ====== TOOLS GRID ====== */}
      {tools.length > 0 && (
        <section id="tools" className="mb-10 scroll-mt-24">
          <div className="flex items-baseline justify-between mb-3">
            <h2 className="text-xl sm:text-2xl font-semibold text-white">{L.toolsTitle}</h2>
            <Link href={localeHref(locale, '/shop')} className="text-sm text-[#4DB8C7]">
              {L.seeAll} →
            </Link>
          </div>
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {tools.map((p) => (
              <li key={p._id} className="flex flex-col rounded-2xl border border-white/10 bg-white/5 overflow-hidden">
                <Link href={localeHref(locale, `/shop/${p.slug}`)} className="group block">
                  <div className="relative aspect-square bg-white/5 overflow-hidden">
                    {p.media?.mainMedia?.image?.url && (
                      <img src={p.media.mainMedia.image.url} alt={p.name ?? ''} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                    )}
                    {isPreorder(p.slug) ? (
                      <span className="absolute top-2 left-2 rounded-full bg-[#FFC937] text-[#0B3C5D] text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5">
                        {preorderBadge(locale)}
                      </span>
                    ) : (
                      isNewProduct(p.slug ?? undefined) && (
                        <span className="absolute top-2 left-2 rounded-full bg-[#9ED63A] text-[#0B3C5D] text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5">
                          {L.newBadge}
                        </span>
                      )
                    )}
                  </div>
                  <div className="px-3 pt-2.5">
                    <h3 className="text-sm font-semibold text-white leading-snug line-clamp-2 min-h-[2.5em]">
                      {translateProductName(locale, p.slug ?? undefined, p.name ?? undefined) ?? p.name}
                    </h3>
                    <p className="text-base font-bold text-white/95 mt-1">{priceOf(p)}</p>
                  </div>
                </Link>
                <div className="px-3 pb-3 pt-2 mt-auto">
                  {p._id && <QuickAdd id={p._id} locale={locale} label={L.add} compact />}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
