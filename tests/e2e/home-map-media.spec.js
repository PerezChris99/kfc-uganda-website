import {test,expect} from '@playwright/test';

test('each selected mapped branch becomes the map centre at its appropriate zoom',async({page})=>{
 await page.setViewportSize({width:1440,height:1000});
 await page.goto('/locations');
 const map=page.getByRole('application',{name:/Map showing 22 mapped KFC Uganda locations/i});
 await expect(map).toBeVisible();
 const selections=[
  {id:'kitetika',name:'KFC Kitetika',lat:0.4051875,lon:32.5881875,zoom:15},
  {id:'bugolobi',name:'KFC Bugolobi',lat:0.31985,lon:32.61746,zoom:16},
  {id:'namugongo',name:'KFC Namugongo',lat:0.363654,lon:32.648002,zoom:13}
 ];
 for(const branch of selections){
  await page.getByRole('article',{name:branch.name}).getByRole('button',{name:'Choose branch'}).click();
  await expect(map).toHaveAttribute('data-selected-branch-id',branch.id);
  const view=await map.evaluate(node=>({lat:Number(node.dataset.mapCenterLat),lon:Number(node.dataset.mapCenterLon),zoom:Number(node.dataset.mapZoom)}));
  expect(view.lat).toBeCloseTo(branch.lat,5);
  expect(view.lon).toBeCloseTo(branch.lon,5);
  expect(view.zoom).toBe(branch.zoom);
 }
});

test('home experience stacks cleanly without horizontal overflow at key breakpoints',async({page})=>{
 for(const width of [320,360,375,390,430,768,1024,1440]){
  await page.setViewportSize({width,height:900});
  await page.goto('/');
  await expect(page.getByRole('heading',{name:/Good things are worth gathering for/i})).toBeVisible();
  const dimensions=await page.evaluate(()=>({documentWidth:document.documentElement.scrollWidth,viewportWidth:document.documentElement.clientWidth,cards:Array.from(document.querySelectorAll('.home-feature-card')).map(node=>({width:node.getBoundingClientRect().width,height:node.getBoundingClientRect().height}))}));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
  expect(dimensions.cards).toHaveLength(3);
  expect(dimensions.cards.every(card=>card.width>0&&card.height>=250)).toBe(true);
 }
});

test('Glovo catalogue images request responsive source widths rather than fixed 320px thumbnails',async({page})=>{
 await page.goto('/menu');
 const image=page.locator('.menu-card img[src*="glovo.dhmedia.io"]').first();
 await expect(image).toBeVisible();
 await expect.poll(()=>image.evaluate(node=>node.srcset)).toContain('640w');
 await expect.poll(()=>image.evaluate(node=>node.srcset)).toContain('1280w');
});
