import {test,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const branchesData=JSON.parse(readFileSync(resolve(dirname(fileURLToPath(import.meta.url)),'../../src/data/branches.json'),'utf8'));

function centreOffsetMetres(view,branch){
 const latMetres=(view.lat-branch.lat)*111320;
 const lonMetres=(view.lon-branch.lon)*111320*Math.cos(branch.lat*Math.PI/180);
 return Math.hypot(latMetres,lonMetres);
}


test('each selected mapped branch becomes the exact map centre at its appropriate zoom',async({page})=>{
 await page.setViewportSize({width:1440,height:1000});
 await page.goto('/locations');
 const mapped=branchesData.branches.filter(branch=>Number.isFinite(branch.lat)&&Number.isFinite(branch.lon));
 const map=page.getByRole('application',{name:new RegExp('Map showing '+mapped.length+' mapped KFC Uganda locations','i')});
 await expect(map).toBeVisible();
 expect(mapped).toHaveLength(26);

 for(const branch of mapped){
  await page.getByRole('article',{name:branch.name}).getByRole('button',{name:'Choose branch'}).click();
  await expect(map).toHaveAttribute('data-selected-branch-id',branch.id);
  const view=await map.evaluate(node=>({lat:Number(node.dataset.mapCenterLat),lon:Number(node.dataset.mapCenterLon),zoom:Number(node.dataset.mapZoom)}));
  expect(centreOffsetMetres(view,branch),branch.name+' map-centre offset in metres').toBeLessThanOrEqual(15);
  const expectedZoom=branch.coordinateQuality?.includes('approximation')?13:branch.coordinateQuality==='plus-code'?15:16;
  expect(view.zoom,branch.name+' zoom').toBe(expectedZoom);
  await expect(page.locator('.kfc-map-pin.is-selected')).toBeVisible();
 }
});

test('a branch selected before opening Locations is centred and highlighted on first map mount',async({page})=>{
 await page.setViewportSize({width:1440,height:1000});
 await page.goto('/');
 const branch=page.getByRole('article',{name:'KFC Kitetika'});
 await branch.getByRole('button',{name:'Choose branch'}).click();
 await page.getByRole('link',{name:/Find your KFC/i}).first().click();
 const map=page.getByRole('application',{name:/Map showing 26 mapped KFC Uganda locations/i});
 await expect(map).toHaveAttribute('data-selected-branch-id','kitetika');
 const view=await map.evaluate(node=>({lat:Number(node.dataset.mapCenterLat),lon:Number(node.dataset.mapCenterLon),zoom:Number(node.dataset.mapZoom)}));
 expect(centreOffsetMetres(view,{lat:0.4051875,lon:32.5881875}), 'Kitetika map-centre offset in metres').toBeLessThanOrEqual(15);
 expect(view.zoom).toBe(15);
 await expect(page.locator('.kfc-map-pin.is-selected')).toBeVisible();
});

test('homepage sections follow an editorial discovery sequence and stay responsive',async({page})=>{
 for(const width of [320,360,375,390,430,768,900,1024,1440]){
  await page.setViewportSize({width,height:900});
  await page.goto('/');
  await expect(page.getByRole('heading',{name:/Good things are worth gathering for/i})).toBeVisible();
  const layout=await page.evaluate(()=>({
   documentWidth:document.documentElement.scrollWidth,
   viewportWidth:document.documentElement.clientWidth,
   sections:['.home-signature-section','.home-category-section','.home-story-section','.home-branch-section'].map(selector=>({selector,top:document.querySelector(selector)?.getBoundingClientRect().top??-1})),
   cards:Array.from(document.querySelectorAll('.home-feature-card')).map(node=>({width:node.getBoundingClientRect().width,height:node.getBoundingClientRect().height}))
  }));
  expect(layout.documentWidth).toBeLessThanOrEqual(layout.viewportWidth);
  expect(layout.sections.map(section=>section.selector)).toEqual(['.home-signature-section','.home-category-section','.home-story-section','.home-branch-section']);
  expect(layout.sections.every((section,index)=>section.top>=0&&(index===0||section.top>layout.sections[index-1].top))).toBe(true);
  expect(layout.cards).toHaveLength(3);
  expect(layout.cards.every(card=>card.width>0&&card.height>=250)).toBe(true);
 }
 await page.setViewportSize({width:1440,height:900});
 await page.goto('/');
 await expect(page.getByRole('heading',{name:/Eleven herbs/i})).toBeVisible();
 await expect(page.getByRole('heading',{name:/Where should we meet you/i})).toBeVisible();
 await expect(page.getByText(/Google Play link to confirm/i)).toHaveCount(0);
});

test('Glovo catalogue images request responsive source widths and natural sizing',async({page})=>{
 await page.goto('/menu');
 const image=page.locator('.menu-card img[src*="glovo.dhmedia.io"]').first();
 await expect(image).toBeVisible();
 await expect.poll(()=>image.evaluate(node=>node.srcset)).toContain('640w');
 await expect.poll(()=>image.evaluate(node=>node.srcset)).toContain('1280w');
 await expect(image).toHaveAttribute('width','960');
 await expect(image).toHaveAttribute('height','720');
 await expect(image).toHaveAttribute('sizes',/25vw/);
 await expect(image).toHaveAttribute('decoding','async');
});
