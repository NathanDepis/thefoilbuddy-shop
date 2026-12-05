'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { addToCartInline } from '@/app/[locale]/shop/actions';
import { localeHref, type Locale } from '@/lib/i18n';

const EVT = 'tfb:cart-added';

/** Add to the Wix cart without leaving the page, refresh the header badge, show the toast. */
export function useAddToCart(locale: Locale) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const add = (productId: string, qty: number, options?: Record<string, string>) =>
    start(async () => {
      const r = await addToCartInline(productId, qty, options, locale);
      window.dispatchEvent(new CustomEvent(EVT, { detail: r }));
      router.refresh();
    });
  return { add, pending };
}

/** Header cart pill: live count, little bounce when it grows. */
export function CartBadge({ count, label, href }: { count: number; label: string; href: string }) {
  const [n, setN] = useState(count);
  const [bump, setBump] = useState(false);
  const prev = useRef(count);
  useEffect(() => {
    setN(count);
    if (count > prev.current) {
      setBump(true);
      const t = setTimeout(() => setBump(false), 600);
      prev.current = count;
      return () => clearTimeout(t);
    }
    prev.current = count;
  }, [count]);
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent).detail as { ok: boolean; count: number };
      if (d?.ok && d.count > prev.current) {
        setN(d.count);
        prev.current = d.count;
        setBump(true);
        setTimeout(() => setBump(false), 600);
      }
    };
    window.addEventListener(EVT, on);
    return () => window.removeEventListener(EVT, on);
  }, []);
  return (
    <Link
      href={href}
      aria-label={n > 0 ? `${label} (${n})` : label}
      className={`relative flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur px-3 sm:px-4 py-2 text-sm hover:bg-white/15 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4DB8C7] ${bump ? 'scale-110' : ''}`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
      <span className="hidden sm:inline">{label}</span>
      {n > 0 && (
        <span className={`inline-flex items-center justify-center min-w-[22px] h-[22px] px-1 rounded-full bg-[#9ED63A] text-[#091E2C] text-xs font-bold transition ${bump ? 'animate-bounce' : ''}`}>
          {n}
        </span>
      )}
    </Link>
  );
}

/** Bottom toast after an add: "Added to cart · View cart" (or an error). */
export function CartToast({ locale }: { locale: Locale }) {
  const [state, setState] = useState<null | { ok: boolean }>(null);
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const on = (e: Event) => {
      const d = (e as CustomEvent).detail as { ok: boolean };
      setState({ ok: Boolean(d?.ok) });
      clearTimeout(t);
      t = setTimeout(() => setState(null), 4500);
    };
    window.addEventListener(EVT, on);
    return () => {
      window.removeEventListener(EVT, on);
      clearTimeout(t);
    };
  }, []);
  if (!state) return null;
  const fr = locale === 'fr';
  return (
    <div role="status" aria-live="polite" className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 pointer-events-none">
      <div className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-white/15 bg-[#0B3C5D] px-4 py-3 text-sm text-white shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        {state.ok ? (
          <>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#9ED63A] text-[#0B3C5D] font-bold" aria-hidden>✓</span>
            <span>{fr ? 'Ajouté au panier' : 'Added to cart'}</span>
            <Link href={localeHref(locale, '/cart')} className="ml-1 rounded-full bg-[#9ED63A] px-3 py-1 font-semibold text-[#0B3C5D]">
              {fr ? 'Voir le panier' : 'View cart'}
            </Link>
          </>
        ) : (
          <span>{fr ? 'Oups, l’article n’a pas pu être ajouté. Réessaie.' : 'Sorry, the item could not be added. Please try again.'}</span>
        )}
      </div>
    </div>
  );
}

/** Small add button (home hero, cards) with pending state. */
export function QuickAddButton({ id, locale, label, compact }: { id: string; locale: Locale; label: string; compact?: boolean }) {
  const { add, pending } = useAddToCart(locale);
  return (
    <button
      type="button"
      onClick={() => add(id, 1)}
      disabled={pending}
      aria-busy={pending}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#9ED63A] text-[#0B3C5D] font-bold hover:shadow-[0_0_24px_rgba(158,214,58,0.4)] transition disabled:opacity-60 ${
        compact ? 'w-full px-3 py-2 text-sm' : 'px-6 py-3'
      }`}
    >
      {pending ? (locale === 'fr' ? 'Ajout…' : 'Adding…') : label}
    </button>
  );
}
