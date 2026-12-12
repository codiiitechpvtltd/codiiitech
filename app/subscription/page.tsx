import type { Metadata } from 'next';
import { SubscriptionPage } from '../../components/route-pages';

export const metadata: Metadata = {
  title: 'Portfolio access',
  description: 'Unlock access to CodiiiTech project showcases and case studies.',
  alternates: { canonical: '/subscription' },
};

export default function Subscription() {
  return <SubscriptionPage />;
}
