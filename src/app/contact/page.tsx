import { pageMetadata, Schema, person } from '@/lib/seo';
import ContactView from '@/components/sections/contact/ContactView';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata = pageMetadata(
  '/contact',
  'Contact for Projects and Roles',
  'Contact Volodymyr Bogryashov about a Shopify store, Next.js platform, mobile app or engineering role. Send a message or reach out by email, LinkedIn or Telegram.',
);

export default function Page() {
  return (
    <main id="main-content">
      <Schema data={{ '@type': 'ContactPage', url: SITE_CONFIG.domain + '/contact', mainEntity: person }} />
      <ContactView />
    </main>
  );
}
