import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome',headless:true});
try {
 for(const width of [1440,390]){
  const page=await browser.newPage({viewport:{width,height:960},reducedMotion:'reduce'});
  const response=await page.goto('http://localhost/AtiraoSite/web_site/public/fr',{waitUntil:'domcontentloaded'});
  assert.equal(response.status(),200);
  await page.locator('.atirao-hero__intro').waitFor();
  await page.evaluate(()=>document.fonts.ready);
  const metrics=await page.locator('.atirao-hero__intro').evaluate(el=>{
   const subtitle=el.querySelector('.atirao-hero__subtitle');
   const description=el.querySelector('.atirao-hero__description');
   return {gap:description.getBoundingClientRect().top-subtitle.getBoundingClientRect().bottom,groups:el.querySelectorAll('[data-atirao-reveal]').length,width:el.getBoundingClientRect().width,viewport:innerWidth};
  });
  assert.ok(Math.abs(metrics.gap-4)<1,JSON.stringify(metrics));
  assert.equal(metrics.groups,0);
  assert.ok(metrics.width<=width);
  await page.screenshot({path:`output/hero-reference/atirao-intro-${width}.png`});
  console.log(`${width}px: unified reveal, 4px gap, text fits (${response.status()})`);
  await page.close();
 }
} finally {await browser.close()}
