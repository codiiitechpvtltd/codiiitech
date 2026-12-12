import type { Metadata } from 'next';
import { ServicesPage } from '../../components/route-pages';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Explore CodiiiTech software development, web, mobile, cloud and product design services.',
  alternates: { canonical: '/services' },
};

export default function Services() {
  return <ServicesPage />;
}
