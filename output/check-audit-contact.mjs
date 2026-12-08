import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome',headless:true});
try {
 for(const width of [1440,390,320]) {
  const page=await browser.newPage({viewport:{width,height:1000}});
  await page.goto('http://127.0.0.1:3000',{waitUntil:'networkidle'});
  await page.locator('#contact').evaluate(el=>window.scrollTo({top:el.offsetTop-90,behavior:'instant'}));
  await page.waitForTimeout(700);
  assert.equal(await page.locator('.contact-social').getAttribute('href'),'https://github.com/najwahandiz');
  assert.equal(await page.locator('.contact-email-arrow').innerText(),String.fromCharCode(8599));
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  const email=await page.locator('.contact-email-address').evaluate(el=>({height:el.getBoundingClientRect().height,line:parseFloat(getComputedStyle(el).lineHeight)}));
  assert.ok(email.height<=email.line+1,'email fits on one line');
  await page.screenshot({path:`output/audit-final-contact-${width}.png`});
  console.log(`${width}px: GitHub profile, email button, arrow rendering, no overflow passed`);
  await page.close();
 }
}finally{await browser.close()}
