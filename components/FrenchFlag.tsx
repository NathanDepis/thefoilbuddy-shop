/** Small vector French flag (no emoji: renders the same everywhere). */
export default function FrenchFlag({ className = 'w-[18px] h-3' }: { className?: string }) {
  return (
    <svg viewBox="0 0 3 2" className={`inline-block shrink-0 rounded-[2px] ring-1 ring-black/20 ${className}`} aria-hidden>
      <rect width="1" height="2" x="0" fill="#0055A4" />
      <rect width="1" height="2" x="1" fill="#FFFFFF" />
      <rect width="1" height="2" x="2" fill="#EF4135" />
    </svg>
  );
}

export function MadeInBayonne({ locale, className = '' }: { locale: 'fr' | 'en'; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <FrenchFlag />
      {locale === 'fr' ? 'Conçu et fabriqué en France, à Bayonne' : 'Designed and made in France, in Bayonne'}
    </span>
  );
}
