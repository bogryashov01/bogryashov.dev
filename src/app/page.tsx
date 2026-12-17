import { pageMetadata, Schema, person } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import ClientReview from '@/components/sections/home/ClientReview';
import ContactClose from '@/components/sections/home/ContactClose';
import IdentityHero from '@/components/sections/home/IdentityHero';
import Ownership from '@/components/sections/home/Ownership';
import SelectedWork from '@/components/sections/home/SelectedWork';

export const metadata = pageMetadata('/', `${SITE_CONFIG.name} — ${SITE_CONFIG.title}`, SITE_CONFIG.description);

export default function HomePage() {
  return (
    <main id="main-content">
      <Schema data={{ '@type': 'WebSite', name: SITE_CONFIG.name, url: SITE_CONFIG.domain, author: person }} />
      <IdentityHero />
      <SelectedWork />
      <ClientReview />
      <Ownership />
      <ContactClose />
    </main>
  );
}
