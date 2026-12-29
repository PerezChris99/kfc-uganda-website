import {useEffect,useRef,useState} from 'react';
import {useReducedMotion} from '../../hooks/useReducedMotion.js';
import Picture from './Picture.jsx';

function prefersPosterOnly(){
 if(typeof navigator==='undefined')return true;
 const connection=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
 const slowNetwork=Boolean(connection?.saveData)||['slow-2g','2g','3g'].includes(connection?.effectiveType);
 const lowMemory=typeof navigator.deviceMemory==='number'&&navigator.deviceMemory<=4;
 return slowNetwork||lowMemory;
}

function decodeImage(source){
 return new Promise(resolve=>{
  if(!source||typeof Image==='undefined'){resolve();return;}
  const image=new Image();
  image.decoding='async';
  image.onload=()=>{const decoded=typeof image.decode==='function'?image.decode():Promise.resolve();decoded.catch(()=>{}).finally(resolve);};
  image.onerror=resolve;
  image.src=source;
  if(image.complete){const decoded=typeof image.decode==='function'?image.decode():Promise.resolve();decoded.catch(()=>{}).finally(resolve);}
 });
}

export default function HeroSlideshow({slides,interval=7000}){
 const rootRef=useRef(null);
 const [active,setActive]=useState(0);
 const [previous,setPrevious]=useState(null);
 const [paused,setPaused]=useState(false);
 const [inView,setInView]=useState(true);
 const [tabVisible,setTabVisible]=useState(()=>typeof document==='undefined'||!document.hidden);
 const reduced=useReducedMotion();
 const posterOnly=prefersPosterOnly()||reduced;
 const canAdvance=!posterOnly&&!paused&&inView&&tabVisible&&slides.length>1;
 const slide=slides[active];

 useEffect(()=>{
  const node=rootRef.current;
  if(!node||!('IntersectionObserver'in window))return undefined;
  const observer=new IntersectionObserver(([entry])=>setInView(entry.isIntersecting),{threshold:.15});
  observer.observe(node);
  return()=>observer.disconnect();
 },[]);

 useEffect(()=>{
  const onVisibility=()=>setTabVisible(!document.hidden);
  document.addEventListener('visibilitychange',onVisibility);
  return()=>document.removeEventListener('visibilitychange',onVisibility);
 },[]);

 useEffect(()=>{
  if(!canAdvance)return undefined;
  const timer=window.setTimeout(()=>{
   setActive(current=>{
    const next=(current+1)%slides.length;
    setPrevious(current);
    return next;
   });
  },interval);
  return()=>window.clearTimeout(timer);
 },[active,canAdvance,interval,slides.length]);

 useEffect(()=>{
  if(previous===null)return undefined;
  const timer=window.setTimeout(()=>setPrevious(null),850);
  return()=>window.clearTimeout(timer);
 },[previous]);

 useEffect(()=>{
  const next=slides[(active+1)%slides.length];
  if(!next?.src||typeof window==='undefined')return undefined;
  let cancelled=false;
  let idleId;
  let fallbackTimer;
  const loadNext=async()=>{
   let preferredSet=null;
   try{
    const canvas=document.createElement('canvas');
    const supports=(format)=>canvas.toDataURL(`image/${format}`).startsWith(`data:image/${format}`);
    if(supports('avif'))preferredSet=next.avifSrcSet;
    else if(supports('webp'))preferredSet=next.webpSrcSet;
   }catch{}
   const largestCandidate=preferredSet?preferredSet.split(',').slice(-1)[0].trim().split(/\s+/)[0]:next.src;
   await decodeImage(largestCandidate);
  };
  if('requestIdleCallback'in window){
   idleId=window.requestIdleCallback(()=>{loadNext();},{timeout:2500});
  }else{
   fallbackTimer=window.setTimeout(loadNext,900);
  }
  return()=>{
   cancelled=true;
   if(idleId!==undefined&&'cancelIdleCallback'in window)window.cancelIdleCallback(idleId);
   if(fallbackTimer!==undefined)window.clearTimeout(fallbackTimer);
  };
 },[active,slides]);

 return <div ref={rootRef} className={`hero-media hero-slideshow ${posterOnly?'hero-slideshow--static':''} ${previous!==null?'is-transitioning':''}`}>
  {previous!==null&&slides[previous]&&<div className="hero-slideshow__slide hero-slideshow__slide--previous" aria-hidden="true" style={{'--slide-position':slides[previous].objectPosition||'center','--slide-origin':slides[previous].transformOrigin||'center'}}><Picture src={slides[previous].src} width={1920} height={1080} alt="" loading="eager" sizes="100vw" avifSrcSet={slides[previous].avifSrcSet} webpSrcSet={slides[previous].webpSrcSet}/></div>}
  <div className="hero-slideshow__slide hero-slideshow__slide--active" key={active} style={{'--slide-position':slide.objectPosition||'center','--slide-origin':slide.transformOrigin||'center'}}>
   <Picture src={slide.src} alt={slide.alt} width={1920} height={1080} priority={active===0} loading="eager" sizes="100vw" avifSrcSet={slide.avifSrcSet} webpSrcSet={slide.webpSrcSet}/>
  </div>
  <div className="hero-slideshow__scrim" aria-hidden="true"/>
  {!posterOnly&&<button className="hero-video-control hero-slideshow__control" type="button" onClick={()=>setPaused(value=>!value)} aria-label={paused?'Play slideshow':'Pause slideshow'} aria-pressed={paused}>
   <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">{paused?<path d="m8 5 11 7-11 7z" fill="currentColor"/>:<path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor"/>}</svg>
   {paused?'Play':'Pause'}
  </button>}
  {posterOnly&&<span className="sr-only">Static KFC food image. Motion is disabled for this device or preference.</span>}
 </div>;
}
