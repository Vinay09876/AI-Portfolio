import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AppProvider } from '../context/AppContext';
import { Sidebar } from '../components/Sidebar';
import { RightSidebar } from '../components/RightSidebar';
import { SettingsModal } from '../components/SettingsModal';
import { ToastHost } from '../components/ToastHost';
import { MobileHeader } from '../components/MobileHeader';
import { AmbientBackground } from '../components/AmbientBackground';
import { getPortfolioSafe, SITE_URL } from '../lib/portfolio-server';

// Re-generate the static HTML at most once an hour (ISR)
export const revalidate = 3600;

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
});

const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  preload: false,
});

const NAME = 'Vinay Ippakayala';
const DEFAULT_TITLE = `${NAME} — Frontend Developer (React.js, Next.js, TypeScript)`;
const DESCRIPTION =
  "Portfolio of Vinay Ippakayala, a Mumbai-based Frontend Developer with 4+ years of experience building production React.js, Next.js and TypeScript applications. Chat with his AI agent to explore projects, experience and skills.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${NAME}`,
  },
  description: DESCRIPTION,
  applicationName: `${NAME} — AI Portfolio`,
  keywords: [
    'Vinay Ippakayala',
    'Frontend Developer',
    'React Developer',
    'Next.js Developer',
    'TypeScript',
    'JavaScript',
    'Redux Toolkit',
    'Frontend Developer Mumbai',
    'React.js Developer India',
    'AI Portfolio',
    'Portfolio',
  ],
  authors: [{ name: NAME, url: SITE_URL }],
  creator: NAME,
  publisher: NAME,
  category: 'technology',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: SITE_URL,
    siteName: `${NAME} — AI Portfolio`,
    title: DEFAULT_TITLE,
    description: DESCRIPTION,
    locale: 'en_IN',
    firstName: 'Vinay',
    lastName: 'Ippakayala',
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f3efe6' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0a09' },
  ],
};

// Applies the saved theme before first paint so there is no light/dark flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme')||'system';var d=t==='dark'||(t==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const portfolio = await getPortfolioSafe();
  const profile = portfolio?.profile;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: profile?.name || NAME,
        jobTitle: profile?.title || 'Frontend Developer',
        description: profile?.bio || DESCRIPTION,
        url: SITE_URL,
        image: profile?.avatar_url || undefined,
        address: {
          '@type': 'PostalAddress',
          addressLocality: profile?.location || 'Mumbai',
          addressCountry: 'IN',
        },
        sameAs: (profile?.social_links ?? []).map((l) => l.url).filter(Boolean),
        knowsAbout: (portfolio?.skills ?? []).flatMap((c) => c.items).slice(0, 30),
        alumniOf: (portfolio?.education ?? []).map((e) => ({
          '@type': 'CollegeOrUniversity',
          name: e.institution,
        })),
        worksFor: portfolio?.experience?.[0]
          ? { '@type': 'Organization', name: portfolio.experience[0].company }
          : undefined,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${NAME} — AI Portfolio`,
        description: DESCRIPTION,
        inLanguage: 'en',
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: DEFAULT_TITLE,
        mainEntity: { '@id': `${SITE_URL}/#person` },
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </head>
      <body className={`${bricolage.variable} ${instrument.variable} ${jetbrains.variable} font-sans`}>
        <AppProvider initialPortfolio={portfolio}>
          <div className="relative isolate flex h-dvh w-screen overflow-hidden bg-bg text-fg">
            <AmbientBackground />

            <Sidebar />

            <main id="main-content" className="relative flex h-full min-w-0 flex-1 flex-col">
              <MobileHeader />
              {children}
            </main>

            <RightSidebar />

            <SettingsModal />
            <ToastHost />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
