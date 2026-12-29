import {test,expect} from '@playwright/test';

test('footer layout stays aligned and usable from desktop to compact phones',async({page})=>{
 for(const viewport of [
  {width:1440,height:900},
  {width:1024,height:900},
  {width:768,height:900},
  {width:390,height:844},
  {width:320,height:740}
 ]){
  await page.setViewportSize(viewport);
  await page.goto('/locations/');
  const footer=page.locator('.site-footer');
  await expect(footer).toBeVisible();
  await expect(footer.getByRole('link',{name:'KFC Uganda home'})).toBeVisible();
  await expect(footer.getByRole('navigation',{name:'Explore KFC'})).toBeVisible();
  await expect(footer.getByRole('navigation',{name:'Legal and customer policies'})).toBeVisible();
  const geometry=await page.evaluate(()=>{
   const footer=document.querySelector('.site-footer');
   const grid=document.querySelector('.site-footer .footer-grid');
   const bottom=document.querySelector('.site-footer .footer-bottom');
   const rect=node=>{const box=node.getBoundingClientRect();return {left:box.left,right:box.right,width:box.width,top:box.top};};
   return {
    width:document.documentElement.scrollWidth,
    viewport:document.documentElement.clientWidth,
    footer:rect(footer),
    grid:rect(grid),
    bottom:rect(bottom),
    explore:rect(document.querySelector('.site-footer nav[aria-label="Explore KFC"]')),
    legal:rect(document.querySelector('.site-footer nav[aria-label="Legal and customer policies"]'))
   };
  });
  expect(geometry.width).toBeLessThanOrEqual(geometry.viewport);
  expect(geometry.grid.left).toBeGreaterThanOrEqual(geometry.footer.left);
  expect(geometry.grid.right).toBeLessThanOrEqual(geometry.footer.right);
  expect(geometry.bottom.width).toBeGreaterThan(0);
  if(viewport.width<=960)expect(geometry.legal.top).toBeGreaterThan(geometry.explore.top);
  else expect(geometry.legal.left).toBeGreaterThan(geometry.explore.left);
 }
});

test('footer route navigation resets to the destination top on desktop and mobile',async({page})=>{
 for(const viewport of [{width:1440,height:650},{width:390,height:640}]){
  await page.setViewportSize(viewport);
  await page.goto('/story/');
  const destinationLink=page.locator('.site-footer').getByRole('link',{name:'Find a KFC'});
  await destinationLink.scrollIntoViewIfNeeded();
  const startingScroll=await page.evaluate(()=>window.scrollY);
  expect(startingScroll).toBeGreaterThan(100);
  await destinationLink.click();
  await expect(page).toHaveURL(/\/locations\/?$/);
  await expect(page.getByRole('heading',{name:'Find a KFC in Uganda.'})).toBeVisible();
  await expect.poll(()=>page.evaluate(()=>window.scrollY)).toBeLessThanOrEqual(1);
 }
});

test('hash navigation still scrolls to its fragment target',async({page})=>{
 await page.goto('/story/');
 const target=page.locator('#uganda-story');
 if(await target.count()){
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.evaluate(()=>{location.hash='#uganda-story';});
  await expect.poll(()=>page.evaluate(()=>window.scrollY)).toBeGreaterThan(0);
  await expect(page).toHaveURL(/#uganda-story$/);
 }
});
