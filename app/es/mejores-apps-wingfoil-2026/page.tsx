import CompareApps, { compareMetadata } from '@/components/CompareApps';

export const metadata = compareMetadata('es');

export default function Page() {
  return <CompareApps lang="es" />;
}
