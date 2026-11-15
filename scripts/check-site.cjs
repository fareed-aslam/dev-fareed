const { chromium } = require('@playwright/test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const artifacts = path.join(__dirname, '../.test-artifacts');
const baseURL = process.argv[2] || 'http://localhost:3000';
fs.mkdirSync(artifacts, { recursive: true });

async function check() {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  await page.locator('.s-ascii-portrait').evaluate(image => image.decode());
  assert.equal(await page.locator('.s-portrait-art *').count(), 1);
  await page.screenshot({ path: path.join(artifacts, 'studio-desktop.png'), fullPage: true });
  await page.getByRole('button', { name: "Let's talk", exact: true }).click();
  const contact = page.locator('.s-contact-dialog');
  assert.equal(await contact.evaluate(e => e.open), true);
  assert.equal(await contact.getByRole('link', { name: /WhatsApp/ }).getAttribute('href'), 'https://wa.me/923043010264');
  assert.equal(await contact.getByRole('link', { name: /Email/ }).getAttribute('href'), 'mailto:mfareedmughalinfo@gmail.com');
  await page.keyboard.press('Escape');
  assert.equal(await contact.evaluate(e => e.open), false);
  assert.equal(await page.locator('.s-project').count(), 8);
  for (const [label, count] of [['AI & SaaS', 4], ['Web platforms', 3], ['Commerce', 1], ['All projects', 8]]) {
    await page.getByRole('button', { name: label, exact: true }).click();
    assert.equal(await page.locator('.s-project').count(), count, label);
  }
  await page.getByRole('button', { name: 'Explore AI Voicer', exact: true }).click();
  assert.equal(await page.locator('.s-dialog').evaluate(element => element.open), true);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.s-dialog').evaluate(element => element.open), false);
  await page.locator('.s-portrait-card').hover();
  await page.waitForFunction(() => Number(document.querySelector('.s-portrait-particles').dataset.count) > 0);
  assert.ok(Number(await page.locator('.s-portrait-particles').getAttribute('data-count')) <= 640);
  await page.locator('.s-portrait-turn').evaluate(async e => { await Promise.all(e.getAnimations().map(a => a.finished)); });
  await page.getByRole('button', { name: '02API', exact: true }).click();
  await page.getByText('GET /possibilities', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Pause ambient motion' }).click();
  assert.equal(await page.getByRole('button', { name: 'Resume ambient motion' }).getAttribute('aria-pressed'), 'true');
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByRole('button', { name: 'Copy email address', exact: true }).click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), 'mfareedmughalinfo@gmail.com');
  for (const width of [1440, 1280, 1024, 768, 390, 360]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(150);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    assert.equal(overflow, false, `Horizontal overflow at ${width}px`);
    if (width === 390) {
      await page.getByRole('button', { name: 'Open navigation' }).click();
      await page.locator('#site-nav').getByRole('link', { name: 'About', exact: true }).click();
      assert.equal(await page.getByRole('button', { name: 'Open navigation' }).getAttribute('aria-expanded'), 'false');
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(300);
      await page.screenshot({ path: path.join(artifacts, 'studio-mobile.png'), fullPage: true });
    }
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await page.locator('.s-stack-planes').evaluate(element => getComputedStyle(element).animationName), 'none');
  for (const route of ['/blog', '/resume']) {
    const response = await page.goto(`${baseURL}${route}`, { waitUntil: 'networkidle' });
    assert.equal(response.status(), 200);
    assert.equal(await page.locator('h1').count(), 1);
  }
  await page.emulateMedia({ media: 'print' });
  assert.equal(await page.locator('.subpage-nav').evaluate(element => getComputedStyle(element).display), 'none');
  assert.deepEqual(errors, []);
  const noScript = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await noScript.newPage();
  await staticPage.goto(baseURL);
  assert.equal(await staticPage.locator('h1').isVisible(), true);
  assert.equal(await staticPage.locator('.s-project').count(), 8);
  console.log('Passed: project filters, dialog/Escape, stack explorer, motion control, clipboard, six responsive widths, mobile navigation, reduced motion, notebook, résumé, print styles, and content without JavaScript.');
  await browser.close();
}

check().catch(error => { console.error(error); process.exit(1); });
