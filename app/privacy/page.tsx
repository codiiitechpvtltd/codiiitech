import type { Metadata } from 'next';
import { PrivacyPage } from '../../components/route-pages';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'Learn how CodiiiTech collects, uses and protects the information you share.',
  alternates: { canonical: '/privacy' },
};

export default function Privacy() {
  return <PrivacyPage />;
}
