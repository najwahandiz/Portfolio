import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome',headless:true});
try {
 for (const width of [1440,768,390,320]) {
  const page=await browser.newPage({viewport:{width,height:1000}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:3000',{waitUntil:'networkidle'});
  assert.equal(await page.locator('.project-type-tag').count(),7);
  assert.equal(await page.locator('.project-action.live').count(),3);
  assert.equal(await page.locator('.project-tags').count(),7);
  assert.equal(await page.locator('.chapter-result').count(),5);
  assert.equal(await page.locator('.tech-purpose').count(),5);
  for(const id of ['main','work','projects','technologies','contact']) {
   await page.locator('#'+id).evaluate(el=>window.scrollTo({top:el.getBoundingClientRect().top+scrollY-100,behavior:'instant'}));
   await page.waitForTimeout(550);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${width}: overflow in ${id}`);
   if(width===1440||width===390) await page.screenshot({path:`output/audit-${id}-${width}.png`});
  }
  const sizes=await page.locator('.project-excerpt,.chapter-description,.tech-purpose,.hero-description').evaluateAll(els=>els.map(el=>parseFloat(getComputedStyle(el).fontSize)));
  assert.ok(sizes.every(size=>size>=16));
  assert.ok(await page.locator('.contact-email-button').evaluate(el=>el.getBoundingClientRect().height>=70));
  const colors=await page.locator('.hero-work,.hero-contact').evaluateAll(els=>els.map(el=>({bg:getComputedStyle(el).backgroundImage,color:getComputedStyle(el).color})));
  assert.notEqual(colors[0].bg,colors[1].bg);
  assert.deepEqual(errors,[]);
  console.log(`${width}px: 7 concise cards, 3 live links, 5 timeline outcomes, labeled toolkit, 16px descriptions, no overflow or browser errors`);
  await page.close();
 }
 const page=await browser.newPage({reducedMotion:'reduce'});
 await page.goto('http://127.0.0.1:3000',{waitUntil:'networkidle'});
 await page.locator('.project-action').first().focus();
 assert.equal(await page.locator('html').evaluate(el=>getComputedStyle(el).scrollBehavior),'auto');
 assert.notEqual(await page.locator('.project-action').first().evaluate(el=>getComputedStyle(el).outlineStyle),'none');
 await page.goto('http://127.0.0.1:3000/projects/at-workflow',{waitUntil:'networkidle'});
 assert.ok(await page.locator('.credit-note').isVisible());
 console.log('Reduced motion, visible keyboard focus, and retained project detail content passed');
}finally{await browser.close()}
