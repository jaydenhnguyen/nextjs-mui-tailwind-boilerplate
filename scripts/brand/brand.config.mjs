// Everything `npm run brand` puts into the link preview image and the icons. Keep it in step with siteConfig
// (src/configs/site.config.ts) and the theme (src/theme/core/_config.ts); the defaults match both as shipped.
//
// To change the look, not just the words, edit the templates (og-image.html, icon.html) or add your own: any HTML file
// in this folder can be a template. It gets this config as `window.BRAND` from brand.js, which also fills every
// `[data-brand="<key>"]` element with that text and sets the colors and fonts below as CSS variables.
const brandConfig = {
  // Text, read by [data-brand="name"] and so on. Add your own keys; an empty value hides its element.
  text: {
    name: 'NextJS Boilerplate',
    // The letters on the icon.
    initials: 'NB',
    description: 'A Next.js + MUI + Tailwind starter.',
    // Shown on the preview; usually the domain without https://.
    url: 'example.com',
  },

  // CSS variables: `--brand-background`, `--brand-accent`, ... Any key you add becomes a variable too.
  colors: {
    background: '#141A21',
    text: '#FFFFFF',
    muted: '#919EAB',
    accent: '#315EFB',
    accentSoft: '#95ACFD',
    onAccent: '#FFFFFF',
  },

  // Google Fonts (loaded by brand.js) as `--brand-font-sans`, `--brand-font-mono`, ... Each value is a Google Fonts
  // spec: 'Family' for the regular weight, 'Family:wght@400;700' for exact weights, 'Family:wght@100..900' for a
  // variable font. Leave it empty to use only what the template's CSS falls back to.
  fonts: {
    sans: 'Geist:wght@100..900',
    mono: 'Geist Mono:wght@100..900',
  },

  // An optional picture for the preview (a photo, a product shot), relative to the repo root; templates read it as
  // `[data-brand-image]`. Leave it empty for none.
  image: '',

  // What gets rendered into public/. Add, remove or resize freely; `npm run brand -- --only og.png` renders one.
  //   template  an HTML file in scripts/brand
  //   size      [width, height] in px, or one number for a square
  //   options   passed to the template (icon.html reads `pad`, the margin in % for maskable icons, and `scale`, the
  //             size of the mark relative to the icon)
  outputs: [
    // Link previews: 1200x630 is what LinkedIn, Slack and X draw them at.
    { out: 'og.png', template: 'og-image.html', size: [1200, 630] },
    // Browser tabs. The mark is drawn bigger here, or it'd be a few pixels tall.
    { out: 'favicon-32.png', template: 'icon.html', size: 32, options: { scale: 0.5 } },
    // iOS home screen; iOS rounds the corners itself.
    { out: 'apple-touch-icon.png', template: 'icon.html', size: 180 },
    { out: 'icon-192.png', template: 'icon.html', size: 192 },
    { out: 'icon-512.png', template: 'icon.html', size: 512 },
    // Android crops maskable icons to its own shape, so the mark keeps to the middle 80%.
    { out: 'icon-maskable-512.png', template: 'icon.html', size: 512, options: { pad: 12 } },
  ],
};

export default brandConfig;
