/**
 * "Best wingfoil apps 2026" comparison pages, 6 languages.
 * Source: wiki concept leadership-marche-2026-12 (public info checked 26/12/2026).
 */
export const COMPARE_LANGS = ['fr', 'en', 'es', 'pt-BR', 'it', 'de'] as const;
export type CompareLang = (typeof COMPARE_LANGS)[number];

/** Public path of each language version (no trailing slash). */
export const COMPARE_PATHS: Record<CompareLang, string> = {
  fr: '/fr/meilleures-apps-wingfoil-2026',
  en: '/en/best-wingfoil-apps-2026',
  es: '/es/mejores-apps-wingfoil-2026',
  'pt-BR': '/pt-br/melhores-apps-wingfoil-2026',
  it: '/it/migliori-app-wingfoil-2026',
  de: '/de/beste-wingfoil-apps-2026',
};

// Cell tokens: Y yes, N no, P paid tier only, or a text key resolved per language.
type Cell = 'Y' | 'N' | 'P' | `t:${string}`;
type AppRow = { name: string; cells: Cell[]; url?: string };

/** Columns: price, phone only, Apple Watch, Wear OS, Garmin, foil stats, AI coach, spots & wind. */
export const ROWS: AppRow[] = [
  { name: 'TheFoilBuddy', cells: ['t:free', 'Y', 'Y', 'Y', 'Y', 't:tfbStats', 'Y', 'Y'] },
  { name: 'WOO Sports', cells: ['t:wooPrice', 'Y', 'Y', 'N', 'N', 't:wooStats', 'N', 'N'] },
  { name: 'Waterspeed', cells: ['t:wsPrice', 'Y', 'Y', 'Y', 'Y', 't:wsStats', 'N', 'N'] },
  { name: 'Surfr', cells: ['t:freemium', 'Y', 'P', 'P', 'P', 't:surfrStats', 'P', 'Y'] },
  { name: 'Hoolan', cells: ['t:free', 'N', 'Y', 'N', 'Y', 't:hoolanStats', 'N', 't:windOnly'] },
  { name: 'Garmin (natif)', cells: ['t:na', 'N', 'N', 'N', 'Y', 't:garminStats', 'N', 'N'] },
];

type Dict = {
  htmlLang: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  title: string;
  intro: string;
  disclosure: string;
  cols: string[];
  yes: string;
  no: string;
  paid: string;
  t: Record<string, string>;
  verdictTitle: string;
  verdict: string;
  appsTitle: string;
  apps: { name: string; body: string }[];
  otherTitle: string;
  other: string[];
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
  updated: string;
};

