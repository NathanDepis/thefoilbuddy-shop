import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale, localeHref, type Locale } from '@/lib/i18n';
import { localeAlternates } from '@/lib/seo';
import { COMPANY } from '@/lib/legal';
import ShopHeader from '@/components/ShopHeader';
import Footer from '@/components/Footer';

export const dynamic = 'force-static';

const T = {
  fr: {
    title: 'Règlement du jeu concours TheFoilBuddy — décembre 2026',
    intro: 'Enregistre une session de foil dans l’app TheFoilBuddy entre le 5 et le 14 décembre et tente de gagner notre nouveau Double Torx + coupe-ligne céramique, ou un bon d’achat de 50 €.',
    cta: 'Télécharger l’app TheFoilBuddy',
    sections: [
      ['1. Organisateur', `Le jeu est organisé par ${COMPANY.name}, SAS au capital de ${COMPANY.capital}, SIRET ${COMPANY.siret}, 31 chemin de Hausses, 64100 Bayonne (France). THEFOILBUDDY est le seul organisateur du jeu.`],
      ['2. Dates', 'Du samedi 5 décembre 2026 à 0 h au lundi 14 décembre 2026 à 23 h 59 (heure de Paris).'],
      ['3. Qui peut jouer', 'Toute personne majeure, quel que soit son pays de résidence, sauf si la loi de son pays interdit ce type de jeu. Les mineurs peuvent jouer avec l’accord de leurs parents. Un seul compte par personne.'],
      ['4. Comment participer', 'Le jeu est gratuit et sans obligation d’achat. Télécharge l’application gratuite TheFoilBuddy (App Store ou Google Play), crée un compte et enregistre au moins une vraie session de foil pendant le jeu : tu obtiens ton ticket de participation.\nTicket bonus (facultatif) : pour chaque session enregistrée pendant le jeu que tu partages en story ou en post Instagram en mentionnant @thefoilbuddy, tu gagnes un ticket supplémentaire, après vérification par THEFOILBUDDY, dans la limite d’un ticket bonus par session. Le partage n’est jamais obligatoire pour participer ni pour gagner.\nLes sessions truquées, les partages non vérifiables et les comptes multiples sont exclus.'],
      ['5. Tirage au sort', 'Un gagnant est tiré au sort parmi l’ensemble des tickets le jeudi 17 décembre 2026. Il est prévenu par e-mail et a 10 jours pour répondre ; sinon, un nouveau gagnant est tiré au sort.'],
      ['6. Lot', 'Le gagnant choisit l’un des deux lots :\n• le Double Torx + coupe-ligne céramique, notre dernier outil (valeur 49 € TTC), envoyé partout dans le monde, frais de port payés par THEFOILBUDDY ; d’éventuels droits de douane ou taxes locales restent à la charge du gagnant ;\n• ou un bon d’achat de 50 € TTC, envoyé par e-mail, à utiliser en une fois sur thefoilbuddy.com depuis n’importe quel pays, valable 12 mois.\nLe lot ne peut pas être échangé contre de l’argent.'],
      ['7. Données personnelles', 'Les données des participants servent uniquement à gérer le jeu et sont supprimées six mois après sa fin ; chacun peut y accéder, les corriger ou les faire effacer en écrivant à support@thefoilbuddy.com.'],
      ['8. Plateformes', 'Ce jeu n’est ni organisé, ni parrainé, ni géré par Apple, Google, Meta (Instagram, Facebook) ou une autre plateforme, qui ne sont pas responsables du jeu.'],
      ['9. Règlement', 'Participer, c’est accepter ce règlement. Il est disponible gratuitement dans l’application, sur thefoilbuddy.com, ou sur simple demande à support@thefoilbuddy.com. Il est soumis au droit français.'],
    ],
  },
  en: {
    title: 'TheFoilBuddy giveaway rules — December 2026',
    intro: 'Record a foil session in the TheFoilBuddy app between December 5 and 14 and get a chance to win our new Double Torx + ceramic line cutter, or a €50 voucher.',
    cta: 'Get the TheFoilBuddy app',
    sections: [
      ['1. Organiser', `The giveaway is organised by ${COMPANY.name}, a French SAS with a share capital of ${COMPANY.capital}, SIRET ${COMPANY.siret}, 31 chemin de Hausses, 64100 Bayonne (France). THEFOILBUDDY is the sole organiser.`],
      ['2. Dates', 'From Saturday, December 5, 2026 at 00:00 to Monday, December 14, 2026 at 23:59 (Paris time).'],
      ['3. Who can enter', 'Anyone of legal age, whatever their country of residence, unless the law of their country forbids this kind of giveaway. Minors may enter with their parents’ consent. One account per person.'],
      ['4. How to enter', 'Entry is free, no purchase necessary. Download the free TheFoilBuddy app (App Store or Google Play), create an account and record at least one real foil session during the giveaway: that gives you your entry ticket.\nBonus ticket (optional): for each session recorded during the giveaway that you share in an Instagram story or post mentioning @thefoilbuddy, you get one extra ticket, once checked by THEFOILBUDDY, up to one bonus ticket per session. Sharing is never required to enter or to win.\nFaked sessions, unverifiable shares and multiple accounts are excluded.'],
      ['5. Draw', 'One winner is drawn at random from all tickets on Thursday, December 17, 2026. The winner is notified by email and has 10 days to reply; otherwise a new winner is drawn.'],
      ['6. Prize', 'The winner chooses one of two prizes:\n• the Double Torx + ceramic line cutter, our latest tool (worth €49 incl. VAT), shipped worldwide, shipping paid by THEFOILBUDDY; any customs duties or local taxes are paid by the winner;\n• or a €50 voucher (incl. VAT), sent by email, to be used in one go on thefoilbuddy.com from any country, valid for 12 months.\nThe prize cannot be exchanged for cash.'],
      ['7. Personal data', 'Participants’ data is only used to run the giveaway and is deleted six months after it ends; anyone can access, correct or delete it by writing to support@thefoilbuddy.com.'],
      ['8. Platforms', 'This giveaway is not organised, sponsored, endorsed or administered by Apple, Google, Meta (Instagram, Facebook) or any other platform, which bear no responsibility for it.'],
      ['9. Rules', 'Entering means accepting these rules. They are available free of charge in the app, on thefoilbuddy.com, or on request at support@thefoilbuddy.com. They are governed by French law.'],
    ],
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: T[locale].title, alternates: localeAlternates(locale, '/jeu-concours') };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const c = T[locale];
  return (
    <main className="min-h-screen bg-[#091E2C] text-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-8">
        <ShopHeader locale={locale} />
        <article className="pb-16">
          <header className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">{c.title}</h1>
            <p className="text-white/80 leading-relaxed">{c.intro}</p>
            <Link href={localeHref(locale, '/app')} className="mt-5 inline-flex rounded-full bg-[#9ED63A] text-[#0B3C5D] font-bold px-6 py-3">
              {c.cta}
            </Link>
          </header>
          <div className="space-y-7">
            {c.sections.map(([h, b]) => (
              <section key={h}>
                <h2 className="text-lg font-semibold text-[#4DB8C7] mb-2">{h}</h2>
                <p className="text-[15px] text-white/80 leading-relaxed whitespace-pre-line">{b}</p>
              </section>
            ))}
          </div>
        </article>
        <Footer locale={locale} />
      </div>
    </main>
  );
}
