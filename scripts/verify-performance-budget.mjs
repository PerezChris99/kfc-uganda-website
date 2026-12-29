import {existsSync,readdirSync,readFileSync,statSync} from 'node:fs';
import {isAbsolute,join,relative,resolve} from 'node:path';
import {gzipSync} from 'node:zlib';
import process from 'node:process';

const dist=resolve('dist');
const entryPath=join(dist,'index.html');
const budgets={
 initialJavaScript:220*1024,
 initialCss:100*1024,
 largestJavaScriptChunk:300*1024
};

function fail(message){
 process.stderr.write(`Performance budget failed: ${message}\n`);
 process.exitCode=1;
}

function gzippedSize(file){
 return gzipSync(readFileSync(file),{level:9}).byteLength;
}

function assetsFromHtml(pattern,html){
 return [...html.matchAll(pattern)].map(match=>match[1]).filter(Boolean);
}

function resolveAsset(reference){
 const clean=decodeURIComponent(reference.split('?')[0]).replace(/^\//,'');
 const file=resolve(dist,clean);
 const relativePath=relative(dist,file);
 if(isAbsolute(relativePath)||relativePath.startsWith('..')){
  throw new Error(`Asset escapes dist directory: ${reference}`);
 }
 if(!existsSync(file)||!statSync(file).isFile()){
  throw new Error(`Built asset is missing: ${reference}`);
 }
 return file;
}

if(!existsSync(entryPath)||!statSync(entryPath).isFile()){
 fail('dist/index.html is missing; run the production build first.');
} else {
 const html=readFileSync(entryPath,'utf8');
 const jsRefs=assetsFromHtml(/<script\b[^>]*\bsrc=["']([^"']+\.js(?:\?[^"']*)?)["'][^>]*>/g,html);
 const cssRefs=assetsFromHtml(/<link\b[^>]*\bhref=["']([^"']+\.css(?:\?[^"']*)?)["'][^>]*>/g,html);

 if(!jsRefs.length)fail('no initial JavaScript entry was found in dist/index.html.');
 if(!cssRefs.length)fail('no initial stylesheet was found in dist/index.html.');

 try{
  const initialJs=jsRefs.reduce((total,ref)=>total+gzippedSize(resolveAsset(ref)),0);
  const initialCss=cssRefs.reduce((total,ref)=>total+gzippedSize(resolveAsset(ref)),0);
  const assetsDir=join(dist,'assets');
  const jsChunks=readdirSync(assetsDir).filter(name=>name.endsWith('.js'));
  const largestChunk=jsChunks.reduce((largest,name)=>{
   const size=gzippedSize(join(assetsDir,name));
   return size>largest.size?{name,size}:largest;
  },{name:'',size:0});

  const report=[
   ['Initial JavaScript (gzip)',initialJs,budgets.initialJavaScript],
   ['Initial CSS (gzip)',initialCss,budgets.initialCss],
   [`Largest JavaScript chunk (gzip): ${largestChunk.name}`,largestChunk.size,budgets.largestJavaScriptChunk]
  ];

  for(const [label,size,budget] of report){
   process.stdout.write(`${label}: ${(size/1024).toFixed(1)} KiB / ${(budget/1024).toFixed(0)} KiB\n`);
   if(size>budget)fail(`${label} exceeds its ${(budget/1024).toFixed(0)} KiB limit.`);
  }
 }catch(error){
  fail(error instanceof Error?error.message:String(error));
 }
}
