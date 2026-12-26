import { NextRequest, NextResponse } from 'next/server';

const SUPPORTED = ['en', 'fr'] as const;
const COMPARE_ONLY = ['es', 'pt-br', 'it', 'de'];
const DEFAULT_LOCALE: (typeof SUPPORTED)[number] = 'en';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const firstSeg = pathname.split('/')[1];
  // Extra locales exist only for the SEO comparison pages (app/es, app/pt-br, app/it, app/de).
  if (SUPPORTED.includes(firstSeg as (typeof SUPPORTED)[number]) || COMPARE_ONLY.includes(firstSeg)) {
    return NextResponse.next();
  }

  // Rewrite every unprefixed path to /{DEFAULT_LOCALE}/...
  // Canonical URLs: /shop, /cart  → served by /en/shop, /en/cart internally.
  const url = req.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === '/' ? '' : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};
