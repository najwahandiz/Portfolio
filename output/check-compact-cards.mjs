import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome',headless:true});
try {
 for(const width of [1440,390,320]) {
  const page=await browser.newPage({viewport:{width,height:1000}});
  await page.goto('http://127.0.0.1:3000',{waitUntil:'networkidle'});
  assert.equal(await page.locator('.project-demo-link').count(),3);
  assert.equal(await page.locator('.project-card-topline,.project-tags,.project-actions').count(),0);
  assert.equal(await page.locator('.project-technologies .stack').count(),7);
  for(const group of ['.internship-grid','.personal-grid']) {
   await page.locator(group).evaluate(el=>window.scrollTo({top:el.getBoundingClientRect().top+scrollY-110,behavior:'instant'}));
   await page.waitForTimeout(600);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   if(width!==320) await page.screenshot({path:`output/compact-${group.slice(1)}-${width}.png`});
  }
  if(width===1440) {
   const height=await page.locator('.internship-grid .project-card').first().evaluate(el=>el.getBoundingClientRect().height);
   assert.ok(height<570,`Card should stay compact: ${height}`);
   console.log(`Desktop card height: ${Math.round(height)}px`);
  }
  console.log(`${width}px: original previews, technology icons, 3 live links, no overflow`);
  await page.close();
 }
}finally{await browser.close()}
