import CompareApps, { compareMetadata } from '@/components/CompareApps';

export const metadata = compareMetadata('it');

export default function Page() {
  return <CompareApps lang="it" />;
}
