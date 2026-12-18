import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale, localeHref } from '@/lib/i18n';
import { localeAlternates, SITE_URL } from '@/lib/seo';
import ShopHeader from '@/components/ShopHeader';
import Footer from '@/components/Footer';
import GrainOverlay from '@/components/GrainOverlay';
import StoreBadges from '@/components/StoreBadges';

const PUBLIC_URL = 'https://mcp.thefoilbuddy.com/mcp/';
const PERSO_URL = 'https://mcp.thefoilbuddy.com/perso/mcp/';
const SUPPORT = 'support@thefoilbuddy.com';

type Shot = { src: string; alt: string };
type Feature = { title: string; body: string; shot: Shot };
type Dict = {
  metaTitle: string; metaDescription: string;
  kicker: string; title: string; titleAccent: string; intro: string; heroShot: Shot; heroCta: string;
  featKicker: string; featTitle: string; features: Feature[];
  addKicker: string; addTitle: string; addIntro: string;
  urlPublicLabel: string; urlPublicBody: string; urlPersoLabel: string; urlPersoBody: string;
  clients: { name: string; steps: string[] }[];
  toolsTitle: string; toolsIntro: string; tools: { name: string; body: string; perso: boolean }[]; persoTag: string; publicTag: string;
  privacyTitle: string; privacy: string[]; privacyLink: string; termsLink: string;
  supportTitle: string; supportBody: string;
  ctaTitle: string; ctaBody: string;
};

