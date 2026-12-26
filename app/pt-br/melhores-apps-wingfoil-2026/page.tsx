import CompareApps, { compareMetadata } from '@/components/CompareApps';

export const metadata = compareMetadata('pt-BR');

export default function Page() {
  return <CompareApps lang="pt-BR" />;
}
