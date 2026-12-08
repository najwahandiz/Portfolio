import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
const browser = await chromium.launch({channel:'chrome',headless:true});
try {
 for (const width of [1440,768,390,320]) {
  const page = await browser.newPage({viewport:{width,height:950}});
  const errors=[]; page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:3000',{waitUntil:'networkidle'});
  assert.equal(await page.locator('.hero-name').innerText(),'Najwa Handiz.');
  assert.equal(await page.locator('.work-label h3').count(),2);
  assert.ok(await page.locator('.brand').evaluate(el=>parseFloat(getComputedStyle(el).fontSize))>=15);
  for (const id of ['work','projects','technologies','contact']) {
   await page.locator('#'+id).evaluate(el=>window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-100,behavior:'instant'}));
   await page.waitForTimeout(600);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${width}: overflow at ${id}`);
   if(width===1440 || width===390) await page.screenshot({path:`output/section-update-${id}-${width}.png`});
  }
  assert.deepEqual(errors,[]);
  console.log(`${width}px: project headings, name, all sections, no overflow or browser errors passed`);
  await page.close();
 }
 const page=await browser.newPage({viewport:{width:1440,height:950}});
 await page.goto('http://127.0.0.1:3000',{waitUntil:'networkidle'});
 const divider=page.locator('#work .section-light svg');
 const top=await page.locator('#work').evaluate(el=>el.offsetTop);
 await page.evaluate(y=>window.scrollTo({top:y-800,behavior:'instant'}),top);
 await page.waitForTimeout(700);
 const before=await divider.evaluate(el=>getComputedStyle(el).transform);
 await page.evaluate(y=>window.scrollTo({top:y-100,behavior:'instant'}),top);
 await page.waitForTimeout(700);
 const after=await divider.evaluate(el=>getComputedStyle(el).transform);
 assert.notEqual(before,after,'divider responds to scroll');
 await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
 await page.waitForTimeout(200);
 await page.screenshot({path:'output/section-update-hero-1440.png'});
 await page.locator('.hero-work').click();
 await page.waitForTimeout(50);
 const early=await page.evaluate(()=>window.scrollY);
 await page.waitForTimeout(1600);
 const late=await page.evaluate(()=>window.scrollY);
 assert.ok(early<late,'anchor navigation smoothly scrolls');
 console.log('Scroll-driven divider animation and smooth anchor navigation passed');
 const reduced=await browser.newPage({reducedMotion:'reduce'});
 await reduced.goto('http://127.0.0.1:3000',{waitUntil:'networkidle'});
 assert.equal(await reduced.locator('html').evaluate(el=>getComputedStyle(el).scrollBehavior),'auto');
 assert.equal(await reduced.locator('#work .section-light svg').evaluate(el=>getComputedStyle(el).transform),'none');
 console.log('Reduced-motion preference passed');
} finally {await browser.close()}
