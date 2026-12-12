import type { Metadata } from 'next';
import { ProjectsPage } from '../../components/route-pages';

export const metadata: Metadata = {
  title: 'Project access',
  robots: { index: false, follow: false },
  alternates: { canonical: '/projects' },
};

export default function Projects() {
  return <ProjectsPage />;
}
