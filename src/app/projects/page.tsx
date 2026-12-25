import { pageMetadata } from '../../lib/seo';
import { ProjectsPage } from '../../components/ProjectsPage';

export const metadata = pageMetadata({
  path: '/projects',
  title: 'Projects',
  description: 'Selected projects by Vinay Ippakayala — Next.js, React.js and TypeScript apps including AI tools, a job search platform and real-time web apps.',
});

export default function Projects() {
  return <ProjectsPage />;
}
