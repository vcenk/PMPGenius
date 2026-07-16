// Regenerates branded mobile PNG assets from the vector brand sources under
// brand/mobile. Run with `corepack pnpm assets:mobile`. Deterministic: edit the
// SVG source, rerun, and commit the resulting PNGs. Do not hand-edit the PNGs.
import { Resvg } from '@resvg/resvg-js';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const jobs = [
  {
    src: 'brand/mobile/icon.svg',
    out: 'apps/mobile/assets/images/icon.png',
    width: 1024,
  },
  {
    src: 'brand/mobile/adaptive-foreground.svg',
    out: 'apps/mobile/assets/images/android-icon-foreground.png',
    width: 1024,
  },
  {
    src: 'brand/mobile/adaptive-background.svg',
    out: 'apps/mobile/assets/images/android-icon-background.png',
    width: 1024,
  },
  {
    src: 'brand/mobile/monochrome.svg',
    out: 'apps/mobile/assets/images/android-icon-monochrome.png',
    width: 1024,
  },
  {
    src: 'brand/mobile/splash.svg',
    out: 'apps/mobile/assets/images/splash-icon.png',
    width: 1024,
  },
  {
    src: 'brand/pmpgenius-mark.svg',
    out: 'apps/mobile/assets/images/favicon.png',
    width: 96,
  },
];

for (const job of jobs) {
  const svg = readFileSync(resolve(root, job.src));
  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: job.width },
    background: 'rgba(0,0,0,0)',
  });
  writeFileSync(resolve(root, job.out), resvg.render().asPng());
  console.log(`wrote ${job.out} @ ${job.width}px`);
}
