import Head from 'next/head';
import { useRouter } from 'next/router';
import { siteConfig } from 'src/configs/site.config';

type Props = {
  // Becomes "Title | Name". Without one, the page gets the site's own title (siteConfig.title), as the home page should.
  title?: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
  type?: 'website' | 'article' | 'profile';
};

// The default image (siteConfig.ogImage) is expected at 1200x630, the size link previews (LinkedIn, Slack, X) are
// drawn at. Sending the size lets them show it on the first share instead of fetching it first.
const DEFAULT_IMAGE_SIZE = { width: '1200', height: '630' };

const toAbsoluteUrl = (path: string) => new URL(path, siteConfig.url).toString();

// Every tag has a `key`, so a page's <Seo> replaces the defaults from _app instead of duplicating them.
export function Seo({ title, description = siteConfig.description, image = siteConfig.ogImage, noIndex, type }: Props) {
  const { asPath } = useRouter();

  const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title;
  const canonical = toAbsoluteUrl(asPath.split(/[?#]/)[0] ?? '/');
  const imageUrl = image ? toAbsoluteUrl(image) : undefined;
  const isDefaultImage = image === siteConfig.ogImage;
  const author = siteConfig.author.name;
  const [firstName, ...lastNames] = author.split(' ');

  return (
    <Head>
      <title key="title">{fullTitle}</title>
      <meta key="description" name="description" content={description} />
      <link key="canonical" rel="canonical" href={canonical} />
      {author && <meta key="author" name="author" content={author} />}
      {/* max-image-preview:large lets Google show the preview image big in results and Discover, not as a thumbnail. */}
      <meta
        key="robots"
        name="robots"
        content={noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1'}
      />

      <meta key="og:site_name" property="og:site_name" content={siteConfig.name} />
      <meta key="og:locale" property="og:locale" content={siteConfig.ogLocale} />
      <meta key="og:title" property="og:title" content={fullTitle} />
      <meta key="og:description" property="og:description" content={description} />
      <meta key="og:url" property="og:url" content={canonical} />
      <meta key="og:type" property="og:type" content={type ?? 'website'} />
      {imageUrl && <meta key="og:image" property="og:image" content={imageUrl} />}
      {imageUrl && isDefaultImage && (
        <>
          <meta key="og:image:width" property="og:image:width" content={DEFAULT_IMAGE_SIZE.width} />
          <meta key="og:image:height" property="og:image:height" content={DEFAULT_IMAGE_SIZE.height} />
          <meta key="og:image:type" property="og:image:type" content="image/png" />
          {siteConfig.ogImageAlt && <meta key="og:image:alt" property="og:image:alt" content={siteConfig.ogImageAlt} />}
        </>
      )}
      {/* A profile page also says whose it is, which LinkedIn and Facebook show with the preview. */}
      {type === 'profile' && author && (
        <>
          <meta key="profile:first_name" property="profile:first_name" content={firstName} />
          <meta key="profile:last_name" property="profile:last_name" content={lastNames.join(' ')} />
        </>
      )}

      <meta key="twitter:card" name="twitter:card" content={imageUrl ? 'summary_large_image' : 'summary'} />
      <meta key="twitter:title" name="twitter:title" content={fullTitle} />
      <meta key="twitter:description" name="twitter:description" content={description} />
      {imageUrl && <meta key="twitter:image" name="twitter:image" content={imageUrl} />}
      {imageUrl && isDefaultImage && siteConfig.ogImageAlt && (
        <meta key="twitter:image:alt" name="twitter:image:alt" content={siteConfig.ogImageAlt} />
      )}
    </Head>
  );
}
