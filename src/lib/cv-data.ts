export type CVJob = {
  title: string;
  company: string;
  period: string;
  items: string[];
};

export const CV_SUMMARY =
  'Senior full-stack engineer with 6+ years building and shipping web and mobile products: eCommerce stores, SaaS platforms and iOS/Android apps. Nearly three years as a Senior Software Engineer on a cybersecurity SaaS platform, building React and TypeScript architecture and real-time D3.js dashboards. Since 2026, delivering client products end to end: a private-aviation iPhone app on the App Store, Shopify and Next.js stores, and custom full-stack platforms. Hands-on with AI in production work: Grok integrations, an in-app AI concierge and n8n automations.';

export const CV_SKILLS: { label: string; value: string }[] = [
  { label: 'Frontend', value: 'React, Next.js (App Router), TypeScript, JavaScript, Tailwind CSS, SCSS, Material UI, Framer Motion, D3.js, Responsive Design' },
  { label: 'Backend & Data', value: 'Node.js, NestJS, Express, PostgreSQL, Prisma, Supabase, Firebase, GraphQL, Apollo Client, REST APIs, OAuth, JWT' },
  { label: 'Mobile', value: 'React Native (iOS & Android), App Store releases, mobile-first UX' },
  { label: 'eCommerce & CMS', value: 'Shopify, WordPress' },
  { label: 'AI & Automation', value: 'Grok (xAI API) integrations, AI concierge features, n8n workflow automation, AI-assisted development' },
  { label: 'State & Tools', value: 'Redux Toolkit, Zustand, React Query, Git, Vercel, Netlify, Figma, Postman, BrowserStack' },
];

export const CV_JOBS: CVJob[] = [
  {
    title: 'Full-Stack Developer',
    company: 'Uplift Aero Corp. · Aviation · Canada',
    period: '05/2026 – Present',
    items: [
      'Build and maintain WordPress websites for the company’s marketing clients.',
      'Build web applications using AI-assisted development workflows.',
      'Implemented AI integrations with Grok and added an AI concierge feature to an application.',
      'Built workflow automations with n8n.',
    ],
  },
  {
    title: 'Freelance Full-Stack Developer',
    company: 'Client projects',
    period: '02/2026 – Present',
    items: [
      'Bluebird Jets: built the iPhone app for a private aviation club (flight discovery, flight queues, trips, membership, in-app messaging), shipped to the App Store; Android version in progress.',
      'Dimple Amani: Shopify store for a London Ayurvedic beauty and wellness brand. Client review: “Superb technical skills, very reliable and always available.”',
      'Kriva Mosaica: full-stack eCommerce platform for a DIY ceramic mosaic brand, built with Next.js, Node.js and Firebase.',
      'Miss Helena Brand: custom full-stack store for a Dubai luxury fashion brand, built with Next.js and deployed on Vercel.',
    ],
  },
  {
    title: 'Senior Software Engineer',
    company: 'Jed Security · Cybersecurity SaaS · Israel',
    period: '05/2023 – 01/2026',
    items: [
      'Built and evolved the frontend architecture in React and TypeScript for a cybersecurity SaaS platform.',
      'Developed real-time dashboards with D3.js for large-scale security data visualization.',
      'Improved UI performance by optimizing GraphQL queries and introducing code splitting and lazy loading.',
      'Refactored a legacy codebase into a modular architecture.',
      'Worked with backend, design and product teams to ship customer-facing features.',
    ],
  },
  {
    title: 'Full-Stack Developer',
    company: 'Red Rocket Software · Poland · Web3 marketplace',
    period: '03/2022 – 11/2022',
    items: [
      'Sole senior frontend engineer on an NFT marketplace: architecture decisions, code reviews and technical oversight.',
      'Delivered a fixed-bid project on time and within budget, taking the product from prototype to stable release.',
      'Implemented smart contract integration, Web3 authentication and MetaMask/wallet connections.',
      'Optimized mobile-first UX for blockchain interactions and real-time marketplace features.',
    ],
  },
  {
    title: 'Full-Stack Developer',
    company: 'VP Software',
    period: '03/2020 – 03/2022',
    items: [
      'Designed and built eCommerce and SaaS systems with Node.js, PostgreSQL and REST APIs.',
      'Built an internal cross-platform React Native app for iOS and Android.',
      'Implemented OAuth and JWT authentication across multiple client products.',
      'Turned business requirements into technical solutions, working directly with stakeholders.',
    ],
  },
];

export const CV_EARLIER = 'Earlier experience (2018–2020): Frontend Developer & QA Engineer across eCommerce and education platforms.';
export const CV_EDUCATION = 'Master’s and Bachelor’s in Computer Engineering — NTU “Kharkiv Polytechnic Institute”';
