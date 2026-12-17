import type { Project } from '@/lib/projects';
import Gallery from './Gallery';
import Preview from './WebPreview';
import styles from './WebCase.module.scss';
import shared from './CaseStudyView.module.scss';

type Presentation = {
  platform: string;
  intro: string;
  location?: string;
  features: { heading: string; description: string }[];
};

const presentations: Record<string, Presentation> = {
  'dimple-amani': {
    platform: 'Shopify',
    location: 'London, UK',
    features: [
      {
        heading: 'Storefront',
        description: 'I built the Shopify homepage around two paths. Visitors can book a treatment or go straight to the shop from the opening section.',
      },
      {
        heading: 'Product catalog',
        description: 'The Shopify catalog shows photos, names and prices together so customers can compare products. They can filter the selection or change the sort order.',
      },
      {
        heading: 'Product page',
        description: 'The tea page pairs a photo gallery with the price, reviews and product details. Customers can inspect the packaging and read about the ingredients before choosing a tea.',
      },
    ],
    intro: 'I developed a Shopify store where customers can explore Ayurvedic treatments, book a ritual or shop for skincare.',
  },
  'kriva-mosaica': {
    platform: 'Next.js · Node.js · Firebase',
    location: 'Ukraine',
    features: [
      {
        heading: 'Storefront',
        description: 'I built the storefront in Next.js. The opening section shows finished mosaics inspired by Ukrainian cities and leads straight to the kits.',
      },
      {
        heading: 'Collections',
        description: 'I worked on the CMS data and reusable React components behind the catalog. Each collection groups kits by theme and shows examples of the finished pieces.',
      },
      {
        heading: 'Product page',
        description: 'I connected product pages and checkout to the backend APIs. Customers can inspect a kit, read what’s included and add it to their cart.',
      },
    ],
    intro: 'I built the storefront and backend for a Ukrainian brand of ceramic mosaic kits, from the product catalog to checkout.',
  },
  'miss-helena-brand': {
    platform: 'Next.js · Vercel',
    location: 'Dubai, UAE',
    features: [
      {
        heading: 'Spring collection',
        description: 'I built the storefront and backend in Next.js and deployed the store on Vercel. The homepage opens with the spring collection and a direct link to shop it.',
      },
      {
        heading: 'Product page',
        description: 'The Draped Lumière Set page pairs multiple views of the garment with color and size options, a size guide and availability.',
      },
      {
        heading: 'Brand story',
        description: 'The About page uses full-width photography to introduce the Dubai label and its approach to tailoring.',
      },
    ],
    intro: 'I built a custom online store for a Dubai fashion brand, from the collection pages to the backend and deployment.',
  },
  'nobody-audio': {
    location: 'Sydney, Australia',
    platform: 'Shopify',
    features: [
      {
        heading: 'Brand story',
        description: 'I’m rebuilding the store on Shopify. These screenshots show the current site, starting with the brand introduction and its focus on wireless audio.',
      },
      {
        heading: 'Shop',
        description: 'The current shop puts four models side by side. Customers can compare prices and narrow the range by features such as noise cancellation.',
      },
      {
        heading: 'Product page',
        description: 'The current product page brings the image gallery, color choices and purchase controls together. It’s a reference for the Shopify rebuild, which is still in progress.',
      },
    ],
    intro: 'I’m rebuilding the online store for a wireless earbuds brand on Shopify.',
  },
  'duke-horlogerie': {
    platform: 'Vue',
    location: 'Luxembourg',
    features: [
      {
        heading: 'Homepage',
        description: 'I contributed to the Vue frontend for the watchmaker’s public site. The homepage introduces the watch with a close-up and a short statement about the brand.',
      },
      {
        heading: 'Collection',
        description: 'I helped structure the path from the homepage to the collection. A full-width view of the case introduces the design before visitors explore individual watches.',
      },
      {
        heading: 'Manufacture',
        description: 'I worked on navigation between the collection and the brand’s editorial pages. The manufacture page shows the people and processes behind the watches.',
      },
    ],
    intro: 'I worked on the frontend for a Luxembourg watchmaker, helping visitors explore a limited collection and the story behind it.',
  },
};

export default function WebCase({ project, images }: { project: Project; images: string[] }) {
  const { slug, title, url, review } = project;
  const { platform, features, intro, location } = presentations[slug] ?? {
    platform: project.tags.join(' · '), features: [], intro: project.headline,
  };
  const inProgress = project.tags.includes('In progress');

  return (
    <div className={styles.web} data-project={slug}>
      <header className={styles.hero}>
        <div>
          <h1>{title}<span>.</span></h1>
          <p>{intro}</p>
          {url && <a href={url} target="_blank" rel="noreferrer">{project.urlLabel ?? 'Visit live site'} ↗</a>}
        </div>
        <Preview images={images} title={title} labels={features.map(feature => feature.heading)} />
      </header>
      <dl className={styles.facts}>
        <div><dt>Role</dt><dd>{project.role}</dd></div>
        <div><dt>Technology</dt><dd>{platform}</dd></div>
        <div><dt>Year</dt><dd>{project.year}</dd></div>
        {location ? <div><dt>Client location</dt><dd>{location}</dd></div> :
          <div><dt>Status</dt><dd>{inProgress ? 'In progress' : project.category}</dd></div>}
      </dl>
      <section className={styles.build}>
        <h2>{inProgress ? 'What I’m building' : slug === 'duke-horlogerie' ? 'My contribution' : 'What I built'}<span>.</span></h2>
        <Gallery title={title} images={images} features={features.length ? features : undefined} />
      </section>
      {review && (
        <figure className={shared.review}>
          <blockquote>“{review.quote}”</blockquote>
          <figcaption>{review.author}</figcaption>
        </figure>
      )}
    </div>
  );
}
