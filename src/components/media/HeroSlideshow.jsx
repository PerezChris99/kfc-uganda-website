import {useEffect,useRef,useState} from 'react';
import {useReducedMotion} from '../../hooks/useReducedMotion.js';
import Picture from './Picture.jsx';

function decode(src){
 return new Promise(resolve=>{
  if(!src||typeof Image==='undefined'){resolve(false);return;}
  const image=new Image();
  let settled=false;
  const finish=()=>{
   if(settled)return;
   settled=true;
   resolve(image.naturalWidth>0);
  };
  image.decoding='async';
  image.onload=()=>{
   Promise.resolve(image.decode?.()).then(finish,finish);
  };
  image.onerror=()=>{if(!settled){settled=true;resolve(false);}};
  image.src=src;
  if(image.complete)Promise.resolve(image.decode?.()).then(finish,finish);
 });
}

const candidateCache=new WeakMap();
const formatSupport=new Map();

function candidate(slide){
 try{
  const viewportKey=Math.round(window.innerWidth)+'@'+Math.min(window.devicePixelRatio||1,2);
  let variants=candidateCache.get(slide);
  if(!variants){variants=new Map();candidateCache.set(slide,variants);}
  if(variants.has(viewportKey))return variants.get(viewportKey);
  const supports=format=>{
   if(!formatSupport.has(format)){
    const canvas=document.createElement('canvas');
    formatSupport.set(format,canvas.toDataURL('image/'+format).startsWith('data:image/'+format));
   }
   return formatSupport.get(format);
  };
  const sourceSet=supports('avif')?slide.avifSrcSet:(supports('webp')?slide.webpSrcSet:null);
  if(!sourceSet)return slide.src;
  const candidates=sourceSet.split(',').map(entry=>{
   const [url,descriptor]=entry.trim().split(/\s+/);
   return {url,width:Number.parseInt(descriptor,10)||0};
  }).filter(entry=>entry.url&&entry.width>0).sort((a,b)=>a.width-b.width);
  if(!candidates.length)return slide.src;
  const target=Math.min(1920,Math.max(320,Math.ceil(window.innerWidth*Math.min(window.devicePixelRatio||1,2))));
  const selected=(candidates.find(entry=>entry.width>=target)||candidates[candidates.length-1]).url;
  variants.set(viewportKey,selected);
  return selected;
 }catch{return slide.src;}
}

export default function HeroSlideshow({slides,interval=5000}){
 const root=useRef(null);
 const activeIndex=useRef(0);
 const [active,setActive]=useState(0);
 const [previous,setPrevious]=useState(null);
 const [inView,setInView]=useState(true);
 const [tabVisible,setTabVisible]=useState(()=>typeof document==='undefined'||!document.hidden);
 const reduced=useReducedMotion();
 const canAdvance=!reduced&&inView&&tabVisible&&slides.length>1;
 const slide=slides[active]||slides[0];

 useEffect(()=>{activeIndex.current=active;},[active]);

 useEffect(()=>{
  const element=root.current;
  if(!element||!('IntersectionObserver'in window))return undefined;
  const observer=new IntersectionObserver(([entry])=>setInView(entry.isIntersecting),{threshold:.15});
  observer.observe(element);
  return()=>observer.disconnect();
 },[]);

 useEffect(()=>{
  const updateVisibility=()=>setTabVisible(!document.hidden);
  document.addEventListener('visibilitychange',updateVisibility);
  return()=>document.removeEventListener('visibilitychange',updateVisibility);
 },[]);

 useEffect(()=>{
  if(!canAdvance)return undefined;
  let cancelled=false;
  let timer;
  let scanIndex=activeIndex.current;
  const advance=()=>{
   timer=window.setTimeout(async()=>{
    const current=activeIndex.current;
    let nextIndex=(scanIndex+1)%slides.length;
    let loaded=false;
    for(let attempt=0;attempt<slides.length-1;attempt++){
     loaded=await decode(candidate(slides[nextIndex]));
     if(cancelled)return;
     if(loaded)break;
     scanIndex=nextIndex;
     nextIndex=(nextIndex+1)%slides.length;
    }
    if(loaded){
     scanIndex=nextIndex;
     activeIndex.current=nextIndex;
     setPrevious(current);
     setActive(nextIndex);
    }
    // A failed remote image is skipped; the currently visible slide stays up.
    advance();
   },interval);
  };
  advance();
  return()=>{cancelled=true;window.clearTimeout(timer);};
 },[canAdvance,interval,slides]);

 useEffect(()=>{
  if(previous===null)return undefined;
  const timer=window.setTimeout(()=>setPrevious(null),800);
  return()=>window.clearTimeout(timer);
 },[previous]);

 useEffect(()=>{
  if(!slides.length||typeof window==='undefined')return undefined;
  const nextSlide=slides[(active+1)%slides.length];
  if(!nextSlide?.src)return undefined;
  let idleId;
  let timeoutId;
  const preload=()=>decode(candidate(nextSlide));
  if('requestIdleCallback'in window)idleId=window.requestIdleCallback(preload,{timeout:2500});
  else timeoutId=window.setTimeout(preload,900);
  return()=>{
   if(idleId!==undefined&&'cancelIdleCallback'in window)window.cancelIdleCallback(idleId);
   if(timeoutId!==undefined)window.clearTimeout(timeoutId);
  };
 },[active,slides]);

 if(!slide)return null;
 return <div
  ref={root}
  className={'hero-media hero-slideshow '+(reduced?'hero-slideshow--static ':'')+(previous!==null?'is-transitioning':'')}
  style={{backgroundImage:`url("${candidate(slide)}")`,backgroundPosition:slide.objectPosition||'center'}}
 >
  {previous!==null&&slides[previous]&&<div className="hero-slideshow__slide hero-slideshow__slide--previous" aria-hidden="true" style={{'--slide-position':slides[previous].objectPosition||'center','--slide-origin':slides[previous].transformOrigin||'center'}}>
   <Picture src={slides[previous].src} width={1920} height={1080} alt="" loading="eager" sizes="100vw" avifSrcSet={slides[previous].avifSrcSet} webpSrcSet={slides[previous].webpSrcSet}/>
  </div>}
  <div className="hero-slideshow__slide hero-slideshow__slide--active" key={active} style={{'--slide-position':slide.objectPosition||'center','--slide-origin':slide.transformOrigin||'center'}}>
   <Picture src={slide.src} alt={slide.alt} width={1920} height={1080} priority={active===0} loading="eager" sizes="100vw" avifSrcSet={slide.avifSrcSet} webpSrcSet={slide.webpSrcSet}/>
  </div>
  <div className="hero-slideshow__scrim" aria-hidden="true"/>
  {reduced&&<span className="sr-only">Automatic motion is disabled by your reduced-motion preference.</span>}
 </div>;
}
