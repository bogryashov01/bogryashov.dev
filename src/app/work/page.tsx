import { ALL_PROJECTS } from '@/lib/projects';
import { pageMetadata, Schema, person } from '@/lib/seo';
import WorkArchive from '@/components/sections/work/WorkArchive';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata = pageMetadata(
  '/work',
  'Web, Shopify and Mobile Projects',
  'Explore full-stack projects by Volodymyr Bogryashov, from a private aviation iPhone app to Shopify stores and custom Next.js e-commerce platforms.',
);

export default function WorkPage() {
  return (
    <main id="main-content">
      <Schema data={{
        '@type': 'CollectionPage', url: SITE_CONFIG.domain + '/work', author: person,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: ALL_PROJECTS.map((project, i) => ({
            '@type': 'ListItem', position: i + 1, name: project.title, url: SITE_CONFIG.domain + '/work/' + project.slug,
          })),
        },
      }} />
      <WorkArchive />
    </main>
  );
}
