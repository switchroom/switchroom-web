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
    const instrument = page.locator('.device');
    await instrument.scrollIntoViewIfNeeded();
    const top = await page.evaluate(() => window.scrollY);
    const box = await instrument.boundingBox();
    for (const [key, issue] of cases) {
      const button = page.locator('[data-key="' + key + '"]');
      await button.click();
      assert.equal(new URL(page.url()).hash, '');
      assert.equal(await page.evaluate(() => window.scrollY), top);
      assert.deepEqual(await instrument.boundingBox(), box);
      assert.equal(await button.getAttribute('aria-pressed'), 'true');
      assert.equal(await page.getByRole('heading', { level: 1 }).count(), 1);
      assert.equal(await page.locator('.readout').innerText(), (await button.getAttribute('data-role')).toUpperCase());
      assert.ok((await page.locator('.story.active').innerText()).includes(issue));
      assert.ok((await page.locator('.ticket:visible').innerText()).includes(issue));
    }
    await page.keyboard.press('Escape');
    assert.ok(await page.locator('.story:not([data-story]) h1').isVisible());
    await page.locator('[data-key=chart]').press('Enter');
    await page.locator('[data-key=chart]').press('Space');
    assert.ok(await page.locator('.story:not([data-story]) h1').isVisible());
    await page.locator('[data-key=code]').click();
    await page.locator('.story.active a.primary').click();
    assert.equal(new URL(page.url()).hash, '#proofs');
    await page.locator('.choices input:checked').press('ArrowRight');
    assert.ok((await page.locator('.ticket:visible').innerText()).includes('DOC-17'));
    assert.ok(await page.locator('.story[data-story=pen]').isVisible());
    await page.locator('.choices input:checked').press('ArrowRight');
    await page.locator('.ticket a[href="#desktop"]').click();
    assert.equal(new URL(page.url()).hash, '#desktop');
    await page.locator('.story.active .reset').click();
    assert.ok(await page.locator('.story:not([data-story]) h1').isVisible());
    const handoff = page.locator('.monitor button');
    for (const action of ['Take over', 'Hand back', 'Replay']) {
      assert.equal(await handoff.innerText(), action);
      await handoff.click();
      assert.equal(await page.locator('.bars').isVisible(), action !== 'Replay');
    }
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
