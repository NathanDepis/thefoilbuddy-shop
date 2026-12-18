import Link from 'next/link';
import Image from 'next/image';
import { getWixClient } from '@/lib/wix-server';
import { t, localeHref, type Locale } from '@/lib/i18n';
import LanguageSwitcher from './LanguageSwitcher';
import { CartBadge, CartToast } from './CartFeedback';

async function getCartCount(locale: Locale): Promise<number> {
  try {
    const { client, hasTokens } = await getWixClient(locale);
    if (!hasTokens) return 0;
    const cart = await client.currentCart.getCurrentCart();
    return (cart.lineItems ?? []).reduce(
      (sum, li) => sum + (li.quantity ?? 0),
      0,
    );
  } catch {
    return 0;
  }
}

export default async function ShopHeader({ locale }: { locale: Locale }) {
  const count = await getCartCount(locale);
  const d = t(locale);

  return (
    <header className="sticky top-0 z-40 -mx-4 sm:-mx-8 mb-10 border-b border-white/10 bg-[#091E2C]/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 sm:gap-4 px-4 sm:px-8 py-4">
        <div className="flex items-center gap-3 sm:gap-6 min-w-0 flex-shrink">
          <Link
            href={localeHref(locale, '/')}
            className="flex items-center gap-2 sm:gap-2.5 group shrink-0"
            aria-label="The Foil Buddy"
          >
            <Image
              src="/logo-icon.png"
              alt="The Foil Buddy"
              width={64}
              height={64}
              priority
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg object-cover shrink-0 group-hover:scale-105 transition"
            />
            <span className="hidden sm:inline text-2xl font-bold tracking-tight text-white group-hover:text-[#4DB8C7] transition">
              The Foil Buddy
            </span>
          </Link>
          <nav className="flex items-center gap-0 sm:gap-2 min-w-0">
            <Link
              href={localeHref(locale, '/shop')}
              className="rounded-full px-2 sm:px-3 py-1.5 text-sm text-white/75 hover:text-white hover:bg-white/5 transition"
            >
              {d.nav.shop}
            </Link>
            <Link
              href={localeHref(locale, '/app')}
              className="rounded-full px-2 sm:px-3 py-1.5 text-sm text-white/75 hover:text-white hover:bg-white/5 transition"
            >
              {d.nav.app}
            </Link>
            <Link
              href={localeHref(locale, '/ia')}
              className="hidden min-[350px]:block rounded-full px-2 sm:px-3 py-1.5 text-sm text-white/75 hover:text-white hover:bg-white/5 transition"
            >
              {d.nav.ai}
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher current={locale} />
          <CartBadge count={count} label={d.nav.cart} href={localeHref(locale, '/cart')} />
          <CartToast locale={locale} />
        </div>
      </div>
    </header>
  );
}
