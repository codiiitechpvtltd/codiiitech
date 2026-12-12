import type { Metadata } from 'next';
import { AboutPage } from '../../components/route-pages';

export const metadata: Metadata = {
  title: 'About us',
  description: 'Meet CodiiiTech, a software studio building scalable, high-performance digital products.',
  alternates: { canonical: '/about' },
};

export default function About() {
  return <AboutPage />;
}
