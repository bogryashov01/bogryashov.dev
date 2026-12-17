import type { MetadataRoute } from 'next';
import { ALL_PROJECTS } from '@/lib/projects';
import { SITE_CONFIG } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/work', '/about', '/cv', '/contact', ...ALL_PROJECTS.map(p => `/work/${p.slug}`)];
  return paths.map(path => ({ url: new URL(path, SITE_CONFIG.domain).href }));
}
