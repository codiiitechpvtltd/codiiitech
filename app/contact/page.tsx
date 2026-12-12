import type { Metadata } from 'next';
import { ContactPage } from '../../components/route-pages';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Tell CodiiiTech about your project and start a conversation with our team.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return <ContactPage />;
}
