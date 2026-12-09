/**
 * Geometry + type audit: measures real boxes on the rendered page.
 * Run: node qa/geometry.mjs  (needs `npm run preview` on PORT 4188)
 */
import { chromium } from 'playwright';

const BASE = process.env.BASE_URL ?? 'http://localhost:4188/';
const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'small-desktop', width: 1024, height: 768 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 390, height: 844 },
];

const browser = await chromium.launch();

for (const vp of viewports) {
  const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
  await page.goto(BASE, { waitUntil: 'load' });
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
  });
  await page.waitForTimeout(700);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(300);

  const audit = await page.evaluate(() => {
    const rect = (el) => el.getBoundingClientRect();
    const round = (n) => Math.round(n);

    // services cards: per-row heights
    const serviceCards = [...document.querySelectorAll('#treatments li')];
    const rows = new Map();
    for (const card of serviceCards) {
      const r = rect(card);
      const key = round(r.top);
      if (!rows.has(key)) rows.set(key, []);
      rows.get(key).push(round(r.height));
    }
    const serviceRows = [...rows.values()];

    // gallery figures
    const figures = [...document.querySelectorAll('#chambers figure')].map((f) => {
      const r = rect(f);
      return { top: round(r.top), left: round(r.left), w: round(r.width), h: round(r.height) };
    });

    // hero + portrait
    const portrait = document.querySelector('figure img[src*="doctor_akhtar"]');
    const h1 = document.querySelector('h1');
    const nav = document.querySelector('header');
    const navBottom = round(rect(nav).bottom);
    const h1Top = round(rect(h1).top);

    // card padding consistency
    const cardPaddings = [...document.querySelectorAll('.card')].map((c) => {
      const s = getComputedStyle(c);
      return `${s.paddingTop}/${s.paddingRight}`;
    });

    // body type sizes used
    const paraSizes = new Set(
      [...document.querySelectorAll('main p')]
        .map((p) => getComputedStyle(p).fontSize)
        .filter(Boolean),
    );

    // any child wider than its parent container
    const overflowing = [...document.querySelectorAll('main *')]
      .filter((el) => {
        const r = rect(el);
        return r.width > 0 && (r.left < -1 || r.right > window.innerWidth + 1);
      })
      .slice(0, 5)
      .map((el) => `${el.tagName}.${(el.className || '').toString().slice(0, 30)}`);

    // section rhythm
    const sectionPaddings = [...document.querySelectorAll('main section')].map((s) => {
      const cs = getComputedStyle(s);
      return `${cs.paddingTop}/${cs.paddingBottom}`;
    });

    return {
      serviceCount: serviceCards.length,
      serviceRows,
      figures,
      portrait: portrait
        ? {
            objectFit: getComputedStyle(portrait).objectFit,
            objectPosition: getComputedStyle(portrait).objectPosition,
            ratio: (rect(portrait).height / rect(portrait).width).toFixed(2),
          }
        : null,
      navBottom,
      h1Top,
      cardPaddings: [...new Set(cardPaddings)],
      paraSizes: [...paraSizes],
      overflowing,
      sectionPaddings,
    };
  });

  console.log(`\n===== ${vp.name} (${vp.width}x${vp.height}) =====`);
  console.log(JSON.stringify(audit, null, 2));
  await page.close();
}

await browser.close();
