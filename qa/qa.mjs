/**
 * Live localhost QA for AK Memorial Homoeopathic Clinic.
 * Run: node qa/qa.mjs   (needs `npm run preview` on PORT 4188)
 */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const BASE = process.env.BASE_URL ?? 'http://localhost:4188/';
const SHOTS = `${fileURLToPath(new URL('./shots/', import.meta.url))}/`;
mkdirSync(SHOTS, { recursive: true });

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'laptop', width: 1280, height: 800 },
  { name: 'small-desktop', width: 1024, height: 768 },
  { name: 'mobile', width: 390, height: 844 },
];

const results = [];
const record = (viewport, label, ok, detail = '') => {
  results.push({ viewport, label, ok, detail });
};

const browser = await chromium.launch();

for (const vp of viewports) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 2,
    isMobile: vp.name === 'mobile',
    hasTouch: vp.name === 'mobile',
  });

  const consoleErrors = [];
  const failedRequests = [];
  const badResponses = [];

  await context.route('**wa.me**', (route) => route.abort());
  await context.route('**api.whatsapp.com**', (route) => route.abort());

  const page = await context.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => consoleErrors.push(`pageerror: ${err.message}`));
  page.on('requestfailed', (req) => {
    const url = req.url();
    if (url.includes('wa.me') || url.includes('whatsapp')) return;
    failedRequests.push(`${url} (${req.failure()?.errorText ?? 'failed'})`);
  });
  page.on('response', (res) => {
    if (res.status() >= 400 && res.url().startsWith(BASE)) {
      badResponses.push(`${res.status()} ${res.url()}`);
    }
  });

  await page.goto(BASE, { waitUntil: 'load' });
  await page.waitForTimeout(600);

  /* ---------- above the fold ---------- */
  record(vp.name, 'title non-empty', (await page.title()).includes('AK Memorial'), await page.title());
  await page.screenshot({ path: `${SHOTS}${vp.name}-fold.png` });

  /* hero fold: h1 + primary CTA visible without scrolling */
  const heroVisible = await page.evaluate(() => {
    const h1 = document.querySelector('h1');
    const cta = document.querySelector('a.btn-primary');
    if (!h1 || !cta) return { ok: false, reason: 'missing h1 or CTA' };
    const inFold = (el) => {
      const r = el.getBoundingClientRect();
      return r.top >= 0 && r.bottom <= window.innerHeight;
    };
    return { ok: inFold(h1) && inFold(cta), h1: inFold(h1), cta: inFold(cta) };
  });
  record(vp.name, 'hero headline + CTA inside first screen', heroVisible.ok, JSON.stringify(heroVisible));

  /* ---------- horizontal overflow ---------- */
  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    bodyScroll: document.body.scrollWidth,
  }));
  record(
    vp.name,
    'no horizontal overflow',
    overflow.scrollWidth <= overflow.innerWidth && overflow.bodyScroll <= overflow.innerWidth + 1,
    JSON.stringify(overflow),
  );

  /* ---------- scroll the whole page ---------- */
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = 'auto';
    const step = Math.round(window.innerHeight * 0.5);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 600));
  });
  await page.waitForTimeout(400);

  const reveals = await page.evaluate(() => {
    const nodes = [...document.querySelectorAll('[data-reveal]')];
    const hidden = nodes.filter((n) => Number(getComputedStyle(n).opacity) !== 1).map((n) => n.querySelector('section')?.id ?? 'unknown');
    const visibleSections = [...document.querySelectorAll('section')].filter(
      (s) => Number(getComputedStyle(s).opacity) === 1,
    ).length;
    return { total: nodes.length, hidden: hidden.length, sections: document.querySelectorAll('section').length, visibleSections };
  });
  record(vp.name, 'scrolled sections at opacity 1', reveals.hidden === 0, JSON.stringify(reveals));

  /* ---------- images ---------- */
  const images = await page.evaluate(() =>
    [...document.querySelectorAll('img')].map((img) => ({
      src: img.getAttribute('src'),
      natural: img.naturalWidth,
    })),
  );
  const brokenImages = images.filter((i) => i.natural === 0);
  record(vp.name, 'every image decoded', brokenImages.length === 0, `${images.length} images, broken: ${JSON.stringify(brokenImages)}`);

  const allClinicPhotos = new Set(images.map((i) => i.src));
  record(
    vp.name,
    'five verified clinic photos referenced',
    ['/images/doctor_akhtar.jpg', '/images/clinic_brand.jpg', '/images/clinic_room.jpg', '/images/clinic_desk.jpg', '/images/clinic_pharmacy.jpg'].every((p) => allClinicPhotos.has(p)),
    [...allClinicPhotos].join(', '),
  );

  /* ---------- form a11y: labels bound ---------- */
  const labelAudit = await page.evaluate(() => {
    const fields = [...document.querySelectorAll('input:not([type=hidden]), select, textarea')];
    const unlabeled = fields.filter((f) => !f.id || !document.querySelector(`label[for="${f.id}"]`));
    return { fields: fields.length, unlabeled: unlabeled.map((f) => f.name || f.id) };
  });
  record(vp.name, 'every field has a bound label', labelAudit.unlabeled.length === 0, JSON.stringify(labelAudit));

  /* ---------- FAQ accordion ---------- */
  const faqTrigger = page.locator('#faq [data-state]').first();
  const faqButton = page.locator('#faq button[aria-expanded]').first();
  await faqButton.scrollIntoViewIfNeeded();
  await faqButton.click();
  await page.waitForTimeout(350);
  const faqOpen = await page.evaluate(() => {
    const item = document.querySelector('#faq [data-state="open"]');
    return item ? item.textContent.slice(0, 60) : null;
  });
  await page.screenshot({ path: `${SHOTS}${vp.name}-faq-open.png` });
  await faqButton.click();
  await page.waitForTimeout(350);
  const faqClosed = await page.evaluate(() => document.querySelector('#faq [data-state="open"]') === null);
  record(vp.name, 'FAQ opens and closes', Boolean(faqOpen) && faqClosed, `open: ${faqOpen ? 'yes' : 'no'}, closed again: ${faqClosed}`);
  void faqTrigger;

  /* ---------- Book for this Chamber -> select sync ---------- */
  const beldangaButton = page.locator('#chambers li').nth(1).getByRole('button', { name: 'Book for this Chamber' });
  await beldangaButton.scrollIntoViewIfNeeded();
  await beldangaButton.click();
  await page.waitForTimeout(900);
  const chamberValue = await page.locator('#chamber').inputValue();
  record(vp.name, 'Beldanga button sets the chamber select', chamberValue === 'Beldanga, Murshidabad', chamberValue);

  /* ---------- booking form validation + confirmation ---------- */
  const submit = page.getByRole('button', { name: 'Prepare WhatsApp request' });
  await submit.click();
  await page.waitForTimeout(250);
  const nameError = await page.locator('#patient-name-error').isVisible().catch(() => false);
  record(vp.name, 'empty submit shows name error', nameError);

  await page.locator('#patient-name').fill('Rafiqul Islam');
  await page.locator('#patient-phone').fill('12345');
  await submit.click();
  await page.waitForTimeout(250);
  const phoneError = await page.locator('#patient-phone-error').isVisible().catch(() => false);
  record(vp.name, 'invalid phone is rejected', phoneError);

  await page.locator('#patient-phone').fill('9876543210');
  await page.locator('#patient-note').fill('Follow-up for a long-standing skin complaint.');
  await submit.click();
  await page.waitForTimeout(600);
  const confirmation = await page.getByRole('status').first().isVisible().catch(() => false);
  const manualHref = await page.getByRole('link', { name: 'Open WhatsApp Manually' }).getAttribute('href').catch(() => null);
  record(
    vp.name,
    'valid submit shows confirmation with manual fallback',
    confirmation && Boolean(manualHref && manualHref.startsWith('https://wa.me/919641327059')),
    `visible: ${confirmation}, href: ${manualHref?.slice(0, 80)}`,
  );
  const encodedChamber = manualHref ? decodeURIComponent(manualHref).includes('Beldanga, Murshidabad') : false;
  record(vp.name, 'WhatsApp message carries the selected chamber', encodedChamber);
  await page.screenshot({ path: `${SHOTS}${vp.name}-booking-confirmed.png` });

  /* ---------- tap targets (mobile) ---------- */
  if (vp.name === 'mobile') {
    const smallTargets = await page.evaluate(() => {
      const targets = [...document.querySelectorAll('a.btn, button')].filter((el) => {
        const style = getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        return style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
      });
      return targets
        .map((el) => ({ text: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 28), h: Math.round(el.getBoundingClientRect().height) }))
        .filter((t) => t.h < 44);
    });
    record(vp.name, 'tap targets at least 44px tall', smallTargets.length === 0, JSON.stringify(smallTargets));

    await page.evaluate(() => {
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
    });
    await page.waitForTimeout(400);
    const barClear = await page.evaluate(() => {
      const bar = document.querySelector('div.fixed.bottom-0');
      if (!bar) return { ok: false, reason: 'no sticky bar' };
      const barTop = bar.getBoundingClientRect().top;
      const copyright = [...document.querySelectorAll('footer p')].pop();
      const cr = copyright.getBoundingClientRect();
      return { ok: cr.bottom <= barTop, barTop, copyrightBottom: cr.bottom };
    });
    record(vp.name, 'sticky bar does not cover footer content', barClear.ok, JSON.stringify(barClear));

    /* drawer open / close */
    const menuButton = page.locator('[aria-controls="mobile-menu"]');
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await menuButton.click();
    await page.waitForTimeout(450);
    const expanded = await menuButton.getAttribute('aria-expanded');
    const drawerBox = await page.locator('#mobile-menu [role="dialog"]').boundingBox();
    const drawerInView = Boolean(drawerBox && drawerBox.x >= -1 && drawerBox.x + drawerBox.width <= vp.width + 1);
    await page.screenshot({ path: `${SHOTS}${vp.name}-drawer-open.png` });
    await page.keyboard.press('Escape');
    await page.waitForTimeout(450);
    const collapsed = await menuButton.getAttribute('aria-expanded');
    record(vp.name, 'mobile drawer opens and closes with Escape', expanded === 'true' && drawerInView && collapsed === 'false', `expanded=${expanded}, inView=${drawerInView}, afterEsc=${collapsed}`);
  }

  /* ---------- full page shot ---------- */
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${SHOTS}${vp.name}-full.png`, fullPage: true });

  /* ---------- console / network ---------- */
  record(vp.name, 'zero console errors', consoleErrors.length === 0, consoleErrors.slice(0, 4).join(' | '));
  record(vp.name, 'zero failed requests', failedRequests.length === 0, failedRequests.slice(0, 4).join(' | '));
  record(vp.name, 'zero 4xx/5xx responses', badResponses.length === 0, badResponses.slice(0, 4).join(' | '));

  await context.close();
}

await browser.close();

let failures = 0;
for (const r of results) {
  if (!r.ok) failures += 1;
  const mark = r.ok ? 'PASS' : 'FAIL';
  console.log(`${mark} [${r.viewport}] ${r.label}${r.detail ? ` :: ${r.detail}` : ''}`);
}
console.log(`\n${results.filter((r) => r.ok).length}/${results.length} checks passed`);
process.exit(failures > 0 ? 1 : 0);
