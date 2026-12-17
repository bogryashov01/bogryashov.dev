export type ProjectCategory = 'Mobile App' | 'Shopify Store' | 'E-commerce';

export type ProjectReview = {
  quote: string;
  author: string;
};

export type Project = {
  slug: string;
  title: string;
  headline: string;
  url?: string;
  urlLabel?: string;
  category: ProjectCategory;
  featured: boolean;
  order: number;
  year: string;
  role: string;
  summary: string;
  searchDescription?: string;
  tags: string[];
  image: string;
  images?: string[];
  brief: string;
  solutionTitle: string;
  solution: string;
  review?: ProjectReview;
  /** Only when backed by a real, verifiable fact */
  businessOutcome?: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: 'bluebird-jets',
    title: 'Bluebird Jets',
    headline: 'iPhone app for a private aviation club',
    url: 'https://apps.apple.com/us/app/bluebird-jets/id6824955530',
    urlLabel: 'View on the App Store',
    category: 'Mobile App',
    featured: true,
    order: 1,
    year: '2026',
    role: 'Built the iPhone app',
    searchDescription: 'Explore Bluebird Jets, a React Native iPhone app for private aviation with flight discovery, queues, member messaging and an AI concierge.',
    summary:
      'A member app for a private aviation club, published on the App Store. Members discover flights, join flight queues, manage trips and membership, and message each other inside the app.',
    tags: ['React Native', 'iOS', 'App Store', 'AI concierge'],
    image: '/images/bluebird/main.jpg',
    images: ['/images/bluebird/main.jpg', '/images/bluebird/bluebird-2.jpg'],
    brief: "Club members needed a way to find private flights, join a queue and keep track of trips without losing touch with other members. The club also needed the app published on the App Store.",
    solutionTitle: "Finding a flight and joining the queue",
    solution: "I built the iPhone app in React Native. Members can browse a list or map, join a flight queue and check their position. I also added trip and membership management, member messaging and an AI concierge. I took the app through App Store review and release. The Android version is in progress.",
  },
  {
    slug: 'dimple-amani',
    title: 'Dimple Amani',
    headline: 'Shopify store for a London Ayurvedic beauty and wellness brand',
    url: 'https://dimple-amani.com/',
    category: 'Shopify Store',
    featured: true,
    order: 2,
    year: '2026',
    role: 'Shopify development',
    searchDescription: 'See how the Dimple Amani Shopify store brings Ayurvedic treatments, skincare and ritual products together for a London wellness brand.',
    summary:
      'A live Shopify store for a London beauty and wellness brand selling Ayurvedic-inspired treatments, skincare and ritual products.',
    tags: ['Shopify'],
    image: '/images/dimple/main.jpg',
    images: ['/images/dimple/storefront.jpg', '/images/dimple/catalog.jpg', '/images/dimple/tea.jpg'],
    brief: "The London wellness brand needed a single store for two different kinds of purchases. Customers come for Ayurvedic treatments as well as skincare and products for their daily rituals.",
    solutionTitle: "Treatments and products in one store",
    solution: "I developed the Shopify storefront for Dimple Amani, bringing the treatment offering and product catalog together. The store is live.",
    review: {
      quote: 'Superb technical skills, very reliable and always available.',
      author: 'Jay Chaw, Lumavera · Dimple Amani',
    },
  },
  {
    slug: 'kriva-mosaica',
    title: 'Kriva Mosaica',
    headline: 'Full-stack e-commerce platform for DIY mosaic kits',
    url: 'https://www.kriva-mosaica.com/',
    category: 'E-commerce',
    featured: true,
    order: 3,
    year: '2026',
    role: 'Full-stack developer',
    searchDescription: 'Explore the Kriva Mosaica store for Ukrainian ceramic mosaic kits, with a Next.js catalog, Node.js backend and Firebase integration.',
    summary:
      'A full-stack e-commerce platform for a Ukrainian brand of DIY ceramic mosaic kits, inspired by Ukrainian culture and cities.',
    tags: ['Next.js', 'Node.js', 'Firebase', 'E-commerce'],
    image: '/images/kriva.jpg',
    images: ['/images/kriva-storefront.jpg', '/images/kriva-categories.jpg', '/images/kriva-product.jpg'],
    brief: "Kriva Mosaica makes ceramic mosaic kits inspired by Ukrainian cities and culture. The store needed to show what customers could make and give them a clear path from choosing a kit to checkout.",
    solutionTitle: "From catalog to checkout",
    solution: "I built the storefront in Next.js and the backend in Node.js. I worked on the catalog data and CMS logic, created reusable React components and connected the product pages and checkout to the backend APIs.",
  },
  {
    slug: 'miss-helena-brand',
    title: 'Miss Helena Brand',
    headline: 'Custom full-stack store for a Dubai luxury fashion brand',
    category: 'E-commerce',
    featured: true,
    order: 4,
    year: '2026',
    role: 'Full-stack developer',
    searchDescription: 'See the custom Next.js store for Miss Helena Brand, a Dubai fashion label. Explore the spring collection, product details and brand story.',
    summary: 'A custom full-stack online store for a luxury fashion brand from Dubai, built with Next.js and deployed on Vercel.',
    tags: ['Next.js', 'Full-stack', 'Vercel', 'E-commerce'],
    url: 'https://miss-helena-brand.com/en',
    image: '/images/helena/spring.jpg',
    images: ['/images/helena/spring.jpg', '/images/helena/lumiere.jpg', '/images/helena/about.jpg'],
    brief: "The Dubai fashion brand wanted a custom online store with a storefront and backend built together. The design needed to reflect the collection without relying on a ready-made theme.",
    solutionTitle: "A custom fashion storefront",
    solution: "I built the full-stack store with Next.js, covering both the customer-facing experience and the backend. I deployed the application on Vercel.",
  },
  {
    slug: 'nobody-audio',
    title: 'Nobody Audio',
    headline: 'Rebuilding the online store of a wireless earbuds brand on Shopify',
    category: 'Shopify Store',
    featured: true,
    order: 5,
    year: '2026',
    role: 'Shopify rebuild (in progress)',
    searchDescription: 'A look at the ongoing Shopify rebuild for Nobody Audio, an Australian earbuds brand, with the current catalog and VP1 product page.',
    summary:
      'An audio brand selling true-wireless earbuds, also available through major retailers. Its current site is being rebuilt as a new Shopify store.',
    tags: ['Shopify', 'In progress'],
    url: 'https://nobodyaudio.com/',
    urlLabel: 'View current site',
    image: '/images/nobody/brand.jpg',
    images: ['/images/nobody/brand.jpg', '/images/nobody/catalog.jpg', '/images/nobody/vp1.jpg'],
    brief: "Nobody Audio sells wireless earbuds through its website and major retailers. The brief is to move the existing site to Shopify while keeping the range of earbuds at the center of the store.",
    solutionTitle: "The Shopify rebuild",
    solution: "I’m rebuilding the storefront on Shopify. The migration is still in progress.",
  },
  {
    slug: 'duke-horlogerie',
    title: 'Duke Horlogerie',
    headline: 'Luxury watch brand website with product storytelling and premium presentation',
    url: 'https://dukehorlogerie.com/',
    category: 'E-commerce',
    featured: false,
    order: 6,
    year: '2025',
    role: 'Frontend contribution',
    searchDescription: 'Explore my Vue frontend work for Duke Horlogerie, from watch collection navigation to the story of a Luxembourg watchmaker.',
    summary:
      'Worked on the public-facing website for a Luxembourg-based haute horlogerie brand, focused on premium product presentation, brand storytelling, and a structured browsing experience across collection, brand, identity, manufacture, newsroom, and contact flows.',
    tags: ['Vue', 'Frontend', 'Luxury E-commerce', 'Brand Website'],
    image: '/images/duke/duke.jpg',
    images: ['/images/duke/home.jpg', '/images/duke/collection.jpg', '/images/duke/manufacture.jpg'],
    brief: "The Luxembourg watchmaker was preparing a limited pre-series collection. Visitors needed to explore the watches, discover how they are made and learn about the brand.",
    solutionTitle: "Exploring the collection",
    solution: "I contributed to the Vue frontend and helped structure navigation between the collection, brand story, manufacturing pages, newsroom and contact section. My focus was the presentation of the watches and how visitors move between these pages.",
  },
];


export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured).sort((a, b) => a.order - b.order);

export const ALL_PROJECTS = [...PROJECTS].sort((a, b) => a.order - b.order);

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getHomepageProjects(slugs: readonly string[]) {
  return slugs
    .map((slug) => getProjectBySlug(slug))
    .filter((project): project is Project => Boolean(project));
}
