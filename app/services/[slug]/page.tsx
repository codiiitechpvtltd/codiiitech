import type { Metadata } from 'next';
import { ServiceDetailPage } from '../../../components/route-pages';

export function generateStaticParams() {
  return [
    { slug: 'software-development' },
    { slug: 'web-development' },
    { slug: 'application-development' },
    { slug: 'cloud-computing' },
    { slug: 'training-consulting' },
    { slug: 'bpo' },
    { slug: 'mobile-apps' },
    { slug: 'ui-ux-design' },
  ];
}

export async function generateMetadata({ params }: Readonly<{ params: Promise<{ slug: string }> }>): Promise<Metadata> {
  const { slug } = await params;
  const title = slug.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  return {
    title,
    description: `Learn more about CodiiiTech ${title.toLowerCase()} services.`,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServiceDetail({ params }: Readonly<{ params: Promise<{ slug: string }> }>) {
  const { slug } = await params;
  return <ServiceDetailPage slug={slug} />;
}
