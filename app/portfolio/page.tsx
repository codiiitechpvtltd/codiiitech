import type { Metadata } from 'next';
import { PortfolioPage } from '../../components/route-pages';

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Selected digital product and software work from CodiiiTech.',
  alternates: { canonical: '/portfolio' },
};

export default function Portfolio() {
  return <PortfolioPage />;
}