const fr: Dict = {
  metaTitle: 'TheFoilBuddy avec ton IA : connecteur pour Muse, ChatGPT et Claude',
  metaDescription:
    "Branche TheFoilBuddy sur ton IA : ton coach débriefe tes sessions, exporte tes traces GPX, retrouve ta carte et tes vidéos Live, et lis les conditions des spots en direct.",
  kicker: 'TheFoilBuddy avec ton IA',
  title: 'Ton coach IA,',
  titleAccent: 'dans ton assistant.',
  intro:
    "Branche TheFoilBuddy sur Muse, ChatGPT ou Claude, et parle de tes sessions comme à un coach : ce qui a marché, ce qui progresse, quoi travailler la prochaine fois. Ton IA lit tes vraies données, celles de l'app.",
  heroShot: { src: '/app-shots/v2-deb-fr.jpg', alt: "Débrief du coach IA d'une session de surf foil dans l'app TheFoilBuddy" },
  heroCta: "Comment l'ajouter",
  featKicker: 'Ce que fait le connecteur',
  featTitle: 'Tes sessions, ta carte, tes vidéos, les spots.',
  features: [
    { title: 'Débriefs et progression', body: "Demande « comment s'est passée ma dernière session ? » ou « est-ce que je progresse ? » : ton IA lit tes vols, ta vitesse, tes sauts et ton temps sur le foil, compare avec tes sessions passées et peut noter ton prochain objectif.", shot: { src: '/app-shots/v2-stats-fr.jpg', alt: "Statistiques d'une session de surf foil : take-offs, vagues, plus long vol, vitesse max" } },
    { title: 'Ta vraie carte de session', body: "La même carte que celle que tu partages depuis l'app : trace sur la carte, distance, vitesse max, temps sur le foil. Ton IA la récupère pour toi, prête à poster.", shot: { src: '/app-shots/ia-card-fr.jpg', alt: 'Carte de partage TheFoilBuddy d’une session de wingfoil à Saint-Jean-de-Luz' } },
    { title: 'Tes vidéos Live, pour les monter', body: "Les vidéos Live enregistrées avec ta vitesse restent disponibles 30 jours. Ton IA te donne un lien pour les télécharger et les monter où tu veux.", shot: { src: '/app-shots/v2-live-fr.jpg', alt: 'Vidéo Live avec la vitesse réelle incrustée' } },
    { title: 'Exporter tes sessions', body: "Récupère n'importe quelle session en GPX, TCX, CSV ou JSON, pour l'ouvrir dans un autre logiciel, un tableur ou la garder chez toi.", shot: { src: '/app-shots/04-session.jpg', alt: "Détail d'une session de wingfoil : durée, distance, vitesses" } },
    { title: 'Les conditions des spots en direct', body: "Vent, rafales, houle, marée, et où ça marche aujourd'hui autour de toi, d'après les prévisions et l'activité des riders sur les spots.", shot: { src: '/app-shots/v2-spot-fr.jpg', alt: "Conditions du jour sur le spot de Saint-Jean-de-Luz : vent, marée, température" } },
  ],
  addKicker: 'Installation',
  addTitle: "L'ajouter en 2 minutes",
  addIntro: 'Deux adresses, selon ce que tu veux faire :',
  urlPublicLabel: 'Spots et conditions (sans compte)',
  urlPublicBody: 'Conditions, prévisions et spots, ouvert à tous.',
  urlPersoLabel: 'Tes sessions (connexion à ton compte)',
  urlPersoBody: "Tout le reste : sessions, débriefs, carte, vidéos, export. Ton IA te demande de te connecter à ton compte TheFoilBuddy la première fois.",
  clients: [
    { name: 'Muse', steps: ['Ouvre les connecteurs de Muse et ajoute un connecteur personnalisé.', "Colle l'adresse « Tes sessions » ci-dessus.", 'Clique sur Associer, puis connecte-toi à ton compte TheFoilBuddy.'] },
    { name: 'ChatGPT', steps: ['Paramètres, puis Applications et connecteurs.', "Cherche TheFoilBuddy, ou ajoute un connecteur avec l'adresse « Tes sessions ».", 'Connecte-toi à ton compte TheFoilBuddy quand ChatGPT le demande.'] },
    { name: 'Claude', steps: ['Paramètres, puis Connecteurs, puis Ajouter un connecteur personnalisé.', "Nom : TheFoilBuddy. Adresse : celle de « Tes sessions ».", 'Clique sur Connecter et connecte-toi à ton compte TheFoilBuddy.'] },
  ],
  toolsTitle: 'Ce que ton IA peut faire',
  toolsIntro: "La liste complète, en clair. Ton IA choisit toute seule ce dont elle a besoin selon ta question.",
  persoTag: 'ton compte',
  publicTag: 'ouvert à tous',
  tools: [
    { name: 'Ta dernière session', body: 'Les chiffres et le résumé de ta session la plus récente.', perso: true },
    { name: 'Tes sessions', body: 'La liste de tes sessions, par date ou par sport.', perso: true },
    { name: "Détail d'une session", body: 'Vols, vitesse, sauts, vagues, temps sur le foil, conditions.', perso: true },
    { name: 'Ta progression', body: "L'évolution de tes chiffres dans le temps.", perso: true },
    { name: 'Conditions et performance', body: 'Dans quelles conditions tu rides le mieux.', perso: true },
    { name: 'Prochain objectif', body: "Note l'objectif de ta prochaine session dans l'app (la seule chose que ton IA peut écrire).", perso: true },
    { name: 'Exporter une session', body: 'Un fichier GPX, TCX, CSV ou JSON à télécharger.', perso: true },
    { name: 'Carte de session', body: "L'image de partage de ta session.", perso: true },
    { name: 'Médias de session', body: 'Tes cartes et vidéos Live liées à une session.', perso: true },
    { name: 'Vidéo Live', body: 'Un lien pour télécharger une vidéo Live (gardée 30 jours).', perso: true },
    { name: 'Spots', body: 'Les spots de la communauté, par nom ou autour d’un lieu.', perso: false },
    { name: "Conditions d'un spot", body: 'Vent, rafales, houle, marée, prévisions.', perso: false },
    { name: "Où rider aujourd'hui", body: 'Les meilleurs spots du jour autour de toi.', perso: false },
    { name: 'Activité et canal du spot', body: "Qui a ridé récemment et ce que disent les riders sur place.", perso: false },
  ],
  privacyTitle: 'Tes données restent les tiennes',
  privacy: [
    'Chacun ne voit que ses propres sessions : ton IA se connecte à TON compte, et à rien d’autre.',
    "Lecture seule : ton IA ne modifie ni ne supprime rien. Seule exception : noter ton prochain objectif, si tu le lui demandes.",
    "Les liens d'export, de carte et de vidéo sont temporaires et expirent tout seuls.",
    "Tu peux déconnecter TheFoilBuddy de ton IA à tout moment depuis ses réglages.",
  ],
  privacyLink: 'Politique de confidentialité',
  termsLink: "Conditions d'utilisation",
  supportTitle: "Une question ?",
  supportBody: 'Écris-nous, on répond vite :',
  ctaTitle: "Pas encore l'app ?",
  ctaBody: 'Gratuite sur iPhone, Android et montres. Enregistre une session, puis parles-en à ton IA.',
};

