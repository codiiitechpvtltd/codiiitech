import type { Metadata } from 'next';
import { NoAccessPage } from '../../components/route-pages';

export const metadata: Metadata = {
  title: 'Access restricted',
  robots: { index: false, follow: false },
  alternates: { canonical: '/no-access' },
};

export default function NoAccess() {
  return <NoAccessPage />;
}
