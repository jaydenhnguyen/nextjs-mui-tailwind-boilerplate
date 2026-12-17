import { env } from './env';

type SiteIcon = {
  src: string;
  sizes: string;
  type: string;
  // 'maskable': Android may crop it to its own shape, so its mark keeps to the middle.
  purpose?: 'any' | 'maskable';
};

type SocialLink = {
  label: string;
  href: string;
};

export const siteConfig = {
  name: 'NextJS Boilerplate',
  shortName: 'Boilerplate',
  // The home page's title in search results and link previews; other pages get "Title | name". Keep it under 60
  // characters so Google doesn't cut it.
  title: 'NextJS Boilerplate',
  description: 'A Next.js + MUI + Tailwind starter.',
  url: env.SITE_URL,
  locale: 'en',
  // For Open Graph, which wants language and region.
  ogLocale: 'en_US',
  // A 1200x630 image in public/ (`npm run brand` renders one from scripts/brand). Set this to e.g. '/og.png?v=1' and
  // bump ?v= whenever the image changes: LinkedIn and Slack keep showing the old preview for the same URL for days.
  ogImage: undefined as string | undefined,
  ogImageAlt: '',
  // Browser tab and iOS home-screen icons, as paths in public/ (`npm run brand` renders favicon-32.png and
  // apple-touch-icon.png). Without a favicon, the tab shows faviconEmoji.
  favicon: undefined as string | undefined,
  appleTouchIcon: undefined as string | undefined,
  faviconEmoji: '📦',
  // Install icons for the web manifest (Android, desktop installs), e.g. what `npm run brand` renders:
  // [
  //   { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
  //   { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
  //   { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  // ]
  icons: [] as SiteIcon[],
  author: {
    name: '',
    url: '',
  },
  contact: {
    email: '',
  },
  socials: [] as SocialLink[],
};
