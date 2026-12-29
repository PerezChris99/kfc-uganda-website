import {useEffect,useRef,useState} from 'react';
import {useReducedMotion} from '../../hooks/useReducedMotion.js';
import Picture from './Picture.jsx';

function lowBandwidthDevice(){
 if(typeof navigator==='undefined')return false;
 const connection=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
 return Boolean(connection?.saveData)||['slow-2g','2g','3g'].includes(connection?.effectiveType)||(typeof navigator.deviceMemory==='number'&&navigator.deviceMemory<=4);
}

function decode(src){
 return new Promise(resolve=>{
  if(!src||typeof Image==='undefined'){resolve();return;}
  const image=new Image();
  image.decoding='async';
  image.onload=()=>{
   (image.decode?.()||Promise.resolve()).catch(()=>{}).finally(resolve);
  };
  image.onerror=resolve;
  image.src=src;
  if(image.complete)(image.decode?.()||Promise.resolve()).catch(()=>{}).finally(resolve);
 });
}

function candidate(slide){
 try{
  const canvas=document.createElement('canvas');
  const supports=format=>canvas.toDataURL('image/'+format).startsWith('data:image/'+format);
  const sourceSet=supports('avif')?slide.avifSrcSet:(supports('webp')?slide.webpSrcSet:null);
  return sourceSet?sourceSet.split(',').slice(-1)[0].trim().split(/\s+/)[0]:slide.src;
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
 const skipPrefetch=lowBandwidthDevice();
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
  const timer=window.setInterval(()=>{
   const current=activeIndex.current;
   const nextIndex=(current+1)%slides.length;
   activeIndex.current=nextIndex;
   setPrevious(current);
   setActive(nextIndex);
  },interval);
  return()=>window.clearInterval(timer);
 },[canAdvance,interval,slides.length]);

 useEffect(()=>{
  if(previous===null)return undefined;
  const timer=window.setTimeout(()=>setPrevious(null),800);
  return()=>window.clearTimeout(timer);
 },[previous]);

 useEffect(()=>{
  if(skipPrefetch||!slides.length||typeof window==='undefined')return undefined;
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
 },[active,slides,skipPrefetch]);

 if(!slide)return null;
 return <div ref={root} className={'hero-media hero-slideshow '+(reduced?'hero-slideshow--static ':'')+(previous!==null?'is-transitioning':'')}>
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
