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

const HERO = {
  fr: { kicker: 'The Foil Buddy · Bayonne', title: 'Ton app de foil et tes accessoires de foil.', subtitle: 'L’app gratuite qui suit et débriefe tes sessions, et les accessoires flottants pour régler ton foil sur l’eau.' },
  en: { kicker: 'The Foil Buddy · Bayonne, France', title: 'Your foil app and your foil accessories.', subtitle: 'The free app that tracks and debriefs your sessions, and the floating accessories to adjust your foil on the water.' },
} as const;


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

        {/* ====== CHOOSE ====== */}
        <section className="mb-16 min-h-[calc(100svh-6rem)]">
          <header className="pt-6 sm:pt-10 mb-8 sm:mb-10">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-white/50">{HERO[locale].kicker}</p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight leading-tight">{HERO[locale].title}</h1>
            <p className="mt-3 text-white/70 sm:text-lg max-w-2xl">{HERO[locale].subtitle}</p>
          </header>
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
                <div className="relative z-[1] w-[38%] tfb-floaty rounded-2xl overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.85)] ring-1 ring-[#E5FF3A]/40">
                  <Image
                    src={`/app-shots/session-card-${locale === 'fr' ? 'fr' : 'en'}.jpg`}
                    alt={locale === 'fr' ? 'Carte de session TheFoilBuddy : 36 min de wingfoil à Saint-Jean-de-Luz' : 'TheFoilBuddy session card: 36 min of wingfoil in Saint-Jean-de-Luz'}
                    width={540}
                    height={960}
                    className="w-full h-auto"
                  />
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
                  {d.app.features.slice(0, 3).map((f) => (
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
                    <Link href={localeHref(locale, '/app')} className="inline-flex items-center gap-1.5 rounded-full bg-[#4DB8C7] text-[#091E2C] font-bold px-6 py-3 group-hover:shadow-[0_0_24px_rgba(77,184,199,0.45)] transition">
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
                <img
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  src="/dt-coupe/jaune-orange-1.jpg"
                  alt=""
                  loading="lazy"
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

                <span className="mt-auto self-start inline-flex items-center justify-center gap-2 rounded-full bg-[#9ED63A] text-[#0B3C5D] font-bold px-6 py-3 group-hover:shadow-[0_0_24px_rgba(158,214,58,0.4)] transition">
                  {d.shop.cta}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          </div>
        </section>

        <Footer locale={locale} />
      </div>
    </main>
  );
}
