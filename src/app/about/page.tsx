import { pageMetadata } from '../../lib/seo';
import { AboutPage } from '../../components/AboutPage';

export const metadata = pageMetadata({
  path: '/about',
  title: 'About',
  description: 'About Vinay Ippakayala — Mumbai-based Frontend Developer: technical skill matrix, education and career journey.',
});

export default function About() {
  return <AboutPage />;
}
