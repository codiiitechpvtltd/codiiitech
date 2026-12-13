
import type { Metadata } from 'next';
import { SiteShell } from '../components/site-shell';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://codiiitech.in'),

  title: {
    default: 'CodiiiTech — Digital products, thoughtfully built',
    template: '%s | CodiiiTech',
  },

  description:
    'CodiiiTech brings strategy, design and technology together to build digital products that move your business forward.',

  alternates: {
    canonical: '/',
  },

  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },

  openGraph: {
    type: 'website',
    url: 'https://codiiitech.in',
    siteName: 'CodiiiTech',
    title: 'CodiiiTech — Digital products, thoughtfully built',
    description: 'Strategy, design and technology for what comes next.',
    images: ['/logo.png'],
  },
};

// Google Organization Structured Data
const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'CodiiiTech',
  url: 'https://codiiitech.in/',
  logo: 'https://codiiitech.in/logo.png',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />

        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