const fr: Dict = {
  htmlLang: 'fr',
  metaTitle: 'Meilleures apps wingfoil 2026 : comparatif honnête (WOO, Waterspeed, Surfr, Hoolan)',
  metaDescription:
    "Quelle app pour suivre tes sessions de wingfoil en 2026 ? Comparatif prix, montres (Garmin, Apple Watch, Wear OS), stats de vol et coach IA : TheFoilBuddy, WOO, Waterspeed, Surfr, Hoolan, Garmin.",
  kicker: 'Comparatif 2026',
  title: 'Les meilleures apps de wingfoil en 2026',
  intro:
    "Six options pour enregistrer tes sessions de wing, de surf foil ou de parawing, comparées sur ce qui compte : le prix, les montres, les stats propres au foil et ce que l'app fait de tes données.",
  disclosure:
    "Transparence : ce comparatif est écrit par l'équipe TheFoilBuddy. On a gardé les faits publics de chaque app, y compris là où les autres font mieux que nous.",
  cols: ['Prix', 'Téléphone seul', 'Apple Watch', 'Wear OS', 'Garmin', 'Stats foil', 'Coach IA', 'Spots et vent'],
  yes: 'Oui',
  no: 'Non',
  paid: 'Payant',
  t: {
    free: 'Gratuit',
    freemium: 'Gratuit + abonnements',
    wooPrice: 'Gratuit depuis 11/2026 (capteur payant)',
    wsPrice: "Gratuit + Pro/Ultra (jusqu'à 19,99 £/mois)",
    na: '—',
    tfbStats: 'Vols, sauts, vitesse',
    wooStats: 'Sauts (big air), pas de temps de vol',
    wsStats: 'Temps de vol, chaque jibe, alpha',
    surfrStats: 'Vitesse, classements',
    hoolanStats: 'Sauts, transitions',
    garminStats: 'Pas de profil wingfoil',
    windOnly: 'Vent',
  },
  verdictTitle: 'En bref',
  verdict:
    "TheFoilBuddy est la seule app gratuite qui couvre à la fois le téléphone, l'Apple Watch, Wear OS et Garmin, avec des stats de vol et un coach IA qui débriefe chaque session. Si tu veux surtout du big air et une scène mondiale, WOO reste la référence ; pour l'analyse de jibes la plus fine, Waterspeed en version payante.",
  appsTitle: 'App par app',
  apps: [
    { name: 'TheFoilBuddy', body: "Tout est gratuit : enregistrement téléphone ou montre (Garmin, Apple Watch, Wear OS), détection des vols et des sauts, coach IA qui débriefe la session, 860+ spots avec vent, marée et webcams, classements par spot, vidéo GoPro calée sur la vitesse. Plus jeune et plus petite communauté que WOO." },
    { name: 'WOO Sports', body: "La référence historique du kite et du wing, entièrement gratuite depuis la v5.0 (novembre 2026). Forte en big air, communauté mondiale, replay 3D, lien avec les compétitions. Pas de stats foil (temps de vol, jibes) ni d'app Garmin ou Wear OS native." },
    { name: 'Waterspeed', body: "Très complète sur la vitesse et la voile : temps de vol paramétrable, chaque jibe, alpha runs, 30+ sports, toutes les montres. Les fonctions avancées sont payantes (jusqu'à 19,99 £/mois ou 199 £/an)." },
    { name: 'Surfr', body: "Classements mondiaux et locaux, compétitions par spot, balise de sécurité. Gratuit sur téléphone ; Garmin demande l'offre Plus, Apple Watch et Wear OS l'offre Pro." },
    { name: 'Hoolan', body: "100 % gratuit, sauts sur Garmin sans calibration et transitions. Il faut une montre (Apple Watch ou Garmin) : pas d'enregistrement au téléphone seul, pas de Wear OS." },
    { name: 'Garmin natif', body: "Garmin n'a pas de profil wingfoil : on détourne le profil windsurf, sans détection des vols ni des sauts. Une app Connect IQ (TheFoilBuddy, Hoolan, Waterspeed) comble ce manque." },
  ],
  otherTitle: 'Quand choisir une autre app que la nôtre',
  other: [
    'Tu fais surtout du big air et tu suis les compétitions : WOO.',
    'Tu veux analyser chaque jibe et tes alpha runs, et payer ne te gêne pas : Waterspeed.',
    "Tu as une Garmin et tu ne veux que tes sauts, sans téléphone : Hoolan fait très bien le job.",
  ],
  ctaTitle: "Essaie TheFoilBuddy, c'est gratuit",
  ctaBody: 'iPhone, Android, Apple Watch, Wear OS et Garmin. Aucun abonnement.',
  ctaButton: "Découvrir l'app",
  updated: 'Mis à jour le 26 décembre 2026, d’après les informations publiques de chaque app.',
};

