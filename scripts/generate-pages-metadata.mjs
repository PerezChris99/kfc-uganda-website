import {createHash} from 'node:crypto';
import {Buffer} from 'node:buffer';
import {URL} from 'node:url';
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
const PAGE_SIZE=12;
const total=Math.max(1,Math.ceil(catalogueItems.length/PAGE_SIZE));
const slicePage=(rows,page)=>[...rows].sort((a,b)=>(a.priceRange?.[0]??a.price)-(b.priceRange?.[0]??b.price)||a.name.localeCompare(b.name)).slice((page-1)*PAGE_SIZE,page*PAGE_SIZE);
const esc=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const escapeXml=esc;
const money=value=>'USh '+Number(value).toLocaleString('en-UG');
const range=(values,value)=>values&&values[0]!==values[1]?money(values[0])+'–'+money(values[1]):money(value);

function responsiveGlovoSrcSet(source){
 try{
  const url=new URL(source);
  if(url.hostname!=='glovo.dhmedia.io')return null;
  const transform=url.searchParams.get('t');
  if(!transform)return null;
  const base=JSON.parse(Buffer.from(transform,'base64').toString('utf8'));
  if(!Array.isArray(base)||!base[0]?.resize)return null;
  return [320,640,960,1280].map(width=>{
   const config=JSON.parse(JSON.stringify(base));
   config[0].resize.width=width;
   config[0].resize.height=width;
   const variant=new URL(url);
   variant.searchParams.set('t',Buffer.from(JSON.stringify(config)).toString('base64'));
   return variant.toString()+' '+width+'w';
  }).join(', ');
 }catch{return null;}
}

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
 return '<header class="static-fallback-header"><a href="'+home+'" aria-label="KFC Uganda home">KFC <span>UGANDA</span></a><nav aria-label="Main navigation"><a href="'+home+'">Home</a><a href="'+root+'/menu/">Menu</a><a href="'+root+'/offers/">Offers</a><a href="'+root+'/locations/">Locations</a><a href="'+root+'/story/">Our story</a></nav></header>';
}
const footer='<footer class="static-fallback-footer"><span>© '+new Date().getFullYear()+' KFC Uganda concept build.</span><p class="footer-credit">Built by <a href="https://kweeziperez.com" target="_blank" rel="noopener noreferrer">Perez <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false"><path d="M6 3H3v10h10v-3M8 2h6v6M14 2 7 9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a></p></footer>';
function card(item,index,localized=false,extraClass=''){
 const root=localized?'/lg/menu/':'/menu/';
 const delta=item.mealPrice!==undefined?item.mealPrice-item.price:null;
 const meal=item.mealPrice===undefined?'':'<span class="price-chip price-chip--meal"><small>Meal'+(delta>0?' +'+money(delta):'')+'</small><strong>'+(item.mealPriceRange?range(item.mealPriceRange,item.mealPrice):money(item.mealPrice))+'</strong></span>';
 const url=root+encodeURIComponent(item.slug)+'/';
 const responsiveSet=item.imageUrl?responsiveGlovoSrcSet(item.imageUrl):null;
 const image=item.imageUrl
  ?'<img src="'+esc(item.imageUrl)+'"'+(responsiveSet?' srcset="'+esc(responsiveSet)+'" sizes="(max-width: 479px) 100vw, (max-width: 760px) 50vw, (max-width: 1200px) 33vw, 25vw"':'')+' alt="KFC '+esc(item.name)+' product photograph" width="960" height="960" loading="'+(index<4?'eager':'lazy')+'" decoding="async" />'
  :'<div class="menu-card-image-fallback" role="img" aria-label="'+esc(item.name)+' product photograph unavailable"><span>Product photo unavailable</span></div>';
 return '<article class="card menu-card'+(extraClass?' '+esc(extraClass):'')+'"><a class="menu-card-image-link" href="'+url+'" aria-label="View '+esc(item.name)+'"><div class="menu-card-image">'+image+'</div></a><div class="menu-card-content"><div class="menu-card-meta"><span>'+esc(item.category)+'</span>'+(item.offerBadge?'<span class="source-tag">'+esc(item.offerBadge)+'</span>':'')+'</div><h3><a href="'+url+'">'+esc(item.name)+'</a></h3>'+(item.description?'<p class="menu-card-description">'+esc(item.description)+'</p>':'')+'<div class="menu-card-prices"><span class="price-chip"><small>Only</small><strong>'+range(item.priceRange,item.price)+'</strong></span>'+meal+'</div><a class="menu-card-cta" href="'+url+'">View item <span aria-hidden="true">↗</span></a></div></article>';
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
 const first=(page-1)*PAGE_SIZE+1;
 const last=Math.min(page*PAGE_SIZE,catalogueItems.length);
 const groups=rows.map((item,index)=>card(item,index,localized)).join('');
 const missing=menu.items.filter(item=>!item.imageUrl);
 const missingList=missing.length?'<details class="catalogue-missing-photos"><summary>'+missing.length+' listed products awaiting distinct verified photography</summary><ul>'+missing.map(item=>'<li><span>'+esc(item.name)+'</span><span>'+range(item.priceRange,item.price)+'</span></li>').join('')+'</ul></details>':'';
 const body=header(localized)+'<main class="page-shell catalogue-page static-menu-page"><header class="section-heading"><p class="eyebrow">The KFC Uganda menu</p><h1>Explore the menu</h1><p>'+catalogueItems.length+' KFC Uganda favorites, sorted by reference price.</p></header><noscript><p class="catalogue-source-note">JavaScript is disabled; interactive search and category filters are unavailable. Use the numbered pages to browse.</p></noscript><div class="catalogue-result-bar"><p>Showing '+first+'–'+last+' of '+catalogueItems.length+' products</p></div><section class="menu-section" aria-label="KFC Uganda menu"><div class="menu-grid">'+groups+'</div></section>'+missingList+pageLinks(page,localized)+'</main>'+footer;
 const path=localized?(page===1?'/lg/menu/':'/lg/menu/page/'+page+'/'):(page===1?'/menu/':'/menu/page/'+page+'/');
 const prev=page>1?(localized?(page===2?'/lg/menu/':'/lg/menu/page/'+(page-1)+'/'):(page===2?'/menu/':'/menu/page/'+(page-1)+'/')):null;
 const next=page<total?(localized?'/lg/menu/page/'+(page+1)+'/':'/menu/page/'+(page+1)+'/'):null;
 return {path,html:documentPage(path,'KFC Uganda Menu — Page '+page,'Browse KFC Uganda menu items with reference prices and product photos.',body,prev,next)};
}
function offerPage(localized=false){
 const sortedOffers=activeOffers.map((offer,index)=>{
  const item=catalogueItems.find(entry=>entry.slug===offer.id);
  if(!item||!item.imageUrl||item.imageUrl!==offer.imageUrl)throw new Error('Offer '+offer.id+' cannot be rendered as its matching menu item.');
  return {offer,item,index};
 }).sort((a,b)=>(a.item.priceRange?.[0]??a.item.price)-(b.item.priceRange?.[0]??b.item.price)||a.item.name.localeCompare(b.item.name));
 const cards=sortedOffers.map(({offer,item,index})=>card({...item,name:offer.title||item.name,description:offer.description||item.description,offerBadge:offer.badge},index,localized)).join('');
 const body=header(localized)+'<main class="page-shell catalogue-page static-menu-page offers-page"><header class="section-heading"><p class="eyebrow">KFC Uganda · Offers</p><h1>Explore the offers</h1><p>'+activeOffers.length+' selected KFC Uganda favorites, sorted by reference price.</p></header><noscript><p class="catalogue-source-note">JavaScript is disabled; interactive search and category filters are unavailable.</p></noscript><div class="catalogue-result-bar"><p>Showing '+activeOffers.length+' of '+activeOffers.length+' menu references</p></div><section class="menu-section" aria-label="KFC Uganda offers"><div class="menu-grid">'+cards+'</div></section></main>'+footer;
 const path=localized?'/lg/offers/':'/offers/';
 return {path,html:documentPage(path,'KFC Uganda Offers','Browse selected KFC Uganda menu favourites and reference prices.',body)};
}
function itemPage(item,localized=false){
 const path=(localized?'/lg':'')+'/menu/'+encodeURIComponent(item.slug)+'/';
 const responsiveSet=item.imageUrl?responsiveGlovoSrcSet(item.imageUrl):null;
 const image=item.imageUrl
  ?'<img src="'+esc(item.imageUrl)+'"'+(responsiveSet?' srcset="'+esc(responsiveSet)+'" sizes="(max-width: 720px) 100vw, 50vw"':'')+' alt="KFC '+esc(item.name)+' product photograph" width="960" height="720" loading="eager" decoding="async" style="width:100%;aspect-ratio:4/3;object-fit:cover" />'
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
const bootstrapStart=html.indexOf('<script>');
const bootstrapEnd=html.indexOf('</script>',bootstrapStart);
if(bootstrapStart<0||bootstrapEnd<0||bootstrapStart>jsonStart)throw new Error('Cannot generate site CSP hash: theme/locale bootstrap script missing.');
const bootstrapHash=createHash('sha256').update(html.slice(bootstrapStart+'<script>'.length,bootstrapEnd)).digest('base64');
const headersPath=resolve(out,'_headers');
let headers=await readFile(headersPath,'utf8');
if(!headers.includes('__KFC_JSONLD_HASH__')||!headers.includes('__KFC_BOOTSTRAP_HASH__'))throw new Error('public/_headers is missing an inline script CSP hash placeholder.');
headers=headers.replace('__KFC_JSONLD_HASH__',jsonHash).replace('__KFC_BOOTSTRAP_HASH__',bootstrapHash);
await Promise.all([
 writeFile(resolve(out,'sitemap.xml'),sitemap,'utf8'),
 writeFile(resolve(out,'robots.txt'),robots,'utf8'),
 writeFile(headersPath,headers,'utf8')
]);
process.stdout.write('Generated '+generated.length+' static menu, offers and product pages; menu pagination uses '+PAGE_SIZE+' products across '+total+' pages; sitemap covers '+sitemapRoutes.length+' routes; indexing '+(indexable?'enabled':'disabled')+'; refreshed the JSON-LD CSP hash.');
