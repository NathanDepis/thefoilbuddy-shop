import type { Metadata } from 'next';
import Link from 'next/link';
import { COMPARE, COMPARE_LANGS, COMPARE_PATHS, ROWS, type CompareLang } from '@/lib/compare-apps';
import { SITE_URL } from '@/lib/seo';
import ShopHeader from './ShopHeader';
import Footer from './Footer';
import StoreBadges from './StoreBadges';

const siteLocale = (l: CompareLang) => (l === 'fr' ? 'fr' : 'en');

export function compareMetadata(lang: CompareLang): Metadata {
  const d = COMPARE[lang];
  const languages: Record<string, string> = {};
  for (const l of COMPARE_LANGS) languages[l] = COMPARE_PATHS[l];
  languages['x-default'] = COMPARE_PATHS.en;
  const url = `${SITE_URL}${COMPARE_PATHS[lang]}`;
  return {
    title: { absolute: d.metaTitle },
    description: d.metaDescription,
    alternates: { canonical: COMPARE_PATHS[lang], languages },
    openGraph: {
      type: 'article',
      siteName: 'The Foil Buddy',
      title: d.metaTitle,
      description: d.metaDescription,
      url,
      locale: lang.replace('-', '_'),
      images: [{ url: '/app-share.jpg', width: 1200, height: 630, alt: 'The Foil Buddy' }],
    },
    twitter: { card: 'summary_large_image', title: d.metaTitle, description: d.metaDescription, images: ['/app-share.jpg'] },
  };
}

export default function CompareApps({ lang }: { lang: CompareLang }) {
  const d = COMPARE[lang];
  const loc = siteLocale(lang);
  const cell = (c: string) =>
    c === 'Y' ? <span className="text-[#9ED63A] font-semibold">✓ {d.yes}</span>
    : c === 'N' ? <span className="text-white/40">✗ {d.no}</span>
    : c === 'P' ? <span className="text-amber-300">{d.paid}</span>
    : <span>{d.t[c.slice(2)] ?? c}</span>;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: d.title,
    description: d.metaDescription,
    inLanguage: d.htmlLang,
    datePublished: '2026-12-26',
    dateModified: '2026-12-26',
    author: { '@type': 'Organization', name: 'The Foil Buddy' },
    publisher: { '@type': 'Organization', name: 'The Foil Buddy', logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo-hd.png` } },
    mainEntityOfPage: `${SITE_URL}${COMPARE_PATHS[lang]}`,
  };
  return (
    <main className="relative min-h-screen bg-[#091E2C] text-white">
      <script dangerouslySetInnerHTML={{ __html: `document.documentElement.lang=${JSON.stringify(d.htmlLang)}` }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="relative z-[2] max-w-6xl mx-auto px-4 sm:px-8">
        <ShopHeader locale={loc} />
        <article className="pb-16">
          <p className="text-xs uppercase tracking-[0.2em] text-[#4DB8C7]">{d.kicker}</p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-bold leading-tight">{d.title}</h1>
          <p className="mt-4 text-base sm:text-lg text-white/75 max-w-3xl">{d.intro}</p>
          <p className="mt-3 text-sm text-white/50 max-w-3xl">{d.disclosure}</p>

          <section className="mt-8 rounded-3xl border border-[#4DB8C7]/40 bg-[#4DB8C7]/10 p-5 sm:p-6">
            <h2 className="text-lg font-bold">{d.verdictTitle}</h2>
            <p className="mt-2 text-white/85">{d.verdict}</p>
          </section>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[820px] text-sm">
              <thead className="bg-white/5 text-left text-white/60">
                <tr>
                  <th className="p-3">App</th>
                  {d.cols.map((c) => <th key={c} className="p-3 font-semibold">{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r, i) => (
                  <tr key={r.name} className={`border-t border-white/10 ${i === 0 ? 'bg-[#4DB8C7]/10' : ''}`}>
                    <th className="p-3 text-left font-bold whitespace-nowrap">{r.name}</th>
                    {r.cells.map((c, j) => <td key={j} className="p-3 align-top">{cell(c)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <section className="mt-10">
            <h2 className="text-2xl font-bold">{d.appsTitle}</h2>
            <div className="mt-4 grid md:grid-cols-2 gap-4">
              {d.apps.map((a) => (
                <div key={a.name} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <h3 className="font-bold text-lg">{a.name}</h3>
                  <p className="mt-2 text-white/75 leading-relaxed">{a.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-bold">{d.otherTitle}</h2>
            <ul className="mt-3 space-y-2 text-white/80 list-disc pl-5">
              {d.other.map((o) => <li key={o}>{o}</li>)}
            </ul>
          </section>

          <section className="mt-12 rounded-3xl border border-white/10 bg-gradient-to-br from-[#0B3C5D] to-[#041320] p-6 sm:p-8">
            <h2 className="text-2xl font-bold">{d.ctaTitle}</h2>
            <p className="mt-2 text-white/75">{d.ctaBody}</p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <StoreBadges locale={loc} size="sm" />
              <Link href={`/${loc}/app`} className="rounded-full bg-[#4DB8C7] px-5 py-2.5 font-semibold text-[#091E2C]">{d.ctaButton} →</Link>
            </div>
          </section>
          <p className="mt-6 text-xs text-white/40">{d.updated}</p>
        </article>
      </div>
      <Footer locale={loc} />
    </main>
  );
}
