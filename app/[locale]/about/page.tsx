import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { isLocale, t } from '@/lib/i18n';
import { localeAlternates } from '@/lib/seo';
import ShopHeader from '@/components/ShopHeader';
import Footer from '@/components/Footer';
import GrainOverlay from '@/components/GrainOverlay';

const INSTAGRAM_URL = 'https://www.instagram.com/thefoilbuddy/';

const META = {
  fr: { title: 'À propos — The Foil Buddy, conçu à Bayonne', description: "L'atelier et le fondateur de The Foil Buddy : des accessoires de foil conçus et testés à Bayonne, et l'app qui débriefe tes sessions." },
  en: { title: 'About — The Foil Buddy, made in Bayonne', description: 'The workshop and founder behind The Foil Buddy: foil accessories designed and tested in Bayonne, France, and the app that debriefs your sessions.' },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: META[locale].title, description: META[locale].description, alternates: localeAlternates(locale, '/about') };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = t(locale).landing;
  return (
    <main className="relative min-h-screen bg-[#091E2C] text-white">
      <GrainOverlay />
      <div className="relative z-[2] max-w-6xl mx-auto px-4 sm:px-8">
        <ShopHeader locale={locale} />
        <h1 className="sr-only">{META[locale].title}</h1>
        <div className="pt-10" />
        {/* ====== COMMUNITY BENTO ====== */}
        <section className="mb-24">
          <h2 className="text-center text-2xl sm:text-3xl font-semibold text-white mb-10 max-w-2xl mx-auto">
            {d.community.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Tile 1 — Workshop video + maker photo (2 cols) */}
            <div className="md:col-span-2 relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#0B3C5D] via-[#091E2C] to-[#041320] backdrop-blur flex flex-col">
              <div className="relative grid grid-cols-1 min-h-[220px] sm:min-h-[260px]">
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
                    priority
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
