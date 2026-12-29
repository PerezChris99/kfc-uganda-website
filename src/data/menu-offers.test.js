import {describe,expect,it} from 'vitest';
import menu from './menu.json';
import offers from './offers.json';
import {kfcMedia} from '../assets/mediaManifest.js';

describe('menu and offers source data',()=>{
 it('contains the complete 95-record consolidated menu with unique slugs',()=>{
  expect(menu.items).toHaveLength(95);
  expect(new Set(menu.items.map(item=>item.slug)).size).toBe(menu.items.length);
  expect(menu.categoryOrder).toHaveLength(14);
  for(const item of menu.items){
   expect(item.slug).toBeTruthy();
   expect(item.name).toBeTruthy();
   expect(item.category).toBeTruthy();
   expect(Number.isFinite(item.price)).toBe(true);
  }
 });

 it('keeps product photography distinct and records provenance for newly matched images',()=>{
  const photographed=menu.items.filter(item=>item.imageUrl);
  expect(photographed).toHaveLength(68);
  expect(new Set(photographed.map(item=>item.imageUrl)).size).toBe(photographed.length);
  expect(menu.items.filter(item=>!item.imageUrl)).toHaveLength(27);
 });

 it('records the official source for newly matched menu photography',()=>{
  for(const slug of ['9-piece-chicken-bucket','mega-wing-box','chicken-bites-8','boxmaster','3-crispy-strips','4-sticky-wings','mango-krusher']){
   const item=menu.items.find(record=>record.slug===slug);
   expect(item.imageUrl).toMatch(/^https:\/\//);
   expect(item.imageSource?.url).toBe(item.imageUrl);
   expect(item.imageSource?.name).toBeTruthy();
  }
 });

 it('uses unique offer images that match their product catalogue records',()=>{
  expect(offers).toHaveLength(5);
  expect(new Set(offers.map(offer=>offer.id)).size).toBe(offers.length);
  expect(new Set(offers.map(offer=>offer.imageUrl)).size).toBe(offers.length);
  for(const offer of offers){
   const item=menu.items.find(record=>record.slug===offer.id);
   expect(item).toBeDefined();
   expect(item.imageUrl).toBe(offer.imageUrl);
   expect(offer.source.url).toBeTruthy();
   expect(offer.retrievedAt).toBeTruthy();
   expect(offer.status).toBe('menu_reference');
   expect(offer.startsAt).toBeNull();
   expect(offer.endsAt).toBeNull();
  }
 });

 it('keeps the available hero images distinct and sourced',()=>{
  expect(kfcMedia.heroSlides.length).toBeGreaterThanOrEqual(7);
  expect(new Set(kfcMedia.heroSlides.map(slide=>slide.src)).size).toBe(kfcMedia.heroSlides.length);
  for(const slide of kfcMedia.heroSlides){
   expect(slide.src).toMatch(/^https:\/\//);
   expect(slide.avifSrcSet).toContain('1920w');
   expect(slide.webpSrcSet).toContain('1920w');
  }
 });
});
