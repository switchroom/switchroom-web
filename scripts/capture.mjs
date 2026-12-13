// Renders the /shots capture gallery with headless Chromium and exports the
// final shot PNGs (3x DPR) plus the OG image (1200x630).
//
// Usage:
//   npm run build
//   npm i --no-save playwright && npx playwright install chromium
//   node scripts/capture.mjs [outDir]     # default: ./finals
//
// playwright is deliberately NOT a package.json dependency — it would bloat
// the Docker image build (`npm ci`). Install it ad hoc as above.

import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdirSync, copyFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.resolve(process.argv[2] ?? path.join(root, 'finals'));
mkdirSync(outDir, { recursive: true });

const PORT = 4173;
const server = spawn('python3', ['-m', 'http.server', String(PORT)], {
  cwd: path.join(root, 'dist'),
  stdio: 'ignore',
});
await new Promise((r) => setTimeout(r, 800));

const base = `http://127.0.0.1:${PORT}`;

// [selector on /shots, output file, options]
const shots = [
  ['#shot-01 .phone', 'shot-01-hero-dark.png'],
  ['#shot-01b .phone', 'shot-01b-hero-light.png'],
  ['#shot-02 .tg-card', 'shot-02-fleet-list.png'],
  ['#shot-03 .tg-card', 'shot-03-marko.png'],
  ['#shot-04 .tg-card', 'shot-04-progress-card.png'],
  ['#shot-05 .tg-body', 'shot-05-approval-card.png'],
  ['#shot-06 .tg-card', 'shot-06-rich-reply.png'],
  ['#shot-07 .tg-body', 'shot-07-quota.png'],
  ['#shot-08 .tg-card', 'shot-08-rich-showcase.png'],
  ['#shot-leash .leash-step:nth-child(1) .tg-card', 'shot-09-leash-ask.png'],
  ['#shot-leash .leash-step:nth-child(2) .tg-body', 'shot-10-leash-card.png'],
  ['#shot-leash .leash-step:nth-child(3) .tg-body', 'shot-11-leash-approved.png'],
  ['#shot-12 .tg-card', 'shot-12-og-inset.png'],
  ['#shot-13 .tg-card', 'shot-13-model-plans.png'],
  ['#shot-14 .sk', 'shot-14-slack.png'],
  ['#shot-15 .dk', 'shot-15-desktop.png'],
  ['#shot-16 .arch', 'shot-16-architecture.png'],
  ['#shot-17 .term', 'shot-17-own-box.png'],
  ['#shot-18 .term', 'shot-18-vault.png'],
  ['#shot-19 .ln', 'shot-19-linear-issue.png'],
];

const browser = await chromium.launch();
try {
  // --- shot exports at 3x DPR ---
  const ctx = await browser.newContext({
    viewport: { width: 1400, height: 2400 },
    deviceScaleFactor: 3,
    reducedMotion: 'reduce',
    colorScheme: 'dark',
  });
  const page = await ctx.newPage();
  await page.goto(`${base}/shots/`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  for (const [sel, file] of shots) {
    await page.locator(sel).screenshot({ path: path.join(outDir, file) });
    console.log('wrote', file);
  }
  await ctx.close();

  // Social art at native resolution
  const social = await browser.newPage({ viewport: { width: 1700, height: 800 } });
  await social.goto(`${base}/shots/`, { waitUntil: 'networkidle' });
  await social.evaluate(() => document.fonts.ready);
  for (const [id, file] of [
    ['og-canvas', 'og-image.png'],
    ['personal', 'linkedin-banner-personal.png'],
    ['company', 'linkedin-cover-company.png'],
  ]) {
    const dest = path.join(root, 'public', 'brand', file);
    // The gallery has fractional offsets. Round the origin to avoid an extra row.
    const { x, y, width, height } = await social.locator('#' + id).boundingBox();
    const clip = { x: Math.round(x), y: Math.round(y), width, height };
    await social.screenshot({ path: dest, clip, fullPage: true });
    if (id === 'og-canvas') {
      copyFileSync(dest, path.join(root, 'public', 'assets', 'og.png'));
      copyFileSync(dest, path.join(outDir, 'og.png'));
    }
  }
  await social.close();

  // --- whole-page render checks: 390px & 1280px, dark & light ---
  for (const scheme of ['dark', 'light']) {
    for (const width of [390, 1280]) {
      const c = await browser.newContext({
        viewport: { width, height: 900 },
        deviceScaleFactor: 2,
        reducedMotion: 'reduce',
        colorScheme: scheme,
      });
      const p = await c.newPage();
      await p.goto(`${base}/`, { waitUntil: 'networkidle' });
      await p.waitForTimeout(300);
      await p.screenshot({
        path: path.join(outDir, `page-${width}-${scheme}.png`),
        fullPage: true,
      });
      console.log(`wrote page-${width}-${scheme}.png`);
      await c.close();
    }
  }
} finally {
  await browser.close();
  server.kill();
}
console.log('done →', outDir);
