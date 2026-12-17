// Renders the link preview image and the site icons into public/ with headless Chrome, from the HTML templates next to
// this file and the text, colors, fonts and outputs in brand.config.mjs. Run it after changing either:
//
//   npm run brand                                  everything in brand.config.mjs
//   npm run brand -- --only og.png,favicon-32.png  just these outputs
//   npm run brand -- --list                        what would be rendered
//
// Set CHROME_PATH if Chrome (or Edge, Chromium) isn't in the usual place.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import config from './brand.config.mjs';
import { downscale } from './downscale.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..', '..');
const publicDir = join(root, 'public');

const args = process.argv.slice(2);
const onlyIndex = args.indexOf('--only');
const only = onlyIndex >= 0 ? new Set((args[onlyIndex + 1] ?? '').split(',').filter(Boolean)) : undefined;

const outputs = config.outputs
  .map(({ size, ...output }) => {
    const [width, height] = Array.isArray(size) ? size : [size, size];
    return { ...output, width, height };
  })
  .filter((output) => !only || only.has(output.out));

if (only && outputs.length < only.size) {
  const known = new Set(config.outputs.map((output) => output.out));
  console.error(`Not in brand.config.mjs outputs: ${[...only].filter((out) => !known.has(out)).join(', ')}`);
  process.exit(1);
}

if (args.includes('--list')) {
  for (const { out, template, width, height } of outputs) console.log(`public/${out}  ${width}x${height}  ${template}`);
  process.exit(0);
}

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

const chrome = CHROME_CANDIDATES.find((path) => existsSync(path));
if (!chrome) {
  console.error('Chrome not found. Set CHROME_PATH to its executable.');
  process.exit(1);
}

const brand = {
  text: config.text ?? {},
  colors: config.colors ?? {},
  fonts: config.fonts ?? {},
  imageUrl: config.image ? pathToFileURL(join(root, config.image)).href : '',
};

const pageUrl = (template, options = {}) => {
  const file = join(here, template);
  if (!existsSync(file)) {
    console.error(`Template not found: scripts/brand/${template}`);
    process.exit(1);
  }
  return `${pathToFileURL(file).href}#${encodeURIComponent(JSON.stringify({ brand, options }))}`;
};

// Headless Chrome won't make a window narrower than about 500px (asked for 180px, it lays the page out wider and
// crops it), and it won't scale a render below half size. So anything smaller is rendered at a whole multiple of its
// size, at least 512px, and shrunk afterwards by averaging pixels, which keeps small icons crisp.
const MIN_WINDOW = 512;
const plan = ({ width, height }) => {
  const shrinkBy = Math.max(1, Math.ceil(MIN_WINDOW / Math.min(width, height)));
  return { windowWidth: width * shrinkBy, windowHeight: height * shrinkBy, shrinkBy };
};

mkdirSync(publicDir, { recursive: true });

for (const output of outputs) {
  const { out, template, options, width, height } = output;
  const { windowWidth, windowHeight, shrinkBy } = plan(output);
  const target = join(publicDir, out);
  const shot = shrinkBy > 1 ? join(tmpdir(), `brand-${out}`) : target;
  const result = spawnSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      // Templates load fonts from Google Fonts and images from disk; this gives them time to arrive.
      '--allow-file-access-from-files',
      '--virtual-time-budget=10000',
      `--window-size=${windowWidth},${windowHeight}`,
      `--screenshot=${shot}`,
      pageUrl(template, options),
    ],
    { stdio: 'pipe' },
  );
  if (result.status !== 0) {
    console.error(`Failed to render ${out}:\n${result.stderr}`);
    process.exit(1);
  }
  if (shrinkBy > 1) {
    downscale(shot, target, width, height);
    rmSync(shot);
  }
  console.log(`public/${out}  ${width}x${height}`);
}

console.log(
  "\nFirst render? Point siteConfig (src/configs/site.config.ts) at the files: ogImage '/og.png?v=1', favicon,\nappleTouchIcon and icons.\nBump ?v= whenever og.png changes; LinkedIn and Slack cache previews by URL for days.",
);
