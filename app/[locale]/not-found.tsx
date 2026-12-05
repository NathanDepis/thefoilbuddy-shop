import Link from 'next/link';

/** Bilingual 404 (the locale is not known here). */
export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#091E2C] text-white flex items-center justify-center px-6">
      <div className="max-w-md text-center">
        <p className="text-6xl font-bold text-[#9ED63A]">404</p>
        <h1 className="mt-4 text-2xl font-bold">Page introuvable · Page not found</h1>
        <p className="mt-3 text-white/70">
          Cette page n’existe pas ou a été déplacée. · This page doesn’t exist or has moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/fr/shop" className="rounded-full bg-[#9ED63A] px-6 py-3 font-bold text-[#0B3C5D]">Boutique</Link>
          <Link href="/shop" className="rounded-full border border-white/25 px-6 py-3 font-semibold">Shop</Link>
          <Link href="/fr" className="rounded-full border border-white/25 px-6 py-3 font-semibold">Accueil · Home</Link>
        </div>
      </div>
    </main>
  );
}
