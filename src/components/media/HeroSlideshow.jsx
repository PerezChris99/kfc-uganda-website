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
  const timer=window.setTimeout(()=>setPrevious(null),900);
  return()=>window.clearTimeout(timer);
 },[previous]);

 useEffect(()=>{
  const next=(active+1)%slides.length;
  const source=slides[next]?.src;
  if(!source||typeof window==='undefined')return undefined;
  const timer=window.setTimeout(()=>{
   const image=new Image();
   image.decoding='async';
   image.src=source;
  },1800);
  return()=>window.clearTimeout(timer);
 },[active,slides]);

 const slide=slides[active];
 return <div ref={rootRef} className={`hero-media hero-slideshow ${posterOnly?'hero-slideshow--static':''}`}>
  {previous!==null&&slides[previous]&&<div className="hero-slideshow__slide hero-slideshow__slide--previous" aria-hidden="true"><Picture src={slides[previous].src} width={1800} height={1050} alt="" loading="lazy" sizes="100vw"/></div>}
  <div className="hero-slideshow__slide hero-slideshow__slide--active" key={active}>
   <Picture src={slide.src} alt={slide.alt} width={1800} height={1050} priority={active===0} loading={active===0?'eager':'lazy'} sizes="100vw" avifSrcSet={slide.avifSrcSet} webpSrcSet={slide.webpSrcSet}/>
  </div>
  {!posterOnly&&<button className="hero-video-control hero-slideshow__control" type="button" onClick={()=>setPaused(value=>!value)} aria-label={paused?'Play slideshow':'Pause slideshow'} aria-pressed={paused}>
   <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">{paused?<path d="m8 5 11 7-11 7z" fill="currentColor"/>:<path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor"/>}</svg>
   {paused?'Play':'Pause'}
  </button>}
  {posterOnly&&<span className="sr-only">Static KFC food image. Motion is disabled for this device or preference.</span>}
 </div>;
}
