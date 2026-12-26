import Link from 'next/link';
import { localeHref, type Locale } from '@/lib/i18n';
import StoreBadges from './StoreBadges';

const TXT = {
  fr: {
    kicker: 'The Foil Buddy · Bayonne',
    title: 'Ton app de foil et tes tools, au même endroit.',
    sub: 'Choisis ton entrée : l’app gratuite qui suit tes sessions, ou la boutique des tools flottants.',
    app: {
      tag: 'App gratuite',
      title: 'L’app TheFoilBuddy',
      points: ['Coach IA qui débriefe chaque session', 'Garmin, Apple Watch et Wear OS', 'Spots, vent, classements : tout gratuit'],
      cta: 'Découvrir l’app',
      shot: '/app-shots/v2-deb-fr.jpg',
      alt: 'Débrief du coach IA dans l’app TheFoilBuddy',
    },
    shop: {
      tag: 'Boutique',
      title: 'Les tools Foil Buddy',
      points: ['Clé Torx en titane qui flotte', 'Coupe-ligne céramique intégré', 'Fabriqué à Bayonne, port offert en France'],
      cta: 'Voir la boutique',
      shot: '/cutter-hand.jpg',
      alt: 'Tool Foil Buddy en titane tenu en main',
    },
  },
  en: {
    kicker: 'The Foil Buddy · Bayonne, France',
    title: 'Your foil app and your tools, in one place.',
    sub: 'Pick your way in: the free app that tracks your sessions, or the shop of floating foil tools.',
    app: {
      tag: 'Free app',
      title: 'The TheFoilBuddy app',
      points: ['AI coach that debriefs every session', 'Garmin, Apple Watch and Wear OS', 'Spots, wind, leaderboards: all free'],
      cta: 'Discover the app',
      shot: '/app-shots/v2-deb-en.jpg',
      alt: 'AI coach debrief in the TheFoilBuddy app',
    },
    shop: {
      tag: 'Shop',
      title: 'Foil Buddy tools',
      points: ['Floating titanium Torx key', 'Built-in ceramic line cutter', 'Made in Bayonne, France'],
      cta: 'Visit the shop',
      shot: '/cutter-hand.jpg',
      alt: 'Titanium Foil Buddy tool in hand',
    },
  },
} as const;

/** Home hub: short hero + two equal entries (App / Shop), both visible above the fold. */
export default function HomeHub({ locale }: { locale: Locale }) {
  const d = TXT[locale];
  const card = (k: 'app' | 'shop') => {
    const c = d[k];
    const href = localeHref(locale, k === 'app' ? '/app' : '/shop');
    const accent = k === 'app' ? '#4DB8C7' : '#9ED63A';
    return (
      <div className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 hover:border-white/30 transition">
        <Link href={href} aria-label={c.cta} className="absolute inset-0 z-[5] rounded-3xl" />
        <div className="flex flex-col-reverse lg:flex-row gap-2 sm:gap-5 p-3 sm:p-6 flex-1">
          <div className="min-w-0 flex-1 flex flex-col">
            <span className="self-start rounded-full px-2 sm:px-2.5 py-0.5 text-[9px] sm:text-xs uppercase tracking-widest font-semibold" style={{ color: accent, background: `${accent}22`, border: `1px solid ${accent}66` }}>
              {c.tag}
            </span>
            <h2 className="mt-1.5 sm:mt-2 text-base sm:text-3xl font-bold leading-tight">{c.title}</h2>
            <p className="mt-1 text-xs text-white/70 sm:hidden">{c.points[0]}</p>
            <ul className="hidden sm:block mt-2 space-y-1 text-base text-white/75">
              {c.points.map((p) => (
                <li key={p} className="flex gap-1.5"><span style={{ color: accent }}>✓</span><span>{p}</span></li>
              ))}
            </ul>
            <span className="mt-2 sm:mt-auto sm:pt-4 inline-flex self-start items-center rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-[#091E2C]" style={{ background: accent }}>
              {c.cta} →
            </span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.shot} alt={c.alt} className={`w-full lg:w-40 h-28 sm:h-48 lg:h-56 object-cover ${k === 'app' ? 'object-top' : 'object-center'} rounded-2xl border border-white/10 shrink-0 self-center`} />
        </div>
        {k === 'app' && (
          <div className="hidden sm:block relative z-10 px-6 pb-6 -mt-1">
            <StoreBadges locale={locale} size="sm" />
          </div>
        )}
      </div>
    );
  };
  return (
    <section className="pt-0 sm:pt-2 pb-8 sm:pb-12">
      <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-white/50">{d.kicker}</p>
      <h1 className="mt-1.5 text-[1.4rem] sm:text-5xl font-bold leading-tight tracking-tight">{d.title}</h1>
      <p className="mt-2 text-sm sm:text-lg text-white/70 max-w-3xl">{d.sub}</p>
      <div className="mt-4 sm:mt-8 grid grid-cols-2 gap-3 sm:gap-6">
        {card('app')}
        {card('shop')}
      </div>
      <div className="mt-3 sm:hidden">
        <StoreBadges locale={locale} size="sm" />
      </div>
    </section>
  );
}