const en: Dict = {
  htmlLang: 'en',
  metaTitle: 'Best wingfoil apps 2026: an honest comparison (WOO, Waterspeed, Surfr, Hoolan)',
  metaDescription:
    'Which app should track your wingfoil sessions in 2026? Price, watches (Garmin, Apple Watch, Wear OS), foil stats and AI coach compared: TheFoilBuddy, WOO, Waterspeed, Surfr, Hoolan, Garmin.',
  kicker: '2026 comparison',
  title: 'The best wingfoil apps in 2026',
  intro:
    'Six ways to record your wing, surf foil or parawing sessions, compared on what matters: price, watches, foil-specific stats and what the app does with your data.',
  disclosure:
    'Disclosure: this comparison is written by the TheFoilBuddy team. We kept each app’s public facts, including where others do better than us.',
  cols: ['Price', 'Phone only', 'Apple Watch', 'Wear OS', 'Garmin', 'Foil stats', 'AI coach', 'Spots & wind'],
  yes: 'Yes',
  no: 'No',
  paid: 'Paid',
  t: {
    free: 'Free',
    freemium: 'Free + subscriptions',
    wooPrice: 'Free since 11/2026 (paid sensor)',
    wsPrice: 'Free + Pro/Ultra (up to £19.99/month)',
    na: '—',
    tfbStats: 'Flights, jumps, speed',
    wooStats: 'Jumps (big air), no flight time',
    wsStats: 'Flight time, every jibe, alpha',
    surfrStats: 'Speed, leaderboards',
    hoolanStats: 'Jumps, transitions',
    garminStats: 'No wingfoil profile',
    windOnly: 'Wind',
  },
  verdictTitle: 'In short',
  verdict:
    'TheFoilBuddy is the only free app that covers phone, Apple Watch, Wear OS and Garmin together, with flight stats and an AI coach that debriefs every session. If big air and a global scene are what you want, WOO is still the reference; for the most detailed jibe analysis, Waterspeed’s paid tiers.',
  appsTitle: 'App by app',
  apps: [
    { name: 'TheFoilBuddy', body: 'Everything is free: phone or watch recording (Garmin, Apple Watch, Wear OS), flight and jump detection, an AI coach that debriefs the session, 860+ spots with wind, tide and webcams, spot leaderboards, GoPro video synced to your speed. Younger and with a smaller community than WOO.' },
    { name: 'WOO Sports', body: 'The long-standing kite and wing reference, fully free since v5.0 (November 2026). Strong on big air, worldwide community, 3D replay, competition links. No foil stats (flight time, jibes) and no native Garmin or Wear OS app.' },
    { name: 'Waterspeed', body: 'Very complete on speed and sailing: configurable flight time, every jibe, alpha runs, 30+ sports, all watches. Advanced features are paid (up to £19.99/month or £199/year).' },
    { name: 'Surfr', body: 'Global and local leaderboards, spot competitions, safety beacon. Free on phone; Garmin needs the Plus tier, Apple Watch and Wear OS the Pro tier.' },
    { name: 'Hoolan', body: '100% free, calibration-free jumps on Garmin and transitions. You need a watch (Apple Watch or Garmin): no phone-only recording, no Wear OS.' },
    { name: 'Garmin native', body: 'Garmin has no wingfoil profile: riders borrow the windsurf profile, with no flight or jump detection. A Connect IQ app (TheFoilBuddy, Hoolan, Waterspeed) fills the gap.' },
  ],
  otherTitle: 'When to pick another app than ours',
  other: [
    'You mostly do big air and follow competitions: WOO.',
    'You want to analyse every jibe and your alpha runs, and paying is fine: Waterspeed.',
    'You have a Garmin and only want your jumps, without a phone: Hoolan does the job well.',
  ],
  ctaTitle: 'Try TheFoilBuddy, it’s free',
  ctaBody: 'iPhone, Android, Apple Watch, Wear OS and Garmin. No subscription.',
  ctaButton: 'Discover the app',
  updated: 'Updated 26 December 2026, from each app’s public information.',
};

