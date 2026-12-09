import { chromium } from 'playwright';
const b = await chromium.launch();
for (const vp of [{n:'desktop',w:1440,h:900},{n:'small-desktop',w:1024,h:768},{n:'mobile',w:390,h:844}]) {
  const p = await b.newPage({ viewport:{width:vp.w,height:vp.h} });
  await p.goto('http://localhost:4188/', { waitUntil:'load' });
  await p.waitForTimeout(400);
  const out = await p.evaluate(() => {
    const bad = [];
    for (const el of document.querySelectorAll('h1,h2,h3,h4,p,li,a,button,dd,dt')) {
      if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow !== 'visible') bad.push(el.tagName + ':' + el.textContent.slice(0,20));
    }
    // clipped text: element height smaller than its line box
    const clipped = [...document.querySelectorAll('h1,h2,h3,h4')].filter(h => h.scrollHeight > h.clientHeight + 2).map(h=>h.textContent.slice(0,24));
    const hero = document.querySelector('#top').getBoundingClientRect();
    const first = document.querySelector('#doctor').getBoundingClientRect();
    return { bad, clipped, heroHeight: Math.round(hero.height), gapToNext: Math.round(first.top - hero.bottom) };
  });
  console.log(vp.n, JSON.stringify(out));
  await p.close();
}
await b.close();
