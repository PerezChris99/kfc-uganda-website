import {createHash} from 'node:crypto';
import process from 'node:process';
import {access,mkdir,readFile,writeFile} from 'node:fs/promises';
import {dirname,resolve} from 'node:path';
import {loadEnv} from 'vite';

const env=loadEnv('production',process.cwd(),'VITE_');
const rawSiteUrl=env.VITE_SITE_URL||'https://kfc-uganda-web.netlify.app';
const siteUrl=rawSiteUrl.endsWith('/')?rawSiteUrl.slice(0,-1):rawSiteUrl;
const indexable=env.VITE_SITE_INDEXABLE==='true';
const out=resolve(process.cwd(),'dist');
const indexPath=resolve(out,'index.html');
await access(indexPath);
const menu=JSON.parse(await readFile(resolve(process.cwd(),'src/data/menu.json'),'utf8'));
const offers=JSON.parse(await readFile(resolve(process.cwd(),'src/data/offers.json'),'utf8'));
const catalogueItems=Array.isArray(menu.items)?menu.items:[];
if(catalogueItems.length<=60)throw new Error('Menu catalogue is incomplete: expected more than 60 records, found '+catalogueItems.length+'.');
if(new Set(catalogueItems.map(item=>item.slug)).size!==catalogueItems.length)throw new Error('Menu catalogue contains duplicate slugs.');
if(!Array.isArray(offers)||offers.length<5)throw new Error('Offers reference data is missing or incomplete.');
if(new Set(offers.map(offer=>offer.id)).size!==offers.length)throw new Error('Offers data contains duplicate ids.');
if(new Set(offers.map(offer=>offer.imageUrl)).size!==offers.length)throw new Error('Offers data reuses a product image; each highlight must have its own image.');
for(const offer of offers){
 if(!offer.imageUrl||!offer.source?.url||!offer.retrievedAt||!offer.status||!Object.hasOwn(offer,'startsAt')||!Object.hasOwn(offer,'endsAt'))throw new Error('Offer '+(offer.id||'(unknown)')+' is missing its image or source/date provenance.');
 const sourceItem=catalogueItems.find(item=>item.slug===offer.id);
 if(!sourceItem||sourceItem.imageUrl!==offer.imageUrl)throw new Error('Offer '+offer.id+' does not match its menu item image source.');
}
const buildTime=Date.now();
const activeOffers=offers.filter(offer=>{
 if(!offer.imageUrl||offer.status==='expired')return false;
 const start=offer.startsAt?Date.parse(offer.startsAt):null;
 const end=offer.endsAt?Date.parse(offer.endsAt):null;
 return(!Number.isFinite(start)||start<=buildTime)&&(!Number.isFinite(end)||end>=buildTime);
});
const pageCount=n=>{if(!n)return 1;const pages=Math.ceil(n/12),remainder=n%12;return pages>1&&remainder>0&&remainder<3?pages-1:pages;};
const total=pageCount(catalogueItems.length);
const slicePage=(rows,page)=>{if(rows.length<=12)return rows;const remainder=rows.length%12,lastSize=page===total&&total<Math.ceil(rows.length/12)?12+remainder:12;return rows.slice((page-1)*12,(page-1)*12+lastSize);};
const esc=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const escapeXml=esc;
const money=value=>'USh '+Number(value).toLocaleString('en-UG');
const range=(values,value)=>values&&values[0]!==values[1]?money(values[0])+'–'+money(values[1]):money(value);
const shell=await readFile(indexPath,'utf8');
function documentPage(route,title,description,body,previous=null,next=null){
 let html=shell.replace('<div id="root"></div>','<div id="root">'+body+'</div>');
 const canonicalStart=html.indexOf('<link rel="canonical"');
 if(canonicalStart>=0){const end=html.indexOf('>',canonicalStart)+1;html=html.slice(0,canonicalStart)+'<link rel="canonical" href="'+esc(siteUrl+route)+'" />'+html.slice(end);}
 const titleStart=html.indexOf('<title>'),titleEnd=html.indexOf('</title>',titleStart);
 if(titleStart>=0&&titleEnd>titleStart)html=html.slice(0,titleStart)+'<title>'+esc(title)+'</title>'+html.slice(titleEnd+8);
 const descStart=html.indexOf('<meta name="description"');
 if(descStart>=0){const end=html.indexOf('>',descStart)+1;html=html.slice(0,descStart)+'<meta name="description" content="'+esc(description)+'" />'+html.slice(end);}
 const links=[];
 if(previous)links.push('<link rel="prev" href="'+esc(siteUrl+previous)+'" />');
 if(next)links.push('<link rel="next" href="'+esc(siteUrl+next)+'" />');
 if(links.length){const pos=html.indexOf('</head>');html=html.slice(0,pos)+links.join('')+html.slice(pos);}
 return html;
}
async function writeRoute(route,html){
 const relative=route.split('/').filter(Boolean).join('/');
 const path=resolve(out,relative,'index.html');
 await mkdir(dirname(path),{recursive:true});
 await writeFile(path,html,'utf8');
}
function header(localized=false){
 const root=localized?'/lg':'';
 const home=localized?'/lg/':'/';
 return '<header class="static-fallback-header"><a href="'+home+'" aria-label="KFC Uganda home">KFC <span>UGANDA</span></a><nav aria-label="Main navigation"><a href="'+root+'/menu/">Menu</a><a href="'+root+'/offers/">Offers</a><a href="'+root+'/locations/">Locations</a><a href="'+root+'/story/">Our story</a></nav></header>';
}
const footer='<footer class="static-fallback-footer"><span>© '+new Date().getFullYear()+' KFC Uganda concept build.</span><p class="footer-credit">Built by <a href="https://kweeziperez.com" target="_blank" rel="noopener noreferrer">Perez <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false"><path d="M6 3H3v10h10v-3M8 2h6v6M14 2 7 9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a></p></footer>';
function card(item,index,localized=false){
 const root=localized?'/lg/menu/':'/menu/';
 const delta=item.mealPrice!==undefined?item.mealPrice-item.price:null;
 const meal=item.mealPrice===undefined?'':'<span class="price-chip price-chip--meal"><small>Meal'+(delta>0?' +'+money(delta):'')+'</small><strong>'+(item.mealPriceRange?range(item.mealPriceRange,item.mealPrice):money(item.mealPrice))+'</strong></span>';
 const url=root+encodeURIComponent(item.slug)+'/';
 const image=item.imageUrl
  ?'<img src="'+esc(item.imageUrl)+'" alt="KFC '+esc(item.name)+' product photograph" width="320" height="320" loading="'+(index<4?'eager':'lazy')+'" decoding="async" />'
  :'<div class="menu-card-image-fallback" role="img" aria-label="'+esc(item.name)+' product photograph unavailable"><span>Product photo unavailable</span></div>';
 return '<article class="card menu-card"><a class="menu-card-image-link" href="'+url+'" aria-label="View '+esc(item.name)+'"><div class="menu-card-image">'+image+'</div></a><div class="menu-card-content"><div class="menu-card-meta"><span>'+esc(item.category)+'</span></div><h3><a href="'+url+'">'+esc(item.name)+'</a></h3>'+(item.description?'<p class="menu-card-description">'+esc(item.description)+'</p>':'')+'<div class="menu-card-prices"><span class="price-chip"><small>Only</small><strong>'+range(item.priceRange,item.price)+'</strong></span>'+meal+'</div><a class="menu-card-cta" href="'+url+'">View item <span aria-hidden="true">↗</span></a></div></article>';
}
function pageLinks(page,localized=false){
 if(total<=1)return '';
 const root=localized?'/lg/menu/':'/menu/';
 const prev=page===1?'<span class="pagination-step" aria-disabled="true">Previous</span>':'<a class="pagination-step" href="'+(page===2?root:root+'page/'+(page-1)+'/')+'">Previous</a>';
 const next=page===total?'<span class="pagination-step" aria-disabled="true">Next</span>':'<a class="pagination-step" href="'+root+'page/'+(page+1)+'/">Next</a>';
 const nums=Array.from({length:total},(_,i)=>i+1).map(n=>n===page?'<span aria-current="page">'+n+'</span>':'<a href="'+(n===1?root:root+'page/'+n+'/')+'">'+n+'</a>').join('');
 return '<nav class="catalogue-pagination" aria-label="Menu pagination">'+prev+'<div class="pagination-pages">'+nums+'</div><span class="pagination-status">Page '+page+' of '+total+'</span>'+next+'</nav>';
}