const es: Dict = {
  htmlLang: 'es',
  metaTitle: 'Mejores apps de wingfoil 2026: comparativa honesta (WOO, Waterspeed, Surfr, Hoolan)',
  metaDescription:
    '¿Qué app usar para registrar tus sesiones de wingfoil en 2026? Precio, relojes (Garmin, Apple Watch, Wear OS), estadísticas de foil y coach IA: TheFoilBuddy, WOO, Waterspeed, Surfr, Hoolan, Garmin.',
  kicker: 'Comparativa 2026',
  title: 'Las mejores apps de wingfoil en 2026',
  intro:
    'Seis opciones para registrar tus sesiones de wing, surf foil o parawing, comparadas en lo que importa: precio, relojes, estadísticas propias del foil y lo que la app hace con tus datos.',
  disclosure:
    'Transparencia: esta comparativa la escribe el equipo de TheFoilBuddy. Hemos mantenido los datos públicos de cada app, también donde otras lo hacen mejor que nosotros.',
  cols: ['Precio', 'Solo móvil', 'Apple Watch', 'Wear OS', 'Garmin', 'Estadísticas foil', 'Coach IA', 'Spots y viento'],
  yes: 'Sí',
  no: 'No',
  paid: 'De pago',
  t: {
    free: 'Gratis',
    freemium: 'Gratis + suscripciones',
    wooPrice: 'Gratis desde 11/2026 (sensor de pago)',
    wsPrice: 'Gratis + Pro/Ultra (hasta 19,99 £/mes)',
    na: '—',
    tfbStats: 'Vuelos, saltos, velocidad',
    wooStats: 'Saltos (big air), sin tiempo de vuelo',
    wsStats: 'Tiempo de vuelo, cada trasluchada, alpha',
    surfrStats: 'Velocidad, rankings',
    hoolanStats: 'Saltos, transiciones',
    garminStats: 'Sin perfil de wingfoil',
    windOnly: 'Viento',
  },
  verdictTitle: 'En resumen',
  verdict:
    'TheFoilBuddy es la única app gratuita que cubre a la vez móvil, Apple Watch, Wear OS y Garmin, con estadísticas de vuelo y un coach IA que analiza cada sesión. Si lo tuyo es el big air y la escena mundial, WOO sigue siendo la referencia; para el análisis de trasluchadas más fino, Waterspeed en sus planes de pago.',
  appsTitle: 'App por app',
  apps: [
    { name: 'TheFoilBuddy', body: 'Todo es gratis: registro con el móvil o el reloj (Garmin, Apple Watch, Wear OS), detección de vuelos y saltos, coach IA que analiza la sesión, más de 860 spots con viento, marea y webcams, rankings por spot y vídeo GoPro sincronizado con tu velocidad. Más joven y con una comunidad más pequeña que WOO.' },
    { name: 'WOO Sports', body: 'La referencia histórica del kite y el wing, totalmente gratis desde la v5.0 (noviembre de 2026). Fuerte en big air, comunidad mundial, replay 3D, vínculo con competiciones. Sin estadísticas de foil (tiempo de vuelo, trasluchadas) ni app nativa para Garmin o Wear OS.' },
    { name: 'Waterspeed', body: 'Muy completa en velocidad y vela: tiempo de vuelo configurable, cada trasluchada, alpha runs, más de 30 deportes, todos los relojes. Las funciones avanzadas son de pago (hasta 19,99 £/mes o 199 £/año).' },
    { name: 'Surfr', body: 'Rankings mundiales y locales, competiciones por spot, baliza de seguridad. Gratis en el móvil; Garmin requiere el plan Plus, Apple Watch y Wear OS el plan Pro.' },
    { name: 'Hoolan', body: '100 % gratis, saltos en Garmin sin calibración y transiciones. Necesitas un reloj (Apple Watch o Garmin): no registra solo con el móvil ni en Wear OS.' },
    { name: 'Garmin nativo', body: 'Garmin no tiene perfil de wingfoil: se usa el de windsurf, sin detección de vuelos ni saltos. Una app de Connect IQ (TheFoilBuddy, Hoolan, Waterspeed) cubre ese hueco.' },
  ],
  otherTitle: 'Cuándo elegir otra app que no sea la nuestra',
  other: [
    'Haces sobre todo big air y sigues las competiciones: WOO.',
    'Quieres analizar cada trasluchada y tus alpha runs, y no te importa pagar: Waterspeed.',
    'Tienes un Garmin y solo quieres tus saltos, sin móvil: Hoolan lo hace muy bien.',
  ],
  ctaTitle: 'Prueba TheFoilBuddy, es gratis',
  ctaBody: 'iPhone, Android, Apple Watch, Wear OS y Garmin. Sin suscripción.',
  ctaButton: 'Descubrir la app',
  updated: 'Actualizado el 26 de diciembre de 2026, con la información pública de cada app.',
};

