import Link from 'next/link';
import Image from 'next/image';
import { t, localeHref, type Locale } from '@/lib/i18n';
import { getCommunityStats } from '@/lib/stats';
import ShopHeader from './ShopHeader';
import Footer from './Footer';
import GrainOverlay from './GrainOverlay';
import StoreBadges from './StoreBadges';
import AppJsonLd from './AppJsonLd';
import { appPageT } from '@/lib/app-page-i18n';
import { SITE_URL } from '@/lib/seo';

const APP_URL = 'https://app.thefoilbuddy.com';
const INSTAGRAM_URL = 'https://www.instagram.com/thefoilbuddy/';

export default async function Landing({ locale }: { locale: Locale }) {
  const d = t(locale).landing;
  const stats = await getCommunityStats();
  const fmt = (n: number | null, fallback: string) =>
    n === null ? fallback : n.toLocaleString(locale === 'fr' ? 'fr-FR' : 'en-US');

  return (
    <main className="relative min-h-screen bg-[#091E2C] text-white">
      <AppJsonLd description={appPageT(locale).metaDescription} url={`${SITE_URL}/${locale}/app`} inLanguage={locale} />
      <GrainOverlay />
      <div className="relative z-[2] max-w-6xl mx-auto px-4 sm:px-8">
        <ShopHeader locale={locale} />

        {/* ====== HERO ====== */}
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0B3C5D] via-[#091E2C] to-[#041320] p-8 sm:p-16 mb-10">
          <Image
            src="/logo-hd.png"
            alt="The Foil Buddy"
            width={512}
            height={512}
            priority
            quality={95}
            className="absolute right-6 top-1/2 -translate-y-1/2 w-44 h-44 sm:w-64 sm:h-64 lg:w-80 lg:h-80 object-contain pointer-events-none opacity-95 hidden md:block"
          />
          <div
            className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl pointer-events-none"
            style={{ background: 'radial-gradient(circle, #4DB8C7 0%, transparent 70%)' }}
          />
          <div
            className="absolute -bottom-32 -left-20 w-[400px] h-[400px] rounded-full opacity-15 blur-3xl pointer-events-none"
            style={{ background: 'radial-gradient(circle, #9ED63A 0%, transparent 70%)' }}
          />

          <div className="relative max-w-3xl md:max-w-[55%] lg:max-w-[55%]">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#4DB8C7]/40 bg-[#4DB8C7]/10 px-3 py-1 text-xs uppercase tracking-widest text-[#4DB8C7] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4DB8C7] animate-pulse" />
              {d.eyebrow}
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold leading-[1.05] tracking-tight text-white mb-5">
              {d.title}
            </h1>
            <p className="text-lg sm:text-xl text-white/75 leading-relaxed">
              {d.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={localeHref(locale, '/shop')}
                className="inline-flex items-center gap-2 rounded-full bg-[#9ED63A] text-[#0B3C5D] font-semibold px-7 py-3.5 hover:shadow-[0_0_24px_rgba(158,214,58,0.4)] transition"
              >
                {d.ctaShop}
              </Link>
              <Link
                href={localeHref(locale, '/app')}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 text-white px-6 py-3.5 hover:bg-white/10 transition"
              >
                {d.ctaApp}
              </Link>
            </div>
          </div>
        </section>

        {/* ====== RANGE ====== */}
        <section className="mb-8" aria-label={d.range.title}>
          <h2 className="text-xs uppercase tracking-[0.2em] text-white/50 mb-4">{d.range.title}</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {d.range.items.map((it) => (
              <Link
                key={it.href}
                href={localeHref(locale, it.href)}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:border-[#4DB8C7]/50 hover:bg-white/[0.07] transition"
              >
                <span className="block font-semibold text-white">{it.label}</span>
                <span className="block mt-1 text-sm text-white/60 leading-snug">{it.sub}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* ====== TRUST BAR ====== */}
        <section className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-20">
          {d.trustBar.map((item, i) => {
            const icons = [
              // titanium = shield-check
              <path key="t" d="M12 2L4 7v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V7l-8-5z M9 12l2 2 4-4" />,
              // bayonne = pin
              <path key="b" d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />,
              // free shipping = truck
              <path key="s" d="M1 3h15v13H1z M16 8h4l3 3v5h-7z M5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />,
            ];
            return (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur px-4 py-2 text-xs uppercase tracking-widest text-white/70"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="text-[#4DB8C7]">
                  {icons[i]}
                </svg>
                {item}
              </span>
            );
          })}
        </section>

        {/* ====== CHOOSE ====== */}
        <section className="mb-24">
          <div className="flex items-center justify-center gap-3 mb-10">
            <span className="h-px w-12 bg-white/15" />
            <span className="text-xs uppercase tracking-[0.2em] text-white/50">
              {d.chooseTitle}
            </span>
            <span className="h-px w-12 bg-white/15" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* --- APP CARD --- */}
            <div className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur hover:border-[#4DB8C7]/50 hover:bg-white/[0.07] transition-all duration-300">
              {/* Whole card links to /app; inner links/badges sit above it (z-10) */}
              <Link href={localeHref(locale, '/app')} aria-label={d.app.more} className="absolute inset-0 z-[5] rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4DB8C7]" />
              {/* Visual: three phone mockups with real, recent app screens */}
              <div className="relative aspect-square sm:aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#0E4C63] via-[#0B3C5D] to-[#052232] flex items-center justify-center">
                <div
                  className="absolute inset-0 opacity-30 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 25% 25%, rgba(77,184,199,0.55) 0%, transparent 55%), radial-gradient(circle at 85% 75%, rgba(158,214,58,0.2) 0%, transparent 60%)',
                  }}
                />
                {[
                  { src: `/app-shots/v2-spot-${locale === 'fr' ? 'fr' : 'en'}.jpg`, alt: d.app.shots[0], cls: 'left-[7%] top-[20%] w-[27%] -rotate-[7deg] opacity-90' },
                  { src: `/app-shots/v2-live-${locale === 'fr' ? 'fr' : 'en'}.jpg`, alt: d.app.shots[2], cls: 'right-[7%] top-[20%] w-[27%] rotate-[7deg] opacity-90' },
                ].map((p) => (
                  <div key={p.src} className={`absolute ${p.cls} rounded-[1.1rem] sm:rounded-[1.4rem] bg-[#05131c] p-[3px] sm:p-1 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.7)] ring-1 ring-white/15`}>
                    <div className="aspect-[720/1463] overflow-hidden rounded-[0.9rem] sm:rounded-[1.1rem]">
                      <Image src={p.src} alt={p.alt} width={360} height={732} className="w-full h-full object-cover object-top" />
                    </div>
                  </div>
                ))}
                <div className="relative z-[1] w-[33%] translate-y-[4%] rounded-[1.3rem] sm:rounded-[1.7rem] bg-[#05131c] p-1 sm:p-1.5 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] ring-1 ring-white/25">
                  <div className="absolute top-2 sm:top-3 left-1/2 -translate-x-1/2 w-[30%] h-1 sm:h-1.5 rounded-full bg-black/70 z-[2]" />
                  <div className="aspect-[720/1463] overflow-hidden rounded-[1.05rem] sm:rounded-[1.35rem]">
                    <Image src={`/app-shots/v2-deb-${locale === 'fr' ? 'fr' : 'en'}.jpg`} alt={d.app.shots[1]} width={360} height={732} className="w-full h-full object-cover object-top" />
                  </div>
                </div>

                <div className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#4DB8C7]/15 border border-[#4DB8C7]/40 px-3 py-1 text-[11px] uppercase tracking-widest text-[#4DB8C7] font-semibold backdrop-blur z-10">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4DB8C7] animate-pulse" />
                  {d.app.kicker}
                </div>
                {stats.spots !== null && (
                  <div className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-black/50 border border-white/15 px-3 py-1.5 text-[11px] text-white backdrop-blur-md z-10">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9ED63A] animate-pulse" />
                    <span className="font-semibold text-[#4DB8C7]">{fmt(stats.spots, '—')}</span>
                    <span className="text-white/60">{d.app.statsSpotsLabel}</span>
                  </div>
                )}
              </div>
              <div className="p-6 sm:p-8 flex flex-col flex-1">
                <h2 className="text-2xl sm:text-3xl font-bold mb-3">{d.app.title}</h2>
                <p className="text-white/70 leading-relaxed mb-5">{d.app.tagline}</p>
                <ul className="space-y-2.5 mb-6">
                  {d.app.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-white/80">
                      <svg className="mt-0.5 shrink-0 text-[#4DB8C7]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="relative z-10 mt-auto space-y-4">
                  <StoreBadges locale={locale} size="sm" />
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                    <a
                      href={APP_URL}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#4DB8C7]/50 bg-[#4DB8C7]/10 text-[#4DB8C7] font-semibold px-5 py-2.5 text-sm hover:bg-[#4DB8C7]/20 transition"
                    >
                      {d.app.cta}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M7 17L17 7M9 7h8v8" />
                      </svg>
                    </a>
                    <Link href={localeHref(locale, '/app')} className="inline-flex items-center gap-1.5 rounded-full bg-[#4DB8C7] text-[#091E2C] font-bold px-5 py-2.5 text-sm group-hover:shadow-[0_0_24px_rgba(77,184,199,0.45)] transition">
                      {d.app.more}
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* --- SHOP CARD --- */}
            <Link
              href={localeHref(locale, '/shop')}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur hover:border-[#9ED63A]/50 hover:bg-white/[0.07] transition-all duration-300"
            >
              <div className="relative aspect-square sm:aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#0B3C5D] via-[#091E2C] to-[#041320]">
                {/* Subtle radial glows to fill the letterboxed sides */}
                <div
                  className="absolute inset-0 opacity-30 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 20% 30%, rgba(77,184,199,0.35) 0%, transparent 60%), radial-gradient(circle at 80% 70%, rgba(158,214,58,0.25) 0%, transparent 60%)',
                  }}
                />
                <video
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  src="/hero.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden
                />
                <div className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#9ED63A]/15 border border-[#9ED63A]/40 px-3 py-1 text-[11px] uppercase tracking-widest text-[#9ED63A] font-semibold backdrop-blur z-10">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9ED63A] animate-pulse" />
                  {d.shop.kicker}
                </div>
              </div>
              <div className="p-6 sm:p-8 flex flex-col flex-1">
                <h2 className="text-2xl sm:text-3xl font-bold mb-3 group-hover:text-[#9ED63A] transition">
                  {d.shop.title}
                </h2>
                <p className="text-white/70 leading-relaxed mb-5">{d.shop.tagline}</p>
                <ul className="space-y-2.5 mb-6">
                  {d.shop.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-white/80">
                      <svg className="mt-0.5 shrink-0 text-[#9ED63A]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>

                <span className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#9ED63A] text-[#0B3C5D] font-bold px-6 py-3 group-hover:shadow-[0_0_24px_rgba(158,214,58,0.4)] transition">
                  {d.shop.cta}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          </div>
        </section>

        {/* ====== COMMUNITY BENTO ====== */}
        <section className="mb-24">
          <h2 className="text-center text-2xl sm:text-3xl font-semibold text-white mb-10 max-w-2xl mx-auto">
            {d.community.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Tile 1 — Workshop video + maker photo (2 cols) */}
            <div className="md:col-span-2 relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#0B3C5D] via-[#091E2C] to-[#041320] backdrop-blur flex flex-col">
              <div className="relative grid grid-cols-2 min-h-[220px] sm:min-h-[260px]">
                <div className="relative overflow-hidden bg-black">
                  <video
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                    src="/workshop.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-hidden
                  />
                </div>
                <div className="relative overflow-hidden">
                  <Image
                    src="/marto.jpg"
                    alt="Florian Thomar"
                    width={800}
                    height={800}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <div className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#9ED63A]/15 border border-[#9ED63A]/40 px-3 py-1 text-[11px] uppercase tracking-widest text-[#9ED63A] font-semibold backdrop-blur z-10">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9ED63A] animate-pulse" />
                  {d.community.workshopTag}
                </div>
              </div>
              <div className="relative p-6 sm:p-8">
                <p className="text-white text-base sm:text-lg font-medium leading-relaxed">
                  {d.community.workshopCaption}
                </p>
              </div>
            </div>

            {/* Tile 2 — Instagram (1 col) */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener"
              className="group relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#3a1a4d] via-[#2a0f3f] to-[#1a0630] backdrop-blur p-6 sm:p-8 flex flex-col justify-between min-h-[320px] hover:border-white/25 transition"
            >
              <div>
                <svg
                  className="w-10 h-10 text-white mb-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
                <div className="text-xl font-bold text-white mb-1">
                  {d.community.igHandle}
                </div>
                <p className="text-sm text-white/65 leading-relaxed">
                  Sessions, riders, coulisses.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm text-white/90 group-hover:text-white transition mt-6">
                {d.community.igCta}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </span>
            </a>

          </div>
        </section>

        {/* ====== FOUNDER'S OATH ====== */}
        <section className="mb-24">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0B3C5D] via-[#091E2C] to-[#041320] p-8 sm:p-12">
            <div
              className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-15 blur-3xl pointer-events-none"
              style={{ background: 'radial-gradient(circle, #4DB8C7 0%, transparent 70%)' }}
            />
            <div className="relative grid md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-center">
              <div className="relative shrink-0 mx-auto md:mx-0">
                <div className="absolute inset-0 rounded-full bg-[#4DB8C7]/20 blur-2xl" />
                <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden border-2 border-white/20 shadow-[0_0_40px_rgba(0,0,0,0.4)]">
                  <Image
                    src="/founder.jpg"
                    alt={d.founder.signature}
                    width={400}
                    height={400}
                    className="w-full h-full object-cover"
                    priority={false}
                  />
                </div>
              </div>
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#4DB8C7]/40 bg-[#4DB8C7]/10 px-3 py-1 text-xs uppercase tracking-widest text-[#4DB8C7] mb-4">
                  {d.founder.kicker}
                </div>
                <blockquote className="text-xl sm:text-2xl text-white leading-relaxed font-medium mb-5">
                  <span className="text-[#4DB8C7]">“</span>
                  {d.founder.quote}
                  <span className="text-[#4DB8C7]">”</span>
                </blockquote>
                <div className="flex items-baseline gap-3 flex-wrap">
                  <span className="text-lg font-bold text-white">{d.founder.signature}</span>
                  <span className="text-sm text-white/55">· {d.founder.role}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer locale={locale} />
      </div>
    </main>
  );
}
