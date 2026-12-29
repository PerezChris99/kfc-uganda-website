import {createHash} from 'node:crypto';
import {access,readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {loadEnv} from 'vite';

const env=loadEnv('production',process.cwd(),'VITE_');
const siteUrl=(env.VITE_SITE_URL||'https://kfc-uganda-web.netlify.app').replace(/\/+$/,'');
const indexable=env.VITE_SITE_INDEXABLE==='true';
const outputDirectory=resolve(process.cwd(),'dist');
const indexPath=resolve(outputDirectory,'index.html');
await access(indexPath);

const menuFile=JSON.parse(await readFile(resolve(process.cwd(),'src/data/menu.json'),'utf8'));
const fixedRoutes=[
 '/',
 '/menu',
 '/offers',
 '/locations',
 '/story',
 '/account',
 '/legal',
 '/privacy',
 '/terms',
 '/cookies',
 '/delivery',
 '/refunds',
 '/allergens',
 '/accessibility',
 '/legal-notice'
];
const productRoutes=(menuFile.items||[]).filter(item=>item.photo).map(item=>'/menu/'+encodeURIComponent(item.slug));
const englishRoutes=[...new Set([...fixedRoutes,...productRoutes])];
const localizedRoutes=englishRoutes.map(route=>route==='/'?'/lg':'/lg'+route);
const routes=[...new Set([...englishRoutes,...localizedRoutes])];
const escapeXml=value=>String(value)
 .replaceAll('&','&amp;')
 .replaceAll('<','&lt;')
 .replaceAll('>','&gt;')
 .replaceAll('"','&quot;')
 .replaceAll("'","&apos;");
const entries=routes.map(route=>'  <url><loc>'+escapeXml(siteUrl+route)+'</loc></url>').join('\n');
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+entries+'\n</urlset>\n';
const robots=indexable
 ? 'User-agent: *\nAllow: /\nSitemap: '+siteUrl+'/sitemap.xml\n'
 : 'User-agent: *\nDisallow: /\n';

const html=await readFile(indexPath,'utf8');
const jsonLdMatch=html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
if(!jsonLdMatch) throw new Error('Cannot generate the site CSP hash: JSON-LD script was not found.');
const jsonLdHash=createHash('sha256').update(jsonLdMatch[1]).digest('base64');
const headersPath=resolve(outputDirectory,'_headers');
let headers=await readFile(headersPath,'utf8');
if(!headers.includes('__KFC_JSONLD_HASH__')) throw new Error('public/_headers is missing the JSON-LD CSP hash placeholder.');
headers=headers.replace('__KFC_JSONLD_HASH__',jsonLdHash);

await Promise.all([
 writeFile(resolve(outputDirectory,'sitemap.xml'),sitemap,'utf8'),
 writeFile(resolve(outputDirectory,'robots.txt'),robots,'utf8'),
 writeFile(headersPath,headers,'utf8')
]);
process.stdout.write('Generated sitemap for '+routes.length+' routes at '+siteUrl+'; indexing '+(indexable?'enabled':'disabled')+'; refreshed the JSON-LD CSP hash.\n');
