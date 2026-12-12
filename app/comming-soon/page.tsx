import type { Metadata } from 'next';
import { ComingSoonPage } from '../../components/route-pages';

export const metadata: Metadata = {
  title: 'Coming soon',
  alternates: { canonical: '/comming-soon' },
};

export default function ComingSoon() {
  return <ComingSoonPage />;
}
