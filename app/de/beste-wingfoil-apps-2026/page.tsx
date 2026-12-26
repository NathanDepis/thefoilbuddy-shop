import CompareApps, { compareMetadata } from '@/components/CompareApps';

export const metadata = compareMetadata('de');

export default function Page() {
  return <CompareApps lang="de" />;
}
