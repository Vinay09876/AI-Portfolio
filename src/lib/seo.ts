import type { Metadata } from 'next';

export const SITE_NAME = 'Vinay Ippakayala — AI Portfolio';
const OG_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Vinay Ippakayala — Frontend Developer · AI Portfolio',
};

/**
 * Complete per-page metadata. Next.js replaces (not merges) nested `openGraph`
 * and `twitter` objects, so every page must carry the full set.
 */
export function pageMetadata({
  path,
  title,
  description,
  index = true,
}: {
  path: string;
  /** Page title, or undefined to use the site default. */
  title?: string;
  description: string;
  index?: boolean;
}): Metadata {
  const fullTitle = title ? `${title} | Vinay Ippakayala` : 'Vinay Ippakayala — Frontend Developer (React.js, Next.js, TypeScript)';
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'profile',
      url: path,
      siteName: SITE_NAME,
      locale: 'en_IN',
      title: fullTitle,
      description,
      images: [OG_IMAGE],
      firstName: 'Vinay',
      lastName: 'Ippakayala',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