function menuPage(page,localized=false){
 const rows=slicePage(catalogueItems,page);
 const categories=menu.categoryOrder.filter(name=>rows.some(item=>item.category===name));
 const groups=categories.map(name=>{
  const matches=rows.filter(item=>item.category===name);
  const count=menu.items.filter(item=>item.category===name).length;
  const description=menu.categoryDescriptions?.[name]||'';
  return '<section class="menu-grid-category"><header class="menu-category-heading"><div><h3>'+esc(name)+'</h3>'+(description?'<p>'+esc(description)+'</p>':'')+'</div><span>'+count+' items</span></header><div class="menu-grid menu-grid--inner">'+matches.map(item=>card(item,rows.indexOf(item),localized)).join('')+'</div></section>';
 }).join('');
 const missing=menu.items.filter(item=>!item.imageUrl);
 const missingList=missing.length?'<details class="catalogue-missing-photos"><summary>'+missing.length+' listed products awaiting distinct verified photography</summary><ul>'+missing.map(item=>'<li><span>'+esc(item.name)+'</span><span>'+range(item.priceRange,item.price)+'</span></li>').join('')+'</ul></details>':'';
 const body=header(localized)+'<main class="page-shell catalogue-page static-menu-page"><header class="section-heading"><p class="eyebrow">The KFC Uganda menu</p><h1>Good things, made to share.</h1><p>Explore a composite KFC Uganda menu reference. Branch availability and prices may change.</p></header><p class="catalogue-price-note">'+esc(menu.priceNotice)+'</p><p class="catalogue-source-note">JavaScript is disabled: category filters and search are unavailable. Numbered pagination and item links below work without JavaScript.</p><div class="catalogue-result-bar"><p>Showing '+rows.length+' of '+catalogueItems.length+' catalogue items</p></div><section class="menu-section" aria-labelledby="static-menu-heading"><div class="menu-section-heading"><div><p class="eyebrow">Browse the menu</p><h2 id="static-menu-heading">The menu, category by category.</h2></div><span>'+catalogueItems.length+' catalogue items</span></div><div class="menu-grid">'+groups+'</div></section>'+missingList+pageLinks(page,localized)+'</main>'+footer;
 const path=localized?(page===1?'/lg/menu/':'/lg/menu/page/'+page+'/'):(page===1?'/menu/':'/menu/page/'+page+'/');
 const prev=page>1?(localized?(page===2?'/lg/menu/':'/lg/menu/page/'+(page-1)+'/'):(page===2?'/menu/':'/menu/page/'+(page-1)+'/')):null;
 const next=page<total?(localized?'/lg/menu/page/'+(page+1)+'/':'/menu/page/'+(page+1)+'/'):null;
 return {path,html:documentPage(path,'KFC Uganda Menu — Page '+page,'Browse KFC Uganda menu items with reference prices and product photos.',body,prev,next)};
}
function offerPage(localized=false){
 const cards=activeOffers.map((item,index)=>{
  const price=item.priceRange?range(item.priceRange,item.price):money(item.price);
  return '<article class="card menu-card offer-card"><div class="menu-card-image"><img src="'+esc(item.imageUrl)+'" alt="KFC '+esc(item.title)+' product photograph" width="320" height="320" loading="'+(index<4?'eager':'lazy')+'" decoding="async" /></div><div class="menu-card-content"><div class="menu-card-meta"><span>'+esc(item.badge)+'</span></div><h3>'+esc(item.title)+'</h3><p class="menu-card-description">'+esc(item.description)+'</p><div class="menu-card-prices"><span class="price-chip"><small>Reference</small><strong>'+price+'</strong></span></div><a class="menu-card-cta" href="'+(localized?'/lg/menu/':'/menu/')+encodeURIComponent(item.id)+'/">View menu item <span aria-hidden="true">↗</span></a><small class="offer-source">'+esc(item.sourceNote)+'</small></div></article>';
 }).join('');
 const body=header+'<main class="page-shell catalogue-page static-menu-page"><header class="section-heading"><p class="eyebrow">Menu inspiration</p><h1>Favourites worth gathering for.</h1><p>A small selection of KFC Uganda menu favourites from a Kampala marketplace reference.</p></header><p class="catalogue-price-note">'+esc(menu.priceNotice)+'</p><p class="catalogue-source-note">JavaScript is disabled: search is unavailable. These are sourced menu references, not live discounts or redeemable promotions.</p><div class="catalogue-result-bar"><p>Showing '+activeOffers.length+' menu references</p></div><section class="menu-section"><div class="menu-section-heading"><div><p class="eyebrow">KFC favourites</p><h2>Discover a favourite.</h2></div></div><div class="menu-grid">'+cards+'</div></section></main>'+footer;
 const path=localized?'/lg/offers/':'/offers/';
 return {path,html:documentPage(path,'KFC Uganda Favourites','Discover KFC Uganda menu favourites and reference pricing.',body)};
}
function itemPage(item,localized=false){
 const path=(localized?'/lg':'')+'/menu/'+encodeURIComponent(item.slug)+'/';
 const image=item.imageUrl
  ?'<img src="'+esc(item.imageUrl)+'" alt="KFC '+esc(item.name)+' product photograph" width="960" height="720" style="width:100%;aspect-ratio:4/3;object-fit:cover" />'
  :'<div class="menu-card-image-fallback" role="img" aria-label="'+esc(item.name)+' product photograph unavailable"><span>Product photo unavailable</span></div>';
 const body=header(localized)+'<main class="page-shell catalogue-page static-item-page"><p class="eyebrow">'+esc(item.category)+'</p><h1>'+esc(item.name)+'</h1><p class="catalogue-price-note">'+esc(menu.priceNotice)+'</p><div class="item-detail-grid">'+image+'<div class="stack item-purchase-panel"><p class="eyebrow">Reference menu price</p><p class="price item-total">'+range(item.priceRange,item.price)+'</p>'+(item.mealPrice!==undefined?'<p>Meal option: '+(item.mealPriceRange?range(item.mealPriceRange,item.mealPrice):money(item.mealPrice))+'</p>':'')+(item.description?'<p>'+esc(item.description)+'</p>':'')+'<p class="muted">Confirm current availability, price and product contents with your selected branch.</p><a class="button button--secondary" href="'+(localized?'/lg/menu/':'/menu/')+'">Back to menu</a></div></div></main>'+footer;
 return {path,html:documentPage(path,item.name+' — KFC Uganda','KFC Uganda menu reference for '+item.name+'.',body)};
}
const generated=[];
for(let page=1;page<=total;page++)generated.push(menuPage(page,false),menuPage(page,true));
generated.push(offerPage(false),offerPage(true));
for(const item of catalogueItems)generated.push(itemPage(item,false),itemPage(item,true));
await Promise.all(generated.map(entry=>writeRoute(entry.path,entry.html)));

