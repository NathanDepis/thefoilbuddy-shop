import type { Metadata } from 'next';
import { localeAlternates, pageMetadata, SITE_URL } from '@/lib/seo';
import { productMeta } from '@/lib/seo-meta';
import { isLocale as _isLocale } from '@/lib/i18n';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getWixClient } from '@/lib/wix-server';
import { isLocale, t, localeHref, translateProductName, translateProductDescription, isNewProduct } from '@/lib/i18n';
import ShopHeader from '@/components/ShopHeader';
import Footer from '@/components/Footer';
import VideoTestimonials from '@/components/VideoTestimonials';
import ProductReviews from '@/components/product/ProductReviews';
import { getReviewStats } from '@/lib/reviews';
import { partnerExtra, preorderLabel, preorderBadge, PARTNER_APP_BLOCK } from '@/lib/partner-products';
import { type ProductOption } from '@/components/product/ProductBuyBox';
import {
  VariantProvider,
  GalleryConnected,
  BuyBoxConnected,
} from '@/components/product/ProductDetails';
import { MadeInBayonne } from '@/components/FrenchFlag';

export const dynamic = 'force-dynamic';

// Shipping zones mirror the Wix delivery regions; rates = Wix shipping options (04/12/2026):
// Foil Buddy tools: FR free, EU 4.95, US 29.90, rest of world 9.90 — partner products: Sendcloud rates.
const EU_COUNTRIES = ['ES', 'IT', 'DE', 'PT', 'HR', 'IE', 'GR', 'NL', 'AT', 'SI', 'PL', 'BE', 'DK', 'NO', 'SE', 'HU', 'RO', 'BG', 'FI'];
const ROW_COUNTRIES = ['AU', 'JP', 'MX', 'BR', 'AE', 'ID', 'TH', 'PE', 'MA', 'CN', 'NZ', 'SG', 'CA', 'IL', 'ZA', 'AR', 'KR', 'SA', 'CR', 'MC', 'CH', 'GB', 'VN'];
function shippingDetailsLd(partner: boolean) {
  const zones: Array<[string[], string, number, number]> = partner
    ? [[['FR'], '9.59', 2, 5], [EU_COUNTRIES, '14.86', 3, 8], [['US'], '43.24', 7, 15], [ROW_COUNTRIES, '38.56', 7, 15]]
    : [[['FR'], '0.00', 2, 5], [EU_COUNTRIES, '4.95', 3, 8], [['US'], '29.90', 7, 15], [ROW_COUNTRIES, '9.90', 7, 15]];
  return zones.map(([countries, value, tMin, tMax]) => ({
    '@type': 'OfferShippingDetails',
    shippingRate: { '@type': 'MonetaryAmount', value, currency: 'EUR' },
    shippingDestination: countries.map((c) => ({ '@type': 'DefinedRegion', addressCountry: c })),
    deliveryTime: {
      '@type': 'ShippingDeliveryTime',
      handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 3, unitCode: 'DAY' },
      transitTime: { '@type': 'QuantitativeValue', minValue: tMin, maxValue: tMax, unitCode: 'DAY' },
    },
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!_isLocale(locale)) return {};
  let decoded = slug;
  try { decoded = decodeURIComponent(slug); } catch {}
  const meta = productMeta(locale, decoded);
  if (!meta) return { alternates: localeAlternates(locale, `/shop/${slug}`) };
  return pageMetadata(locale, `/shop/${slug}`, meta);
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const d = t(locale);

  const { client } = await getWixClient(locale);
  const res = await client.products.queryProducts().find();
  // Next 16 delivers the raw URL-encoded param (e.g. `cl%C3%A9`) while Wix
  // returns the decoded slug (`clé`). Decode + normalize before comparing.
  // Also matches against raw slugs so old links keep working.
  let target: string;
  try {
    target = decodeURIComponent(slug).normalize('NFC');
  } catch {
    target = slug.normalize('NFC');
  }
  const product = res.items?.find((p) => {
    const s = (p.slug ?? '').normalize('NFC');
    return s === target || s === slug;
  });
  if (!product || !product._id) notFound();

  const partner = partnerExtra(product.slug);
  const preorder = preorderLabel(locale, product.slug);
  const displayName =
    translateProductName(locale, product.slug, product.name) ?? product.name ?? '';
  const price =
    product.priceData?.formatted?.price ?? product.price?.formatted?.price;

  type Media = {
    url: string;
    alt: string;
    type?: 'image' | 'video';
    poster?: string;
  };

  const galleryImages: Media[] =
    product.media?.items
      ?.map((m) => ({
        url: m.image?.url,
        alt: m.image?.altText ?? product.name ?? '',
      }))
      .filter((m): m is Media => Boolean(m.url)) ?? [];

  // Fallback to main media if items is empty
  if (galleryImages.length === 0 && product.media?.mainMedia?.image?.url) {
    galleryImages.push({
      url: product.media.mainMedia.image.url,
      alt: product.media.mainMedia.image.altText ?? product.name ?? '',
    });
  }

  // Inject custom media (video + extra photos) for the Torx Key + Cutter product.
  if (product.slug === 'outil-flottant-coupe-ligne-clé-torx-t45') {
    const name = product.name ?? '';
    galleryImages.unshift(
      { url: '/cutter.mp4', alt: name, type: 'video' },
      { url: '/cutter-hand.jpg', alt: name },
      { url: '/cutter-packaging.jpg', alt: name },
    );
  }

  // Double Torx + ceramic line cutter: real, unretouched photos (square crops, both colourways)
  // plus short muted cutting and turning demos replace the provisional packshot.
  if ((product.slug ?? '').normalize('NFC') === 'double-torx-coupe-ligne-ceramique') {
    const name = product.name ?? '';
    const d = '/dt-coupe';
    galleryImages.splice(
      0,
      galleryImages.length,
      { url: `${d}/vert-rouge-1.jpg`, alt: `${name} – vert / rouge` },
      { url: `${d}/demo-coupe.mp4`, alt: name, type: 'video', poster: `${d}/demo-coupe.jpg` },
      { url: `${d}/jaune-orange-1.jpg`, alt: `${name} – jaune / orange` },
      { url: `${d}/demo-rotation.mp4`, alt: name, type: 'video', poster: `${d}/demo-rotation.jpg` },
      { url: `${d}/vert-rouge-2.jpg`, alt: `${name} – vert / rouge` },
      { url: `${d}/jaune-orange-2.jpg`, alt: `${name} – jaune / orange` },
      { url: `${d}/jaune-orange-dos.jpg`, alt: `${name} – jaune / orange, dos` },
    );
  }

  const options: ProductOption[] = (product.productOptions ?? [])
    .map((opt) => ({
      name: opt.name ?? '',
      choices:
        opt.choices
          ?.map((c) => ({ value: c.value ?? '', description: c.description }))
          .filter((c) => Boolean(c.value)) ?? [],
    }))
    .filter((opt) => opt.name && opt.choices.length > 0);

  // Build per-choice image sets so picking a color swaps the gallery.
  const choiceImages: Record<string, Media[]> = {};
  for (const opt of product.productOptions ?? []) {
    for (const choice of opt.choices ?? []) {
      const value = choice.value;
      if (!value) continue;
      const imgs: Media[] = [];
      for (const item of choice.media?.items ?? []) {
        const url = item.image?.url;
        if (url) imgs.push({ url, alt: item.image?.altText ?? value });
      }
      if (imgs.length === 0 && choice.media?.mainMedia?.image?.url) {
        imgs.push({
          url: choice.media.mainMedia.image.url,
          alt: choice.media.mainMedia.image.altText ?? value,
        });
      }
      if (imgs.length > 0) {
        if (product.slug === 'outil-flottant-coupe-ligne-clé-torx-t45') {
          imgs.unshift(
            { url: '/cutter.mp4', alt: value, type: 'video' },
            { url: '/cutter-hand.jpg', alt: value },
            { url: '/cutter-packaging.jpg', alt: value },
          );
        }
        choiceImages[value] = imgs;
      }
    }
  }

  // Double Torx + coupe-ligne: T30/T40 in yellow-orange or red-green, T30/T45 in red-green
  // only (T30/T45 yellow-orange no longer sold). Gallery follows the exact combination.
  let combos: string[][] | undefined;
  if ((product.slug ?? '').normalize('NFC') === 'double-torx-coupe-ligne-ceramique') {
    const name = product.name ?? '';
    const d = '/dt-coupe';
    const M40 = 'T30/T40 + coupe-ligne', M45 = 'T30/T45 + coupe-ligne';
    const JO = 'Jaune-Orange', RV = 'Rouge-Vert';
    combos = [[M40, JO], [M40, RV], [M45, RV]];
    const coupe: Media = { url: `${d}/demo-coupe.mp4`, alt: name, type: 'video', poster: `${d}/demo-coupe.jpg` };
    const tourne: Media = { url: `${d}/demo-rotation.mp4`, alt: name, type: 'video', poster: `${d}/demo-rotation.jpg` };
    for (const k of Object.keys(choiceImages)) delete choiceImages[k];
    choiceImages[`${M40}|${JO}`] = [
      { url: `${d}/jaune-orange-1.jpg`, alt: `${name} – T30/T40 jaune / orange` },
      coupe,
      { url: `${d}/jaune-orange-2.jpg`, alt: `${name} – T30/T40 jaune / orange` },
      { url: `${d}/jaune-orange-dos.jpg`, alt: `${name} – T30/T40, encoche CUT` },
    ];
    choiceImages[`${M40}|${RV}`] = [
      { url: `${d}/t40-rouge-vert.jpg`, alt: `${name} – T30/T40 rouge / vert` },
      tourne,
      coupe,
    ];
    choiceImages[`${M45}|${RV}`] = [
      { url: `${d}/vert-rouge-1.jpg`, alt: `${name} – T30/T45 rouge / vert` },
      tourne,
      { url: `${d}/vert-rouge-2.jpg`, alt: `${name} – T30/T45 rouge / vert` },
      coupe,
    ];
  }

  const seo = productMeta(locale, product.slug);
  const reviewStats = getReviewStats(product.slug);
  const productUrl = `${SITE_URL}/${locale}/shop/${encodeURIComponent((product.slug ?? '').normalize('NFC'))}`;
  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: displayName,
    description: seo?.description ?? displayName,
    image: galleryImages
      .filter((m) => m.type !== 'video')
      .map((m) => (m.url.startsWith('http') ? m.url : `${SITE_URL}${m.url}`))
      .slice(0, 6),
    sku: product.sku || product._id,
    brand: { '@type': 'Brand', name: partner?.brand ?? 'The Foil Buddy' },
    ...(!partner && { material: 'Titanium' }),
    url: productUrl,
    ...(product.priceData?.price != null && {
      offers: {
        '@type': 'Offer',
        url: productUrl,
        price: product.priceData.price.toFixed(2),
        priceCurrency: product.priceData.currency ?? 'EUR',
        availability: preorder
          ? 'https://schema.org/PreOrder'
          : product.stock?.inStock === false ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
        ...(partner?.preorderShipsFrom && { availabilityStarts: partner.preorderShipsFrom }),
        itemCondition: 'https://schema.org/NewCondition',
        seller: { '@type': 'Organization', name: 'The Foil Buddy' },
        hasMerchantReturnPolicy: {
          '@type': 'MerchantReturnPolicy',
          applicableCountry: 'FR',
          returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
          merchantReturnDays: 14,
          returnMethod: 'https://schema.org/ReturnByMail',
          returnFees: 'https://schema.org/ReturnShippingFees',
        },
        shippingDetails: shippingDetailsLd(Boolean(partner)),
      },
    }),
    ...(reviewStats.count > 0 && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: reviewStats.average.toFixed(1),
        reviewCount: reviewStats.count,
        bestRating: 5,
      },
    }),
  };

  return (
    <main className="min-h-screen bg-[#091E2C] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd).replace(/</g, '\\u003c') }}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <ShopHeader locale={locale} />

        <Link
          href={localeHref(locale, '/shop')}
          className="inline-block mb-6 text-sm text-white/60 hover:text-white transition"
        >
          {d.product.back}
        </Link>

        <VariantProvider
          options={options}
          productImages={galleryImages}
          choiceImages={choiceImages}
          combos={combos}
        >
        <div className="grid md:grid-cols-2 gap-10 mb-16">
          <GalleryConnected productName={displayName} />

          <div>
            {preorder ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC937] text-[#0B3C5D] text-[11px] font-bold uppercase tracking-wider px-3 py-1 mb-3">
                {preorderBadge(locale)}
              </span>
            ) : isNewProduct(product.slug) && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#9ED63A] text-[#0B3C5D] text-[11px] font-bold uppercase tracking-wider px-3 py-1 shadow-[0_0_16px_rgba(158,214,58,0.5)] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0B3C5D] animate-pulse" />
                {d.shop.newBadge}
              </span>
            )}
            <h1 className="text-3xl sm:text-4xl font-bold leading-tight">
              {displayName}
            </h1>
            {(() => {
              const sl = (product.slug ?? '').normalize('NFC');
              const keys =
                sl === 'outil-flottant-coupe-ligne-clé-torx-t45'
                  ? locale === 'fr' ? '1 seule clé Torx (T30, T40 ou T45)' : 'Just 1 Torx key (T30, T40 or T45)'
                  : sl === 'double-torx-coupe-ligne-ceramique'
                    ? locale === 'fr' ? '2 clés Torx : T30 + T40 ou T45' : '2 Torx keys: T30 + T40 or T45'
                    : null;
              return keys ? (
                <p className="mt-2 inline-flex items-center rounded-full border border-white/20 bg-white/5 px-3 py-1 text-sm font-semibold text-white/85">
                  {keys}
                </p>
              ) : null;
            })()}
            {partner && (
              <p className="mt-2 text-sm text-white/70">
                <a
                  href={partner.href}
                  target="_blank"
                  rel="noopener"
                  className="underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white transition"
                >
                  {partner.byline[locale]}
                </a>
              </p>
            )}
            {(() => {
              const stats = getReviewStats(product.slug);
              if (stats.count === 0) return null;
              const label =
                locale === 'fr'
                  ? `${stats.count} avis`
                  : `${stats.count} reviews`;
              return (
                <a
                  href="#reviews"
                  className="inline-flex items-center gap-2 mt-2 text-sm text-white/70 hover:text-white transition"
                >
                  <span className="inline-flex items-center gap-0.5 text-[#FFC937]">
                    {[0, 1, 2, 3, 4].map((i) => {
                      const filled = i < Math.round(stats.average);
                      return (
                        <svg
                          key={i}
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill={filled ? 'currentColor' : 'none'}
                          stroke="currentColor"
                          strokeWidth="1.5"
                          aria-hidden
                        >
                          <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                        </svg>
                      );
                    })}
                  </span>
                  <span className="font-semibold text-white">
                    {stats.average.toFixed(1)}
                  </span>
                  <span className="text-white/50">({label})</span>
                </a>
              );
            })()}
            <div className="flex items-center gap-3 mt-3 mb-6">
              <p className="text-3xl font-bold text-[#4DB8C7]">{price}</p>
              {!partner && <span className="inline-flex items-center gap-1.5 rounded-full bg-[#9ED63A]/15 text-[#9ED63A] text-xs font-semibold px-2.5 py-1 border border-[#9ED63A]/30">
                {d.shop.bundlePromo}
              </span>}
            </div>

            {preorder && (
              <div className="mb-4 rounded-xl border border-[#FFC937]/40 bg-[#FFC937]/10 px-4 py-3 text-sm font-semibold text-[#FFC937]">
                {preorder}
              </div>
            )}
            {!partner && (
              <p className="mb-3 text-sm font-semibold text-white">
                <MadeInBayonne locale={locale} />
              </p>
            )}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6 text-sm">
              {!preorder && <span className="inline-flex items-center gap-1.5 text-white/80">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9ED63A]" />
                {d.product.stock}
              </span>}
              {!partner && (
              <span className="inline-flex items-center gap-1.5 text-white/60">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <rect x="1" y="3" width="15" height="13" />
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
                {d.product.freeShip}
              </span>
              )}
            </div>

            <BuyBoxConnected
              productId={product._id}
              options={options}
              locale={locale}
              labels={{
                color: d.product.color,
                size: d.product.size,
                quantity: d.product.quantity,
                addToCart: preorder ? (locale === 'fr' ? 'Précommander' : 'Pre-order now') : d.product.addToCart,
                adding: d.product.adding,
              }}
            />

            {!partner && <div className="mt-8 rounded-2xl border border-amber-400/30 bg-amber-400/10 backdrop-blur p-5">
              <p className="text-sm text-amber-200 leading-relaxed">
                {d.product.titanWarning}
              </p>
            </div>}

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-5">
              <div className="flex items-start gap-3">
                <div className="text-[#4DB8C7] mt-0.5">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                    <line x1="12" y1="22.08" x2="12" y2="12" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white mb-1">
                    {d.product.shipping.title}
                  </div>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {partner ? (locale === 'fr' ? 'Expédié sous 72 h. Frais de port affichés au panier selon ta destination. Retours sous 14 jours.' : 'Ships within 72 h. Shipping cost shown at checkout for your destination. 14-day return policy.') : d.product.shipping.body}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        </VariantProvider>

        {product.description && (() => {
          const html =
            translateProductDescription(locale, product.slug, product.description) ??
            product.description;
          return (
            <section className="mb-16 max-w-4xl">
              <h2 className="text-xs uppercase tracking-widest text-[#4DB8C7] mb-3">
                {d.product.features}
              </h2>
              <div
                className="prose prose-invert prose-sm max-w-none text-white/80 leading-relaxed [&_li]:my-1 [&_ul]:list-disc [&_ul]:pl-5 [&_p]:my-3"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </section>
          );
        })()}

        {product.slug && PARTNER_APP_BLOCK[product.slug.normalize('NFC')] && (() => {
          const b = PARTNER_APP_BLOCK[product.slug!.normalize('NFC')][locale];
          return (
            <section className="mb-16 max-w-4xl rounded-2xl border border-[#4DB8C7]/30 bg-[#4DB8C7]/10 p-5 sm:p-6">
              <h2 className="text-xs uppercase tracking-widest text-[#4DB8C7] mb-3">{b.kicker}</h2>
              <p className="text-white/85 leading-relaxed">{b.text}</p>
            </section>
          );
        })()}

        {product.slug === 'outil-flottant-coupe-ligne-clé-torx-t45' && (() => {
          const copy =
            locale === 'fr'
              ? {
                  kicker: "Pourquoi je l'ai conçu",
                  quote:
                    "Depuis que je me suis pris dans un filet de pêcheur, un jour où j'ai vraiment eu peur, j'ai toujours cet outil flottant sur moi. Je peux ajuster l'emplacement de mon mât ou resserrer mon aile avant si besoin, et dans l'urgence je peux couper les lignes d'un filet de pêche.",
                  role: 'Rider & fondateur — Bayonne',
                }
              : {
                  kicker: 'Why I designed it',
                  quote:
                    "Ever since I got caught in a fisherman's net — a day I genuinely feared for myself — I always carry this floating tool with me. I can adjust the position of my mast or tighten my front wing if needed, and in an emergency I can cut through the lines of a fishing net.",
                  role: 'Rider & founder — Bayonne',
                };
          return (
            <section className="mb-16 max-w-4xl">
              <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start">
                  <img
                    src="/founder.jpg"
                    alt="Nathan DEPIS"
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover flex-shrink-0 border border-white/10"
                  />
                  <div className="flex-1">
                    <div className="text-xs uppercase tracking-widest text-[#4DB8C7] mb-3">
                      {copy.kicker}
                    </div>
                    <blockquote className="text-white/85 leading-relaxed text-base sm:text-lg italic relative">
                      <span className="absolute -left-2 -top-2 text-4xl text-[#4DB8C7]/30 leading-none select-none" aria-hidden>
                        &ldquo;
                      </span>
                      {copy.quote}
                    </blockquote>
                    <div className="mt-5">
                      <div className="font-semibold text-white">Nathan DEPIS</div>
                      <div className="text-sm text-white/60">{copy.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })()}

        {product.slug && <ProductReviews slug={product.slug} locale={locale} />}

        <VideoTestimonials locale={locale} />

        <Footer locale={locale} />
      </div>
    </main>
  );
}
