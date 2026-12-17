// Loaded by every template in this folder. render.mjs passes the config (brand.config.mjs) and the output's options in
// the URL hash; this fills the page from it before Chrome takes the screenshot. Opening a template straight in a
// browser shows it with whatever text the HTML already has.
(() => {
  let data = {};
  try {
    data = JSON.parse(decodeURIComponent(location.hash.slice(1)) || '{}');
  } catch {
    // No or broken hash: keep the HTML as written.
  }
  const brand = data.brand ?? {};
  const options = data.options ?? {};
  window.BRAND = brand;
  window.BRAND_OPTIONS = options;

  const root = document.documentElement.style;
  const kebab = (key) => key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
  for (const [key, value] of Object.entries(brand.colors ?? {})) root.setProperty(`--brand-${kebab(key)}`, value);
  for (const [key, value] of Object.entries(options)) root.setProperty(`--option-${kebab(key)}`, String(value));

  const families = Object.entries(brand.fonts ?? {}).filter(([, family]) => family);
  // A value is a Google Fonts spec, 'Family' or 'Family:wght@400;700'; the family name is the part before the colon.
  for (const [key, spec] of families) root.setProperty(`--brand-font-${kebab(key)}`, `'${spec.split(':')[0]}'`);
  if (families.length) {
    const query = families.map(([, spec]) => `family=${spec.replace(/ /g, '+')}`).join('&');
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?${query}&display=block`;
    document.head.append(link);
  }

  document.addEventListener('DOMContentLoaded', () => {
    for (const element of document.querySelectorAll('[data-brand]')) {
      const value = brand.text?.[element.dataset.brand];
      if (value === undefined) continue;
      if (value) element.textContent = value;
      else element.hidden = true;
    }
    for (const element of document.querySelectorAll('[data-brand-image]')) {
      if (brand.imageUrl) element.src = brand.imageUrl;
      else element.hidden = true;
    }
  });
})();
