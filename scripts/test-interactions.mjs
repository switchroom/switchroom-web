// Use the optional Playwright install described in capture.mjs.
// Run against a production build served by npm run preview.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const origin = process.argv[2] ?? 'http://localhost:4321';
const browser = await chromium.launch();
try {
  for (const width of [320, 390, 768, 1024, 1440]) {
    const page = await browser.newPage({
      viewport: { width, height: 844 }, reducedMotion: 'reduce',
    });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(origin, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    assert.ok(await page.locator('.device img').evaluate(img => img.naturalWidth > 0));
    const cases = [['pen', 'DOC-17'], ['chart', 'OPS-08'], ['code', 'WEB-42']];
    for (const [key, issue] of cases) {
      await page.locator('[data-key="' + key + '"]').click();
      assert.equal(new URL(page.url()).hash, '#proofs');
      assert.ok((await page.locator('.ticket:visible').innerText()).includes(issue));
    }
    await page.locator('.choices input:checked').press('ArrowRight');
    assert.ok((await page.locator('.ticket:visible').innerText()).includes('DOC-17'));
    if (await page.locator('.mobile').isVisible()) {
      await page.locator('.mobile summary').click();
      await page.keyboard.press('Escape');
      assert.ok(!await page.locator('.mobile nav').isVisible());
      await page.locator('.mobile summary').click();
      await page.locator('.mobile a[href="#how"]').click();
      assert.equal(new URL(page.url()).hash, '#how');
      assert.ok(!await page.locator('.mobile nav').isVisible());
    }
    await page.locator('a.primary[href="#start"]').click();
    await page.locator('.snippet summary').click();
    assert.ok(await page.locator('.snippet pre').isVisible());
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    assert.deepEqual(errors, []);
    await page.close();
  }
  console.log('Switchboard, keyboard, navigation and setup checks passed.');
} finally {
  await browser.close();
}
