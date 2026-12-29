import {test,expect} from '@playwright/test';

test('home page puts food discovery and ordering first',async({page})=>{
 await page.goto('/');
 await expect(page.getByRole('heading',{name:/Finger Lickin’ Good/i})).toBeVisible();
 await expect(page.getByRole('heading',{name:/What are you craving/i})).toBeVisible();
 await expect(page.getByRole('link',{name:/Find your KFC/i})).toBeVisible();
});

test('menu is searchable and renders product actions',async({page})=>{
 await page.goto('/menu');
 await expect(page.getByRole('heading',{name:/Something good is cooking/i})).toBeVisible();
 await page.getByLabel('Search the menu').fill('Colonel Burger');
 await expect(page.getByRole('heading',{name:'Colonel Burger'})).toBeVisible();
 await expect(page.getByRole('link',{name:/Customise/i})).toBeVisible();
});

test.describe('mobile-first navigation',()=>{
 test.use({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 test('bottom dock and More sheet provide secondary destinations',async({page})=>{
  await page.goto('/');
  const dock=page.getByRole('navigation',{name:'Primary mobile navigation'});
  await expect(dock).toBeVisible();
  await expect(dock.getByRole('link',{name:'Home'})).toBeVisible();
  await expect(dock.getByRole('link',{name:'Menu'})).toBeVisible();
  await expect(dock.getByRole('link',{name:'Offers'})).toBeVisible();
  await expect(dock.getByRole('link',{name:'Find us'})).toBeVisible();
  await dock.getByRole('button',{name:'More'}).click();
  await expect(page.getByRole('dialog',{name:/More to discover/i})).toBeVisible();
  await page.getByRole('link',{name:/Legal & policies/i}).click();
  await expect(page.getByRole('heading',{name:/Legal & policies/i})).toBeVisible();
 });
});

test('legal hub links to the complete customer policy set',async({page})=>{
 await page.goto('/legal');
 await expect(page.getByRole('heading',{name:/Legal & policies/i})).toBeVisible();
 for(const title of ['Privacy notice','Terms & conditions','Cookie policy','Delivery & pickup','Cancellations & refunds','Allergens & nutrition','Accessibility statement','Legal & brand notice']){
  await expect(page.getByRole('link',{name:new RegExp(title,'i')})).toBeVisible();
 }
});

test('unknown routes do not fall through to the privacy notice',async({page})=>{
 await page.goto('/this-is-not-a-page');
 await expect(page.getByRole('heading',{name:/That page isn['’]t on the menu/i})).toBeVisible();
});

for(const width of [320,375,390,430,768,1024,1440]){
 test(`layout has no horizontal overflow at ${width}px`,async({page})=>{
  await page.setViewportSize({width,height:900});
  await page.goto('/');
  const hasOverflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth);
  expect(hasOverflow).toBe(false);
 });
}
