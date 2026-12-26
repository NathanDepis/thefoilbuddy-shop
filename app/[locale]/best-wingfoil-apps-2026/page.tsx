import { notFound } from 'next/navigation';
import CompareApps, { compareMetadata } from '@/components/CompareApps';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return locale === 'en' ? compareMetadata('en') : {};
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== 'en') notFound();
  return <CompareApps lang="en" />;
}
