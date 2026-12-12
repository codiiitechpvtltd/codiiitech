import type { Metadata } from 'next';
import { CareerPage } from '../../components/route-pages';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Explore career opportunities and connect with the CodiiiTech team.',
  alternates: { canonical: '/career' },
};

export default function Career() {
  return <CareerPage />;
}