const en: Dict = {
  metaTitle: 'TheFoilBuddy with your AI: connector for Muse, ChatGPT and Claude',
  metaDescription:
    'Connect TheFoilBuddy to your AI: your coach debriefs your sessions, exports GPX tracks, fetches your session card and Live videos, and reads live spot conditions.',
  kicker: 'TheFoilBuddy with your AI',
  title: 'Your AI coach,',
  titleAccent: 'inside your assistant.',
  intro:
    'Connect TheFoilBuddy to Muse, ChatGPT or Claude and talk about your sessions like you would with a coach: what worked, where you are improving, what to work on next time. Your AI reads your real data from the app.',
  heroShot: { src: '/app-shots/v2-deb-en.jpg', alt: 'AI coach debrief of a surf foil session in the TheFoilBuddy app' },
  heroCta: 'How to add it',
  featKicker: 'What the connector does',
  featTitle: 'Your sessions, your card, your videos, the spots.',
  features: [
    { title: 'Debriefs and progress', body: 'Ask "how was my last session?" or "am I improving?": your AI reads your flights, speed, jumps and time on foil, compares them with past sessions and can set your next goal.', shot: { src: '/app-shots/v2-stats-en.jpg', alt: 'Session stats: take-offs, waves, longest flight, top speed' } },
    { title: 'Your real session card', body: 'The same card you share from the app: track on the map, distance, top speed, time on foil. Your AI fetches it for you, ready to post.', shot: { src: '/app-shots/ia-card-en.jpg', alt: 'TheFoilBuddy share card of a wingfoil session in Saint-Jean-de-Luz' } },
    { title: 'Your Live videos, ready to edit', body: 'Live videos recorded with your speed stay available for 30 days. Your AI gives you a link to download them and edit them anywhere.', shot: { src: '/app-shots/v2-live-en.jpg', alt: 'Live video with real speed overlay' } },
    { title: 'Export your sessions', body: 'Get any session as GPX, TCX, CSV or JSON, to open it in other software, a spreadsheet, or just keep it.', shot: { src: '/app-shots/store-en-1.jpg', alt: 'Surf foil session stats on phone and watch' } },
    { title: 'Live spot conditions', body: 'Wind, gusts, swell, tide, and where it works today around you, from forecasts and rider activity on the spots.', shot: { src: '/app-shots/v2-spot-en.jpg', alt: 'Today conditions on a spot: wind, tide, temperature' } },
  ],
  addKicker: 'Setup',
  addTitle: 'Add it in 2 minutes',
  addIntro: 'Two addresses, depending on what you want:',
  urlPublicLabel: 'Spots and conditions (no account)',
  urlPublicBody: 'Conditions, forecasts and spots, open to everyone.',
  urlPersoLabel: 'Your sessions (sign in to your account)',
  urlPersoBody: 'Everything else: sessions, debriefs, card, videos, export. Your AI asks you to sign in to your TheFoilBuddy account the first time.',
  clients: [
    { name: 'Muse', steps: ['Open Muse connectors and add a custom connector.', 'Paste the "Your sessions" address above.', 'Click Link, then sign in to your TheFoilBuddy account.'] },
    { name: 'ChatGPT', steps: ['Settings, then Apps & Connectors.', 'Search for TheFoilBuddy, or add a connector with the "Your sessions" address.', 'Sign in to your TheFoilBuddy account when ChatGPT asks.'] },
    { name: 'Claude', steps: ['Settings, then Connectors, then Add custom connector.', 'Name: TheFoilBuddy. URL: the "Your sessions" address.', 'Click Connect and sign in to your TheFoilBuddy account.'] },
  ],
  toolsTitle: 'What your AI can do',
  toolsIntro: 'The full list, in plain words. Your AI picks what it needs based on your question.',
  persoTag: 'your account',
  publicTag: 'open to all',
  tools: [
    { name: 'Your last session', body: 'Numbers and summary of your most recent session.', perso: true },
    { name: 'Your sessions', body: 'Your sessions, by date or sport.', perso: true },
    { name: 'Session details', body: 'Flights, speed, jumps, waves, time on foil, conditions.', perso: true },
    { name: 'Your progress', body: 'How your numbers evolve over time.', perso: true },
    { name: 'Conditions vs performance', body: 'The conditions you ride best in.', perso: true },
    { name: 'Next goal', body: 'Saves the goal for your next session in the app (the only thing your AI can write).', perso: true },
    { name: 'Export a session', body: 'A GPX, TCX, CSV or JSON file to download.', perso: true },
    { name: 'Session card', body: 'The share image of your session.', perso: true },
    { name: 'Session media', body: 'Your cards and Live videos for a session.', perso: true },
    { name: 'Live video', body: 'A link to download a Live video (kept 30 days).', perso: true },
    { name: 'Spots', body: 'Community spots, by name or around a place.', perso: false },
    { name: 'Spot conditions', body: 'Wind, gusts, swell, tide, forecasts.', perso: false },
    { name: 'Where to ride today', body: 'The best spots of the day around you.', perso: false },
    { name: 'Spot activity and channel', body: 'Who rode recently and what riders say on site.', perso: false },
  ],
  privacyTitle: 'Your data stays yours',
  privacy: [
    'Everyone only sees their own sessions: your AI connects to YOUR account and nothing else.',
    'Read only: your AI changes or deletes nothing. One exception: saving your next goal, if you ask it to.',
    'Export, card and video links are temporary and expire on their own.',
    'You can disconnect TheFoilBuddy from your AI at any time in its settings.',
  ],
  privacyLink: 'Privacy policy',
  termsLink: 'Terms of use',
  supportTitle: 'A question?',
  supportBody: 'Write to us, we answer fast:',
  ctaTitle: "Don't have the app yet?",
  ctaBody: 'Free on iPhone, Android and watches. Record a session, then talk about it with your AI.',
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = locale === 'fr' ? fr : en;
  return {
    title: { absolute: d.metaTitle },
    description: d.metaDescription,
    alternates: localeAlternates(locale, '/ia'),
    openGraph: { type: 'website', title: d.metaTitle, description: d.metaDescription, url: `${SITE_URL}/${locale}/ia`, images: [{ url: '/app-share.jpg', width: 1200, height: 630, alt: 'TheFoilBuddy' }] },
  };
}

