export const SITE_CONFIG = {
  name: 'Volodymyr Bogryashov',
  title: 'Senior Full-Stack Engineer',
  domain: 'https://bogryashov.dev',
  email: 'bogryashov.dev@gmail.com',
  telegram: 'https://t.me/bogryashovdev',
  telegramHandle: '@bogryashovdev',
  linkedin: 'https://www.linkedin.com/in/volodymyr-bogryashov/',
  description:
    'Senior full-stack engineer building Shopify stores, Next.js websites and platforms, and React Native apps, with AI integrations where they help.',
  cvPdf: '/Volodymyr_Bogryashov_CV.pdf',
};

export const NAV_ITEMS = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'CV', href: '/cv' },
  { label: 'Contact', href: '/contact' },
] as const;

export const SOCIAL_ITEMS = [
  { label: 'LinkedIn', href: SITE_CONFIG.linkedin },
  { label: 'Telegram', href: SITE_CONFIG.telegram },
] as const;

/** Stack taken from the CV — no invented items */
export const TECH_MATRIX = {
  frontend: ['React', 'Next.js (App Router)', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'SCSS', 'Material UI', 'Framer Motion', 'D3.js'],
  backend: ['Node.js', 'NestJS', 'Express', 'PostgreSQL', 'Prisma', 'Supabase', 'Firebase', 'GraphQL', 'Apollo Client', 'REST APIs', 'OAuth', 'JWT'],
  mobile: ['React Native (iOS & Android)', 'App Store releases', 'Mobile-first UX'],
  commerce: ['Shopify', 'WordPress'],
  ai: ['Grok (xAI API) integrations', 'AI concierge features', 'n8n workflow automation', 'AI-assisted development'],
  tools: ['Redux Toolkit', 'Zustand', 'React Query', 'Git', 'Vercel', 'Netlify', 'Figma', 'Postman', 'BrowserStack'],
} as const;

export const HOMEPAGE_FEATURED_SLUGS = ['bluebird-jets', 'dimple-amani', 'kriva-mosaica'] as const;
