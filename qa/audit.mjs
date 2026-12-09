/**
 * Design-system + accessibility audit against the live build.
 * Run: node qa/audit.mjs
 */
import { chromium } from 'playwright';

const BASE = process.env.BASE_URL ?? 'http://localhost:4188/';
const browser = await chromium.launch();
const results = [];
const check = (label, ok, detail = '') => results.push({ label, ok, detail });

/* ---------- reduced motion ---------- */
{
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  await page.goto(BASE, { waitUntil: 'load' });
  await page.waitForTimeout(500);
  const reduced = await page.evaluate(() => {
    const nodes = [...document.querySelectorAll('[data-reveal]')];
    return {
      total: nodes.length,
      hidden: nodes.filter((n) => Number(getComputedStyle(n).opacity) !== 1).length,
      scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    };
  });
  check('reduced motion keeps all content visible without scrolling', reduced.hidden === 0, JSON.stringify(reduced));
  await page.close();
}

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(BASE, { waitUntil: 'load' });
await page.evaluate(() => {
  document.documentElement.style.scrollBehavior = 'auto';
  window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
});
await page.waitForTimeout(800);
await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
await page.waitForTimeout(300);

/* ---------- typography ---------- */
const type = await page.evaluate(() => {
  const pick = (sel) => {
    const el = document.querySelector(sel);
    return el ? getComputedStyle(el).fontFamily : null;
  };
  const h1 = document.querySelector('h1');
  const h2 = document.querySelector('h2');
  const numsEls = [...document.querySelectorAll('.nums')];
  const allTnums = numsEls.every((el) => getComputedStyle(el).fontVariantNumeric.includes('tabular-nums'));
  const weights = [...new Set([...document.querySelectorAll('h1, h2, h3')].map((el) => getComputedStyle(el).fontWeight))];
  return {
    h1: h1 ? getComputedStyle(h1).fontFamily : null,
    h2: h2 ? getComputedStyle(h2).fontFamily : null,
    body: getComputedStyle(document.body).fontFamily,
    sampleParagraph: pick('main p'),
    allNumbersTabular: allTnums,
    numberCount: numsEls.length,
    headingWeights: weights,
    bodySize: getComputedStyle(document.body).fontSize,
  };
});
check('display headings use Cormorant Garamond', /Cormorant Garamond/.test(type.h1) && /Cormorant Garamond/.test(type.h2), type.h1);
check('body copy uses Manrope', /Manrope/.test(type.body), type.body);
check('numbers use tabular figures', type.allNumbersTabular, `${type.numberCount} numeric blocks`);
check('heading weights stay within 500-700', type.headingWeights.every((w) => Number(w) >= 500 && Number(w) <= 700), type.headingWeights.join(', '));

/* ---------- forbidden visual patterns ---------- */
const forbidden = await page.evaluate(() => {
  const problems = [];
  const all = [...document.querySelectorAll('body *')];
  if (all.some((el) => /gradient/i.test(getComputedStyle(el).backgroundImage))) problems.push('gradient found');
  const realAll = all.filter((el) => {
    const cs = getComputedStyle(el);
    const hasDuration = cs.transitionDuration.split(',').some((d) => parseFloat(d) > 0);
    return cs.transitionProperty === 'all' && hasDuration;
  });
  if (realAll.length) problems.push(`transition: all on ${realAll.length} element(s)`);
  if (all.some((el) => /blur\((1[0-9]|[2-9][0-9])px\)/.test(getComputedStyle(el).backdropFilter))) problems.push('heavy backdrop blur');

  const radii = [...new Set(all.map((el) => parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0))].filter((r) => r > 24);
  if (radii.length) problems.push(`radius over 24px: ${radii.join(', ')}`);

  const transforms = [...new Set(all.map((el) => getComputedStyle(el).transform))].filter(
    (t) => t !== 'none' && /matrix3d/.test(t),
  );
  if (transforms.length) problems.push('3d transforms present');

  const text = document.body.innerText;
  if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(text)) problems.push('emoji present');

  const metaWords = /redesign|rebrand|premium|glass(panel)?|hover state|motion cue|digital presence|this version|placeholder testimonial|dead-end|seamless|game-chang|supercharge|revolutioni/i;
  const bodyCopy = text.replace(/\s+/g, ' ');
  const hit = bodyCopy.match(metaWords);
  if (hit) problems.push(`meta copy: "${hit[0]}"`);

  const trackedLabels = all.filter((el) => {
    const cs = getComputedStyle(el);
    const ls = parseFloat(cs.letterSpacing);
    const isLabelish = el.children.length === 0 && el.textContent && el.textContent.trim().length > 2;
    return isLabelish && ls > 0.6 && parseFloat(cs.fontSize) < 14;
  });
  if (trackedLabels.length) problems.push(`${trackedLabels.length} tracked micro-labels`);

  const exclamations = /!/.test(bodyCopy);
  if (exclamations) problems.push('exclamation mark in copy');

  return problems;
});
check('no gradients, transition-all, oversized radii, 3D tilt, emoji or meta copy', forbidden.length === 0, forbidden.join(' | '));

