import type { Metadata } from 'next';
import { SITE_CONFIG as site } from './site-config';

export function pageMetadata(path: string, title: string, description: string, image = '/og-image.jpg'): Metadata {
  const url = new URL(path, site.domain).href;
  const fullTitle = path === '/' ? title : `${title} | ${site.name}`;
  const images = [{ url: new URL(image, site.domain).href, alt: image === '/og-image.jpg' ? site.name : title }];
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'en_US', siteName: site.name, url, title: fullTitle, description, images },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images },
  };
}

export const person = {
  '@type': 'Person',
  '@id': `${site.domain}/#person`,
  name: site.name,
  jobTitle: site.title,
  url: site.domain,
  sameAs: [site.linkedin, site.telegram],
  homeLocation: { '@type': 'City', name: 'Kharkiv', containedInPlace: { '@type': 'Country', name: 'Ukraine' } },
  knowsAbout: ['React', 'Next.js', 'TypeScript', 'Node.js', 'React Native', 'Shopify'],
};

export function Schema({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
