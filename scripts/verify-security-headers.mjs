import {createHash} from 'node:crypto';
import {readFile,stat} from 'node:fs/promises';
import {resolve} from 'node:path';
import process from 'node:process';

const dist=resolve(process.cwd(),'dist');
const html=await readFile(resolve(dist,'index.html'),'utf8');
const headers=await readFile(resolve(dist,'_headers'),'utf8');
const headerLine=headers.split(/\r?\n/).find(line=>line.trimStart().startsWith('Content-Security-Policy:'));
if(!headerLine)throw new Error('Generated _headers has no Content-Security-Policy.');
const csp=headerLine.slice(headerLine.indexOf(':')+1).trim();
const directive=name=>csp.split(';').map(part=>part.trim()).find(part=>part.startsWith(name+' '))||'';
const required=[
 ['default-src',"'self'"],
 ['base-uri',"'self'"],
 ['object-src',"'none'"],
 ['frame-ancestors',"'none'"],
 ['form-action',"'self'"],
 ['script-src-attr',"'none'"],
 ['img-src','https://tile.openstreetmap.org'],
 ['connect-src','https://router.project-osrm.org'],
 ['connect-src','https://nominatim.openstreetmap.org']
];
for(const [name,value] of required){
 if(!directive(name).split(/\s+/).includes(value))throw new Error('CSP is missing '+name+' '+value+'.');
}
const scriptSource=directive('script-src');
if(!scriptSource||scriptSource.includes("'unsafe-inline'")||scriptSource.includes("'unsafe-eval'"))throw new Error('script-src must not allow unsafe inline scripts or eval.');
const bootstrapStart=html.indexOf('<script>');
const bootstrapEnd=html.indexOf('</script>',bootstrapStart);
const jsonStart=html.indexOf('<script type="application/ld+json">');
const jsonEnd=html.indexOf('</script>',jsonStart);
if(bootstrapStart<0||bootstrapEnd<0||jsonStart<0||jsonEnd<0)throw new Error('The theme bootstrap or JSON-LD script is missing.');
const bootstrapHash=createHash('sha256').update(html.slice(bootstrapStart+'<script>'.length,bootstrapEnd)).digest('base64');
const jsonHash=createHash('sha256').update(html.slice(jsonStart+'<script type="application/ld+json">'.length,jsonEnd)).digest('base64');
for(const hash of [bootstrapHash,jsonHash]){
 if(!scriptSource.includes("'sha256-"+hash+"'"))throw new Error('script-src does not authorise an exact inline script hash.');
}
if(headers.includes('__KFC_'))throw new Error('Unresolved CSP build placeholder remains in dist/_headers.');
if(!headers.includes('/assets/*')||!headers.includes('max-age=31536000, immutable'))throw new Error('Static fingerprinted assets must be immutable-cached.');
await Promise.all(['menu/index.html','offers/index.html'].map(async path=>{
 await stat(resolve(dist,path));
}));
process.stdout.write('Security header checks passed: strict script hashes, no inline handlers/eval, safe embedding policy, approved map endpoints and immutable assets.');