/* ---------- contrast sweep over rendered text ---------- */
const contrast = await page.evaluate(() => {
  const parse = (c) => {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const parts = m[1].split(',').map((n) => parseFloat(n));
    return { r: parts[0], g: parts[1], b: parts[2], a: parts[3] ?? 1 };
  };
  const lum = ({ r, g, b }) => {
    const f = (v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const bgOf = (el) => {
    let node = el;
    while (node) {
      const c = parse(getComputedStyle(node).backgroundColor);
      if (c && c.a > 0.9) return c;
      node = node.parentElement;
    }
    return { r: 248, g: 246, b: 241, a: 1 };
  };
  const ratio = (fg, bg) => {
    const l1 = lum(fg);
    const l2 = lum(bg);
    const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
    return (hi + 0.05) / (lo + 0.05);
  };

  const failures = [];
  for (const el of document.querySelectorAll('main *, footer *, header *')) {
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1);
    if (!hasText) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    const fg = parse(cs.color);
    if (!fg) continue;
    const size = parseFloat(cs.fontSize);
    const bold = Number(cs.fontWeight) >= 700;
    const large = size >= 24 || (size >= 18.66 && bold);
    const required = large ? 3 : 4.5;
    const value = ratio(fg, bgOf(el));
    if (value < required) {
      failures.push({
        text: el.textContent.trim().slice(0, 30),
        size,
        ratio: Number(value.toFixed(2)),
        required,
      });
    }
  }
  return failures;
});
check('every text node meets WCAG AA contrast', contrast.length === 0, JSON.stringify(contrast.slice(0, 4)));

/* ---------- accessibility surface ---------- */
const a11y = await page.evaluate(() => {
  const skip = document.querySelector('a[href="#main"]');
  const main = document.querySelector('main#main');
  const headingOrder = [...document.querySelectorAll('h1, h2, h3, h4')].map((h) => Number(h.tagName[1]));
  const h1Count = document.querySelectorAll('h1').length;
  const images = [...document.querySelectorAll('img')];
  const missingAlt = images.filter((i) => !i.getAttribute('alt')).length;
  const buttons = [...document.querySelectorAll('button')];
  const unnamedButtons = buttons.filter(
    (b) => !b.textContent.trim() && !b.getAttribute('aria-label'),
  ).length;
  const orderOk = headingOrder.every((lvl, i) => i === 0 || lvl <= headingOrder[i - 1] + 1);
  const focusRule = [...document.styleSheets].some((sheet) => {
    try {
      return [...sheet.cssRules].some((r) => r.cssText?.includes(':focus-visible'));
    } catch {
      return false;
    }
  });
  return {
    skipLink: Boolean(skip) && Boolean(main),
    h1Count,
    missingAlt,
    unnamedButtons,
    orderOk,
    headingOrder: headingOrder.join(','),
    focusRule,
  };
});
check('skip-link to main content exists', a11y.skipLink);
check('single h1 and no skipped heading levels', a11y.h1Count === 1 && a11y.orderOk, a11y.headingOrder);
check('every image has alt text and every button a name', a11y.missingAlt === 0 && a11y.unnamedButtons === 0, `${a11y.missingAlt} missing alt, ${a11y.unnamedButtons} unnamed buttons`);
check('focus-visible styles declared', a11y.focusRule);

/* ---------- image sharpness ---------- */
const sharpness = await page.evaluate(() =>
  [...document.querySelectorAll('img')].map((img) => ({
    src: img.getAttribute('src'),
    natural: img.naturalWidth,
    rendered: Math.round(img.getBoundingClientRect().width * window.devicePixelRatio),
  })),
);
check(
  'no photograph is upscaled beyond its natural width',
  sharpness.every((i) => i.natural >= i.rendered * 0.85),
  JSON.stringify(sharpness.filter((i) => i.natural < i.rendered * 0.85)),
);

/* ---------- doctor portrait framing ---------- */
const framing = await page.evaluate(() => {
  const img = document.querySelector('figure img[src*="doctor_akhtar"]');
  if (!img) return null;
  const box = img.getBoundingClientRect();
  const cs = getComputedStyle(img);
  return { fit: cs.objectFit, position: cs.objectPosition, width: Math.round(box.width), height: Math.round(box.height) };
});
check(
  'doctor portrait keeps the head in frame (object-cover, object-top)',
  framing && framing.fit === 'cover' && framing.position === '50% 0%',
  JSON.stringify(framing),
);

await browser.close();

let failures = 0;
for (const r of results) {
  if (!r.ok) failures += 1;
  console.log(`${r.ok ? 'PASS' : 'FAIL'} ${r.label}${r.detail ? ` :: ${r.detail}` : ''}`);
}
console.log(`\n${results.filter((r) => r.ok).length}/${results.length} audit checks passed`);
process.exit(failures > 0 ? 1 : 0);