const fixed=['/','/menu/','/offers/','/locations/','/story/','/account/','/legal/','/privacy/','/terms/','/cookies/','/delivery/','/refunds/','/allergens/','/accessibility/','/legal-notice/'];
const menuPages=Array.from({length:total},(_,i)=>i===0?'/menu/':'/menu/page/'+(i+1)+'/');
const localizedMenuPages=menuPages.map(route=>'/lg'+route);
const productPages=catalogueItems.map(item=>'/menu/'+encodeURIComponent(item.slug)+'/');
const localizedProductPages=productPages.map(route=>'/lg'+route);
const extraRoutes=['/lg/','/lg/offers/','/lg/locations/','/lg/story/'];
const sitemapRoutes=[...new Set([...fixed,...menuPages,...localizedMenuPages,...productPages,...localizedProductPages,...extraRoutes])];
const sitemapEntries=sitemapRoutes.map(route=>'  <url><loc>'+escapeXml(siteUrl+route)+'</loc></url>').join(String.fromCharCode(10));
const sitemap=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',sitemapEntries,'</urlset>',''].join(String.fromCharCode(10));
const robots=indexable?['User-agent: *','Allow: /','Sitemap: '+siteUrl+'/sitemap.xml',''].join(String.fromCharCode(10)):['User-agent: *','Disallow: /',''].join(String.fromCharCode(10));
const html=await readFile(indexPath,'utf8');
const jsonStart=html.indexOf('<script type="application/ld+json">');
const jsonEnd=html.indexOf('</script>',jsonStart);
if(jsonStart<0||jsonEnd<0)throw new Error('Cannot generate site CSP hash: JSON-LD script missing.');
const jsonHash=createHash('sha256').update(html.slice(jsonStart+'<script type="application/ld+json">'.length,jsonEnd)).digest('base64');
const headersPath=resolve(out,'_headers');
let headers=await readFile(headersPath,'utf8');
if(!headers.includes('__KFC_JSONLD_HASH__'))throw new Error('public/_headers is missing the JSON-LD CSP hash placeholder.');
headers=headers.replace('__KFC_JSONLD_HASH__',jsonHash);
await Promise.all([
 writeFile(resolve(out,'sitemap.xml'),sitemap,'utf8'),
 writeFile(resolve(out,'robots.txt'),robots,'utf8'),
 writeFile(headersPath,headers,'utf8')
]);
process.stdout.write('Generated '+generated.length+' static menu, offers and product pages; sitemap covers '+sitemapRoutes.length+' routes; indexing '+(indexable?'enabled':'disabled')+'; refreshed the JSON-LD CSP hash.');