const pt: Dict = {
  htmlLang: 'pt-BR',
  metaTitle: 'Melhores apps de wingfoil 2026: comparativo honesto (WOO, Waterspeed, Surfr, Hoolan)',
  metaDescription:
    'Qual app usar para registrar suas sessões de wingfoil em 2026? Preço, relógios (Garmin, Apple Watch, Wear OS), estatísticas de foil e coach IA: TheFoilBuddy, WOO, Waterspeed, Surfr, Hoolan, Garmin.',
  kicker: 'Comparativo 2026',
  title: 'Os melhores apps de wingfoil em 2026',
  intro:
    'Seis opções para registrar suas sessões de wing, surf foil ou parawing, comparadas no que importa: preço, relógios, estatísticas próprias do foil e o que o app faz com seus dados.',
  disclosure:
    'Transparência: este comparativo é escrito pela equipe TheFoilBuddy. Mantivemos os fatos públicos de cada app, inclusive onde os outros fazem melhor do que nós.',
  cols: ['Preço', 'Só celular', 'Apple Watch', 'Wear OS', 'Garmin', 'Estatísticas foil', 'Coach IA', 'Picos e vento'],
  yes: 'Sim',
  no: 'Não',
  paid: 'Pago',
  t: {
    free: 'Grátis',
    freemium: 'Grátis + assinaturas',
    wooPrice: 'Grátis desde 11/2026 (sensor pago)',
    wsPrice: 'Grátis + Pro/Ultra (até £19,99/mês)',
    na: '—',
    tfbStats: 'Voos, saltos, velocidade',
    wooStats: 'Saltos (big air), sem tempo de voo',
    wsStats: 'Tempo de voo, cada jibe, alpha',
    surfrStats: 'Velocidade, rankings',
    hoolanStats: 'Saltos, transições',
    garminStats: 'Sem perfil de wingfoil',
    windOnly: 'Vento',
  },
  verdictTitle: 'Resumindo',
  verdict:
    'TheFoilBuddy é o único app grátis que cobre ao mesmo tempo celular, Apple Watch, Wear OS e Garmin, com estatísticas de voo e um coach IA que analisa cada sessão. Se o seu negócio é big air e a cena mundial, o WOO continua sendo a referência; para a análise de jibes mais detalhada, o Waterspeed nos planos pagos.',
  appsTitle: 'App por app',
  apps: [
    { name: 'TheFoilBuddy', body: 'Tudo é grátis: registro pelo celular ou relógio (Garmin, Apple Watch, Wear OS), detecção de voos e saltos, coach IA que analisa a sessão, mais de 860 picos com vento, maré e webcams, rankings por pico e vídeo da GoPro sincronizado com a sua velocidade. Mais novo e com uma comunidade menor que o WOO.' },
    { name: 'WOO Sports', body: 'A referência histórica do kite e do wing, totalmente grátis desde a v5.0 (novembro de 2026). Forte em big air, comunidade mundial, replay 3D, ligação com competições. Sem estatísticas de foil (tempo de voo, jibes) nem app nativo para Garmin ou Wear OS.' },
    { name: 'Waterspeed', body: 'Muito completo em velocidade e vela: tempo de voo configurável, cada jibe, alpha runs, mais de 30 esportes, todos os relógios. Os recursos avançados são pagos (até £19,99/mês ou £199/ano).' },
    { name: 'Surfr', body: 'Rankings mundiais e locais, competições por pico, sinalizador de segurança. Grátis no celular; Garmin exige o plano Plus, Apple Watch e Wear OS o plano Pro.' },
    { name: 'Hoolan', body: '100% grátis, saltos no Garmin sem calibração e transições. Precisa de um relógio (Apple Watch ou Garmin): não registra só com o celular nem no Wear OS.' },
    { name: 'Garmin nativo', body: 'O Garmin não tem perfil de wingfoil: usa-se o de windsurf, sem detecção de voos nem saltos. Um app Connect IQ (TheFoilBuddy, Hoolan, Waterspeed) resolve isso.' },
  ],
  otherTitle: 'Quando escolher outro app que não o nosso',
  other: [
    'Você faz principalmente big air e acompanha competições: WOO.',
    'Você quer analisar cada jibe e seus alpha runs, e pagar não é problema: Waterspeed.',
    'Você tem um Garmin e só quer seus saltos, sem celular: o Hoolan faz isso muito bem.',
  ],
  ctaTitle: 'Experimente o TheFoilBuddy, é grátis',
  ctaBody: 'iPhone, Android, Apple Watch, Wear OS e Garmin. Sem assinatura.',
  ctaButton: 'Conhecer o app',
  updated: 'Atualizado em 26 de dezembro de 2026, com as informações públicas de cada app.',
};

