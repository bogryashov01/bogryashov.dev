import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  env: { NEXT_PUBLIC_VERCEL_BOTID: process.env.VERCEL === '1' ? '1' : '0' },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Content-Security-Policy', value: "base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'" },
        ],
      },
      {
        source: '/Volodymyr_Bogryashov_CV.pdf',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/en',
        destination: '/',
        permanent: true,
      },
      {
        source: '/en/work',
        destination: '/work',
        permanent: true,
      },
      {
        source: '/en/about',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/en/contact',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/uk',
        destination: '/',
        permanent: true,
      },
      {
        source: '/uk/work',
        destination: '/work',
        permanent: true,
      },
      {
        source: '/uk/about',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/uk/contact',
        destination: '/contact',
        permanent: true,
      },
    ];
  },
  typedRoutes: true,
};

export default nextConfig;
