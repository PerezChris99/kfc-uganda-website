import process from 'node:process';
import {readFile,access} from 'node:fs/promises';
import {join,resolve} from 'node:path';

const root=process.cwd();
const dist=resolve(root,'dist');
const menu=JSON.parse(await readFile(join(root,'src/data/menu.json'),'utf8'));
const offers=JSON.parse(await readFile(join(root,'src/data/offers.json'),'utf8'));
const items=menu.items||[];
const photographed=items.filter(item=>item.imageUrl).length;
const missing=items.length-photographed;
const PAGE_SIZE=12;
const pages=Math.max(1,Math.ceil(items.length/PAGE_SIZE));
const routeFor=page=>page===1?join(dist,'menu','index.html'):join(dist,'menu','page',String(page),'index.html');
let totalCards=0,totalImages=0,totalFallbacks=0;
const seenSlugs=new Set();
for(let page=1;page<=pages;page++){
 const html=await readFile(routeFor(page),'utf8');
 const cards=(html.match(/<article class="card menu-card">/g)||[]).length;
 const images=(html.match(/<img src=/g)||[]).length;
 const fallbacks=(html.match(/class="menu-card-image-fallback"/g)||[]).length;
 const expected=Math.min(PAGE_SIZE,items.length-(page-1)*PAGE_SIZE);
 if(cards!==expected)throw new Error('Static menu page '+page+' card mismatch: expected '+expected+', found '+cards+'.');
 if(!html.includes('JavaScript is disabled'))throw new Error('Static menu page '+page+' is missing its no-JavaScript notice.');
 if(!html.includes('rel="canonical"'))throw new Error('Static menu page '+page+' is missing canonical metadata.');
 const productImageTags=[...html.matchAll(/<img\\b[^>]*>/g)].map(match=>match[0]);
 for(const imageTag of productImageTags.filter(tag=>tag.includes('glovo.dhmedia.io'))){
  if(!imageTag.includes('srcset=')||!imageTag.includes('1280w')||!imageTag.includes('sizes='))throw new Error('Static menu page '+page+' contains a Glovo image without responsive high-resolution candidates.');
 }
 const linkedSlugs=[...html.matchAll(/<article class="card menu-card">[\s\S]*?href="\/menu\/([^"/]+)\//g)].map(match=>decodeURIComponent(match[1]));
 const uniqueSlugs=new Set(linkedSlugs);
 if(uniqueSlugs.size!==cards)throw new Error('Static menu page '+page+' has missing or duplicate product links.');
 for(const slug of uniqueSlugs){
  if(seenSlugs.has(slug))throw new Error('Product '+slug+' appears on more than one static menu page.');
  seenSlugs.add(slug);
 }
 totalCards+=cards;totalImages+=images;totalFallbacks+=fallbacks;
}
if(totalCards!==items.length)throw new Error('Static menu cards mismatch: expected '+items.length+', found '+totalCards+'.');
if(seenSlugs.size!==items.length)throw new Error('Static menu links do not cover every product exactly once.');
if(totalImages!==photographed)throw new Error('Static menu image count mismatch: expected '+photographed+', found '+totalImages+'.');
if(totalFallbacks!==missing)throw new Error('Static menu fallback count mismatch: expected '+missing+', found '+totalFallbacks+'.');
for(const item of items){
 const detail=join(dist,'menu',encodeURIComponent(item.slug),'index.html');
 try{await access(detail);}catch{throw new Error('Static product detail is missing for '+item.slug+'.');}
}
const offersHtml=await readFile(join(dist,'offers','index.html'),'utf8');
const offerCards=(offersHtml.match(/<article class="card menu-card">/g)||[]).length;
const offerImages=(offersHtml.match(/<article class="card menu-card">[\s\S]*?<img src=/g)||[]).length;
if(offerCards!==offers.length)throw new Error('Static offers card mismatch: expected '+offers.length+', found '+offerCards+'.');
for(const imageTag of [...offersHtml.matchAll(/<img\\b[^>]*>/g)].map(match=>match[0]).filter(tag=>tag.includes('glovo.dhmedia.io'))){
 if(!imageTag.includes('srcset=')||!imageTag.includes('1280w')||!imageTag.includes('sizes='))throw new Error('Static offers page contains a Glovo image without responsive high-resolution candidates.');
}
if(offerImages!==offers.length)throw new Error('Static offers image-card mismatch: expected '+offers.length+', found '+offerImages+'.');
if(offersHtml.includes('not active discounts or redeemable promotions'))throw new Error('Static offers page still includes a removed promotional disclaimer.');
if(!offersHtml.includes('<h1>Explore the offers</h1>'))throw new Error('Static offers page is missing the shared catalogue heading.');
if(!offersHtml.includes('class="menu-grid"')||offersHtml.includes('menu-toolbar')||offersHtml.includes('offer-card'))throw new Error('Static offers page does not match the shared menu catalogue layout.');
const sitemap=await readFile(join(dist,'sitemap.xml'),'utf8');
for(const item of items){
 const route='/menu/'+encodeURIComponent(item.slug)+'/';
 if(!sitemap.includes(route))throw new Error('Sitemap is missing product route '+route+'.');
}
for(let page=2;page<=pages;page++)if(!sitemap.includes('/menu/page/'+page+'/'))throw new Error('Sitemap is missing menu page '+page+'.');
process.stdout.write('Static catalogue verification passed: '+items.length+' unique menu cards across '+pages+' pages ('+PAGE_SIZE+' per page, last page '+(items.length%PAGE_SIZE||PAGE_SIZE)+'); '+totalImages+' product images; '+totalFallbacks+' explicit photo fallbacks; '+items.length+' product detail documents; '+offerCards+' image-backed offer cards; sitemap route coverage verified.');
