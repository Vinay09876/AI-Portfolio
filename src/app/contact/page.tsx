import { pageMetadata } from '../../lib/seo';
import { ContactPage } from '../../components/ContactPage';

export const metadata = pageMetadata({
  path: '/contact',
  title: 'Contact',
  description: 'Contact Vinay Ippakayala for frontend developer roles, freelance projects or collaborations.',
});

export default function Contact() {
  return <ContactPage />;
}
