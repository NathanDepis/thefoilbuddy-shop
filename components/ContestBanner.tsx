import Link from 'next/link';
import { localeHref, type Locale } from '@/lib/i18n';

/** Giveaway banner, shown until the contest closes (14/12/2026 23:59 Paris). */
export const CONTEST_END = Date.parse('2026-12-14T23:59:59+01:00');

export default function ContestBanner({ locale }: { locale: Locale }) {
  if (Date.now() > CONTEST_END) return null;
  const fr = locale === 'fr';
  return (
    <Link
      href={localeHref(locale, '/jeu-concours')}
      className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-[#FFC937]/50 bg-[#FFC937]/10 px-4 py-3 text-sm text-white hover:bg-[#FFC937]/15 transition"
    >
      <span>
        <span className="font-bold text-[#FFC937]">{fr ? 'Jeu concours 5 → 14/12' : 'Giveaway Dec 5 → 14'}</span>
        <span className="text-white/85">
          {fr
            ? ' · Enregistre une session dans l’app et gagne un Double Torx + coupe-ligne ou 50 € de bon d’achat.'
            : ' · Record a session in the app and win a Double Torx + line cutter or a €50 voucher.'}
        </span>
      </span>
      <span className="shrink-0 font-semibold text-[#FFC937] underline-offset-4 hover:underline">{fr ? 'Règlement' : 'Rules'} →</span>
    </Link>
  );
}