const it: Dict = {
  htmlLang: 'it',
  metaTitle: 'Migliori app wingfoil 2026: confronto onesto (WOO, Waterspeed, Surfr, Hoolan)',
  metaDescription:
    'Quale app usare per registrare le tue sessioni di wingfoil nel 2026? Prezzo, orologi (Garmin, Apple Watch, Wear OS), statistiche foil e coach IA: TheFoilBuddy, WOO, Waterspeed, Surfr, Hoolan, Garmin.',
  kicker: 'Confronto 2026',
  title: 'Le migliori app di wingfoil nel 2026',
  intro:
    'Sei opzioni per registrare le tue sessioni di wing, surf foil o parawing, confrontate su ciò che conta: prezzo, orologi, statistiche specifiche del foil e cosa fa l’app con i tuoi dati.',
  disclosure:
    'Trasparenza: questo confronto è scritto dal team TheFoilBuddy. Abbiamo riportato i dati pubblici di ogni app, anche dove le altre fanno meglio di noi.',
  cols: ['Prezzo', 'Solo telefono', 'Apple Watch', 'Wear OS', 'Garmin', 'Statistiche foil', 'Coach IA', 'Spot e vento'],
  yes: 'Sì',
  no: 'No',
  paid: 'A pagamento',
  t: {
    free: 'Gratis',
    freemium: 'Gratis + abbonamenti',
    wooPrice: 'Gratis dall’11/2026 (sensore a pagamento)',
    wsPrice: 'Gratis + Pro/Ultra (fino a 19,99 £/mese)',
    na: '—',
    tfbStats: 'Voli, salti, velocità',
    wooStats: 'Salti (big air), niente tempo di volo',
    wsStats: 'Tempo di volo, ogni strambata, alpha',
    surfrStats: 'Velocità, classifiche',
    hoolanStats: 'Salti, transizioni',
    garminStats: 'Nessun profilo wingfoil',
    windOnly: 'Vento',
  },
  verdictTitle: 'In breve',
  verdict:
    'TheFoilBuddy è l’unica app gratuita che copre insieme telefono, Apple Watch, Wear OS e Garmin, con statistiche di volo e un coach IA che analizza ogni sessione. Se cerchi soprattutto big air e una scena mondiale, WOO resta il riferimento; per l’analisi delle strambate più dettagliata, Waterspeed nei piani a pagamento.',
  appsTitle: 'App per app',
  apps: [
    { name: 'TheFoilBuddy', body: 'Tutto gratis: registrazione da telefono o orologio (Garmin, Apple Watch, Wear OS), rilevamento di voli e salti, coach IA che analizza la sessione, oltre 860 spot con vento, marea e webcam, classifiche per spot, video GoPro sincronizzato con la tua velocità. Più giovane e con una community più piccola di WOO.' },
    { name: 'WOO Sports', body: 'Il riferimento storico di kite e wing, completamente gratuito dalla v5.0 (novembre 2026). Forte nel big air, community mondiale, replay 3D, legami con le gare. Niente statistiche foil (tempo di volo, strambate) né app nativa Garmin o Wear OS.' },
    { name: 'Waterspeed', body: 'Molto completa su velocità e vela: tempo di volo configurabile, ogni strambata, alpha run, oltre 30 sport, tutti gli orologi. Le funzioni avanzate sono a pagamento (fino a 19,99 £/mese o 199 £/anno).' },
    { name: 'Surfr', body: 'Classifiche mondiali e locali, gare per spot, beacon di sicurezza. Gratis su telefono; Garmin richiede il piano Plus, Apple Watch e Wear OS il piano Pro.' },
    { name: 'Hoolan', body: '100% gratuita, salti su Garmin senza calibrazione e transizioni. Serve un orologio (Apple Watch o Garmin): niente registrazione con il solo telefono, niente Wear OS.' },
    { name: 'Garmin nativo', body: 'Garmin non ha un profilo wingfoil: si usa quello windsurf, senza rilevamento di voli né salti. Un’app Connect IQ (TheFoilBuddy, Hoolan, Waterspeed) colma la lacuna.' },
  ],
  otherTitle: 'Quando scegliere un’app diversa dalla nostra',
  other: [
    'Fai soprattutto big air e segui le gare: WOO.',
    'Vuoi analizzare ogni strambata e i tuoi alpha run, e pagare non è un problema: Waterspeed.',
    'Hai un Garmin e vuoi solo i tuoi salti, senza telefono: Hoolan fa benissimo il suo lavoro.',
  ],
  ctaTitle: 'Prova TheFoilBuddy, è gratis',
  ctaBody: 'iPhone, Android, Apple Watch, Wear OS e Garmin. Nessun abbonamento.',
  ctaButton: 'Scopri l’app',
  updated: 'Aggiornato il 26 dicembre 2026, in base alle informazioni pubbliche di ogni app.',
};

