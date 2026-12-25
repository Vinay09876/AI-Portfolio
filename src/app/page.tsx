import { pageMetadata } from '../lib/seo';
import { ChatArea } from '../components/ChatArea';

export const metadata = pageMetadata({
  path: '/',
  description: 'Chat with Vinay Ippakayala\'s AI agent — ask about his React.js and Next.js projects, frontend experience, skills and how to get in touch.',
});

export default function ChatPage() {
  return <ChatArea />;
}
