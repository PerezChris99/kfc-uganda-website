import {test,expect} from '@playwright/test';

test('menu renders the complete catalogue page with cards that survive missing photography',async({page})=>{
 await page.goto('/menu/');
 await expect(page.locator('.menu-section > .menu-grid')).toHaveCount(1);
 await expect(page.locator('.menu-grid--inner .menu-card')).toHaveCount(12);
 const cards=page.locator('.menu-grid--inner .menu-card');
 await expect(cards.first().locator('h3 a')).toBeVisible();
 await expect(cards.first().locator('.price-chip strong').first()).toBeVisible();
 await expect(cards.first().getByRole('link',{name:/View item/i})).toBeVisible();
});

test('menu category and search state do not produce an accidental blank result',async({page})=>{
 await page.goto('/menu/?category=not-a-real-category');
 await expect(page.locator('.menu-grid--inner .menu-card')).toHaveCount(12);
 await page.getByRole('search').getByRole('searchbox').fill('a query with no matching menu item');
 await expect(page.getByRole('heading',{name:/Nothing matches/i})).toBeVisible();
 await expect(page.locator('.menu-section > .menu-grid')).toHaveCount(1);
 await page.getByRole('button',{name:/Reset filters/i}).click();
 await expect(page.locator('.menu-grid--inner .menu-card')).toHaveCount(12);
});

test('offers shows all image-backed, sourced menu references',async({page})=>{
 await page.goto('/offers/');
 const cards=page.locator('.offer-card');
 await expect(cards).toHaveCount(5);
 for(const card of await cards.all()){
  await expect(card.locator('h3')).toBeVisible();
  await expect(card.locator('.menu-card-image img')).toHaveAttribute('src',/glovo\.dhmedia\.io/);
  await expect.poll(()=>card.locator('.menu-card-image img').evaluate(image=>image.complete&&image.naturalWidth>0)).toBe(true);
  await expect(card.locator('.price-chip strong')).toBeVisible();
  await expect(card.getByRole('link',{name:/View menu item/i})).toBeVisible();
 }
});

test('hero automatically advances every five seconds without visible manual controls',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto('/');
 const activeImage=page.locator('.hero-slideshow__slide--active img');
 const firstAlt=await activeImage.getAttribute('alt');
 await expect(activeImage).toBeVisible();
 await expect(page.locator('.hero-slideshow__control, .hero-slideshow__indicators, .hero-slideshow__indicator')).toHaveCount(0);
 await page.waitForTimeout(5200);
 const nextAlt=await activeImage.getAttribute('alt');
 expect(nextAlt).not.toBe(firstAlt);
});

test('menu toolbar wraps filters and avoids horizontal overflow on mobile',async({browser})=>{
 const context=await browser.newContext({viewport:{width:375,height:812}});
 const page=await context.newPage();
 await page.goto('/menu/');
 const filters=page.locator('.menu-filters');
 await expect(filters).toBeVisible();
 await expect.poll(()=>filters.evaluate(node=>getComputedStyle(node).flexWrap)).toBe('wrap');
 await expect.poll(()=>filters.evaluate(node=>node.scrollWidth<=node.clientWidth)).toBe(true);
 const search=page.getByRole('search').getByRole('searchbox');
 await expect(search).toBeVisible();
 const width=await page.locator('.menu-search-control').evaluate(node=>node.getBoundingClientRect().width);
 expect(width).toBeGreaterThan(300);
 const diagnostics=await page.evaluate(()=>Array.from(document.querySelectorAll('body *')).map(element=>{
  const rect=element.getBoundingClientRect(),style=getComputedStyle(element);
  return {tag:element.tagName,cls:typeof element.className==='string'?element.className:'',id:element.id,left:Math.round(rect.left),right:Math.round(rect.right),width:Math.round(rect.width),scrollWidth:element.scrollWidth,clientWidth:element.clientWidth,overflowX:style.overflowX,minWidth:style.minWidth,position:style.position,whiteSpace:style.whiteSpace};
 }).filter(item=>item.right>innerWidth+1||item.left< -1&&item.width>innerWidth).sort((a,b)=>b.right-a.right).slice(0,35));
 console.log('MENU MOBILE OVERFLOW ELEMENTS',JSON.stringify(diagnostics));
 const documentWidth=await page.evaluate(()=>document.documentElement.scrollWidth);
 expect(documentWidth).toBeLessThanOrEqual(375);
 await context.close();
});

test('menu toolbar keeps desktop search wide and filters wrapped',async({browser})=>{
 const context=await browser.newContext({viewport:{width:1440,height:900}});
 const page=await context.newPage();
 await page.goto('/menu/');
 const filters=page.locator('.menu-filters');
 await expect.poll(()=>filters.evaluate(node=>getComputedStyle(node).flexWrap)).toBe('wrap');
 const search=page.getByRole('search').getByRole('searchbox');
 await expect(search).toBeVisible();
 const width=await page.locator('.menu-search-control').evaluate(node=>node.getBoundingClientRect().width);
 expect(width).toBeGreaterThanOrEqual(480);
 const documentWidth=await page.evaluate(()=>document.documentElement.scrollWidth);
 expect(documentWidth).toBeLessThanOrEqual(1440);
 await context.close();
});


test('menu and offers remain visible after switching between light and dark themes',async({page})=>{
 for(const route of ['/menu/','/offers/']){
  await page.goto(route);
  const theme=page.getByRole('group',{name:'Colour theme'});
  await theme.getByRole('button',{name:'Light'}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  await expect(page.locator(route==='/menu/'?'.menu-card':'.offer-card').first()).toBeVisible();
  await theme.getByRole('button',{name:'Dark'}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await expect(page.locator(route==='/menu/'?'.menu-card':'.offer-card').first()).toBeVisible();
 }
});
