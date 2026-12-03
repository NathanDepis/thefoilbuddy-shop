import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { SHOP_META } from '@/lib/seo-meta';
import { isLocale as _isLocale } from '@/lib/i18n';
import { notFound } from 'next/navigation';
import { isLocale, t } from '@/lib/i18n';
import ShopHeader from '@/components/ShopHeader';
import HomeShopTop from '@/components/HomeShopTop';
import FeaturesGrid from '@/components/FeaturesGrid';
import Comparison from '@/components/Comparison';
import VideoTestimonials from '@/components/VideoTestimonials';
import Footer from '@/components/Footer';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!_isLocale(locale)) return {};
  return pageMetadata(locale, '/shop', SHOP_META[locale]);
}

export default async function ShopPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = t(locale);

  return (
    <main className="min-h-screen bg-[#091E2C] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <ShopHeader locale={locale} />

        <HomeShopTop locale={locale} heading={{ title: d.shop.title, subtitle: d.shop.subtitle }} />

        <FeaturesGrid locale={locale} />

        <Comparison locale={locale} />

        <VideoTestimonials locale={locale} />

        <Footer locale={locale} />
      </div>
    </main>
  );
}
