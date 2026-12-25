import { pageMetadata } from '../../lib/seo';
import { FeedbackPage } from '../../components/FeedbackPage';

export const metadata = pageMetadata({
  path: '/feedback',
  title: 'Feedback',
  description: 'Share feedback on Vinay Ippakayala\'s AI portfolio assistant.',
  index: false,
});

export default function Feedback() {
  return <FeedbackPage />;
}