function Phone({ shot, priority = false }: { shot: Shot; priority?: boolean }) {
  return (
    <div className="rounded-[2rem] overflow-hidden ring-1 ring-white/15 bg-[#0B3C5D] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.75)]">
      <Image src={shot.src} alt={shot.alt} width={720} height={1400} sizes="(max-width: 640px) 70vw, 280px" priority={priority} className="w-full h-auto block" />
    </div>
  );
}

function UrlBox({ label, body, url }: { label: string; body: string; url: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="font-semibold mb-1">{label}</div>
      <p className="text-sm text-white/65 mb-3">{body}</p>
      <code className="block break-all rounded-lg bg-black/40 px-3 py-2 text-sm text-[#9ED63A] select-all">{url}</code>
    </div>
  );
}

export default async function IaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = locale === 'fr' ? fr : en;

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#091E2C] text-white">
      <GrainOverlay />
      <div className="relative z-[2] max-w-6xl mx-auto px-4 sm:px-8">
        <ShopHeader locale={locale} />

        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0B3C5D] via-[#091E2C] to-[#041320] px-6 pt-10 pb-0 sm:px-14 sm:pt-14 mb-20">
          <div className="absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full opacity-25 blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, #4DB8C7 0%, transparent 70%)' }} />
          <div className="relative grid md:grid-cols-[1.1fr_1fr] gap-10 items-end">
            <div className="pb-10 sm:pb-14 self-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#4DB8C7]/40 bg-[#4DB8C7]/10 px-3 py-1 text-xs uppercase tracking-widest text-[#4DB8C7] mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4DB8C7] animate-pulse" />
                {d.kicker}
              </div>
              <h1 className="text-4xl sm:text-6xl font-bold leading-[1.04] tracking-tight mb-5">
                {d.title} <span className="bg-gradient-to-r from-[#4DB8C7] to-[#9ED63A] bg-clip-text text-transparent">{d.titleAccent}</span>
              </h1>
              <p className="text-lg text-white/75 leading-relaxed mb-6 max-w-xl">{d.intro}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {['Muse', 'ChatGPT', 'Claude'].map((n) => (
                  <span key={n} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm">{n}</span>
                ))}
              </div>
              <a href="#ajouter" className="inline-block rounded-full bg-[#9ED63A] px-6 py-3 font-semibold text-[#091E2C] hover:brightness-110">{d.heroCta}</a>
            </div>
            <div className="flex justify-center md:justify-end">
              <div className="w-[70%] max-w-[300px] -mb-8"><Phone shot={d.heroShot} priority /></div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <div className="text-xs uppercase tracking-[0.2em] text-[#4DB8C7] mb-3">{d.featKicker}</div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-12">{d.featTitle}</h2>
        {d.features.map((f, i) => (
          <section key={f.title} className="mb-20 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className={i % 2 ? 'md:order-2' : ''}>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">{f.title}</h3>
              <p className="text-white/70 leading-relaxed">{f.body}</p>
            </div>
            <div className="flex justify-center">
              <div className="w-[64%] max-w-[270px]"><Phone shot={f.shot} /></div>
            </div>
          </section>
        ))}

        {/* ADD */}
        <section id="ajouter" className="scroll-mt-24 mb-24 rounded-3xl border border-white/10 bg-gradient-to-br from-[#0B3C5D]/70 to-[#041320] p-6 sm:p-12">
          <div className="text-xs uppercase tracking-[0.2em] text-[#4DB8C7] mb-3">{d.addKicker}</div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">{d.addTitle}</h2>
          <p className="text-white/70 mb-6">{d.addIntro}</p>
          <div className="grid md:grid-cols-2 gap-4 mb-10">
            <UrlBox label={d.urlPersoLabel} body={d.urlPersoBody} url={PERSO_URL} />
            <UrlBox label={d.urlPublicLabel} body={d.urlPublicBody} url={PUBLIC_URL} />
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {d.clients.map((c) => (
              <div key={c.name} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="font-semibold text-lg mb-3">{c.name}</div>
                <ol className="space-y-2 text-sm text-white/70 list-decimal pl-5">
                  {c.steps.map((s) => <li key={s}>{s}</li>)}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* TOOLS */}
        <section className="mb-24">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">{d.toolsTitle}</h2>
          <p className="text-white/70 mb-8">{d.toolsIntro}</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {d.tools.map((t) => (
              <div key={t.name} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <div className="flex items-center justify-between gap-3 mb-1">
                  <span className="font-medium">{t.name}</span>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] ${t.perso ? 'bg-[#9ED63A]/15 text-[#9ED63A]' : 'bg-[#4DB8C7]/15 text-[#4DB8C7]'}`}>{t.perso ? d.persoTag : d.publicTag}</span>
                </div>
                <p className="text-sm text-white/65">{t.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PRIVACY */}
        <section className="mb-24 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">{d.privacyTitle}</h2>
          <ul className="space-y-3 mb-6">
            {d.privacy.map((p) => (
              <li key={p} className="flex gap-3 text-white/75 leading-relaxed">
                <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-[#9ED63A]" />{p}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link href={localeHref(locale, '/privacy')} className="underline text-[#4DB8C7]">{d.privacyLink}</Link>
            <Link href={localeHref(locale, '/terms')} className="underline text-[#4DB8C7]">{d.termsLink}</Link>
          </div>
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="font-semibold mb-1">{d.supportTitle}</div>
            <p className="text-sm text-white/70">{d.supportBody} <a href={`mailto:${SUPPORT}`} className="underline text-[#9ED63A]">{SUPPORT}</a></p>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden mb-10 rounded-3xl border border-white/10 bg-gradient-to-br from-[#0B3C5D] to-[#041320] p-8 sm:p-14 text-center">
          <h2 className="relative text-3xl sm:text-4xl font-bold tracking-tight mb-3">{d.ctaTitle}</h2>
          <p className="relative text-white/70 mb-8">{d.ctaBody}</p>
          <StoreBadges locale={locale} align="center" />
        </section>

        <Footer locale={locale} />
      </div>
    </main>
  );
}