const de: Dict = {
  htmlLang: 'de',
  metaTitle: 'Beste Wingfoil-Apps 2026: ehrlicher Vergleich (WOO, Waterspeed, Surfr, Hoolan)',
  metaDescription:
    'Welche App für deine Wingfoil-Sessions 2026? Preis, Uhren (Garmin, Apple Watch, Wear OS), Foil-Statistiken und KI-Coach im Vergleich: TheFoilBuddy, WOO, Waterspeed, Surfr, Hoolan, Garmin.',
  kicker: 'Vergleich 2026',
  title: 'Die besten Wingfoil-Apps 2026',
  intro:
    'Sechs Möglichkeiten, deine Wing-, Surf-Foil- oder Parawing-Sessions aufzuzeichnen, verglichen nach dem, was zählt: Preis, Uhren, foil-spezifische Statistiken und was die App mit deinen Daten macht.',
  disclosure:
    'Transparenz: Dieser Vergleich stammt vom TheFoilBuddy-Team. Wir haben die öffentlichen Fakten jeder App übernommen, auch dort, wo andere besser sind als wir.',
  cols: ['Preis', 'Nur Handy', 'Apple Watch', 'Wear OS', 'Garmin', 'Foil-Statistiken', 'KI-Coach', 'Spots & Wind'],
  yes: 'Ja',
  no: 'Nein',
  paid: 'Kostenpflichtig',
  t: {
    free: 'Kostenlos',
    freemium: 'Kostenlos + Abos',
    wooPrice: 'Kostenlos seit 11/2026 (Sensor kostenpflichtig)',
    wsPrice: 'Kostenlos + Pro/Ultra (bis 19,99 £/Monat)',
    na: '—',
    tfbStats: 'Flüge, Sprünge, Speed',
    wooStats: 'Sprünge (Big Air), keine Flugzeit',
    wsStats: 'Flugzeit, jede Halse, Alpha',
    surfrStats: 'Speed, Ranglisten',
    hoolanStats: 'Sprünge, Manöver',
    garminStats: 'Kein Wingfoil-Profil',
    windOnly: 'Wind',
  },
  verdictTitle: 'Kurz gesagt',
  verdict:
    'TheFoilBuddy ist die einzige kostenlose App, die Handy, Apple Watch, Wear OS und Garmin zugleich abdeckt, mit Flugstatistiken und einem KI-Coach, der jede Session auswertet. Wenn du vor allem Big Air und die weltweite Szene willst, bleibt WOO die Referenz; für die genaueste Halsen-Analyse Waterspeed in den Bezahlstufen.',
  appsTitle: 'App für App',
  apps: [
    { name: 'TheFoilBuddy', body: 'Alles kostenlos: Aufzeichnung per Handy oder Uhr (Garmin, Apple Watch, Wear OS), Erkennung von Flügen und Sprüngen, KI-Coach, der die Session auswertet, über 860 Spots mit Wind, Gezeiten und Webcams, Ranglisten pro Spot, GoPro-Video synchron zu deiner Geschwindigkeit. Jünger und mit kleinerer Community als WOO.' },
    { name: 'WOO Sports', body: 'Die langjährige Referenz für Kite und Wing, seit v5.0 (November 2026) komplett kostenlos. Stark bei Big Air, weltweite Community, 3D-Replay, Verbindung zu Wettkämpfen. Keine Foil-Statistiken (Flugzeit, Halsen) und keine native Garmin- oder Wear-OS-App.' },
    { name: 'Waterspeed', body: 'Sehr umfassend bei Speed und Segeln: einstellbare Flugzeit, jede Halse, Alpha-Runs, über 30 Sportarten, alle Uhren. Erweiterte Funktionen kosten (bis 19,99 £/Monat oder 199 £/Jahr).' },
    { name: 'Surfr', body: 'Weltweite und lokale Ranglisten, Spot-Wettbewerbe, Sicherheits-Beacon. Kostenlos auf dem Handy; Garmin braucht die Plus-Stufe, Apple Watch und Wear OS die Pro-Stufe.' },
    { name: 'Hoolan', body: '100 % kostenlos, Sprünge auf Garmin ohne Kalibrierung und Manöver. Du brauchst eine Uhr (Apple Watch oder Garmin): keine Aufzeichnung nur mit dem Handy, kein Wear OS.' },
    { name: 'Garmin nativ', body: 'Garmin hat kein Wingfoil-Profil: Man nutzt das Windsurf-Profil, ohne Flug- oder Sprungerkennung. Eine Connect-IQ-App (TheFoilBuddy, Hoolan, Waterspeed) schließt die Lücke.' },
  ],
  otherTitle: 'Wann du eine andere App als unsere nehmen solltest',
  other: [
    'Du machst vor allem Big Air und verfolgst Wettkämpfe: WOO.',
    'Du willst jede Halse und deine Alpha-Runs analysieren und zahlst gern dafür: Waterspeed.',
    'Du hast eine Garmin und willst nur deine Sprünge, ohne Handy: Hoolan macht das sehr gut.',
  ],
  ctaTitle: 'Teste TheFoilBuddy, kostenlos',
  ctaBody: 'iPhone, Android, Apple Watch, Wear OS und Garmin. Kein Abo.',
  ctaButton: 'App entdecken',
  updated: 'Aktualisiert am 26. Dezember 2026, nach den öffentlichen Angaben der jeweiligen App.',
};

export const COMPARE: Record<CompareLang, Dict> = { fr, en, es, 'pt-BR': pt, it, de };
