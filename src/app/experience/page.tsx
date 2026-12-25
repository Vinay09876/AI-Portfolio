import { pageMetadata } from '../../lib/seo';
import { ExperiencePage } from '../../components/ExperiencePage';

export const metadata = pageMetadata({
  path: '/experience',
  title: 'Experience',
  description: 'Professional experience of Vinay Ippakayala — Frontend Developer building enterprise SaaS with React.js, TypeScript and Redux Toolkit.',
});

export default function Experience() {
  return <ExperiencePage />;
}
