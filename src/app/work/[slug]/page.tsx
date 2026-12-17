import { pageMetadata, Schema, person } from '@/lib/seo';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import CaseStudyView from '@/components/sections/case-study/CaseStudyView';
import { ALL_PROJECTS, getProjectBySlug } from '@/lib/projects';
import { SITE_CONFIG } from '@/lib/site-config';

type Props = {
  params: Promise<{
    slug: string;
  }>;
};


export function generateStaticParams() {
  return ALL_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: 'Case Study Not Found' };
  }

  const title = `${project.title} — ${project.category}`;
  const description = project.searchDescription ?? project.summary;
  return pageMetadata(`/work/${slug}`, title, description, project.image);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main id="main-content">
      <Schema data={{
        '@type': 'CreativeWork', name: project.title, description: project.summary, author: person,
        url: SITE_CONFIG.domain + '/work/' + slug, image: SITE_CONFIG.domain + project.image,
        about: project.headline, keywords: project.tags,
      }} />
      <Schema data={{
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.domain },
          { '@type': 'ListItem', position: 2, name: 'Work', item: SITE_CONFIG.domain + '/work' },
          { '@type': 'ListItem', position: 3, name: project.title },
        ],
      }} />
      <CaseStudyView project={project} />
    </main>
  );
}
