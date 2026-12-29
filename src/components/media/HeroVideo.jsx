import {useEffect,useRef,useState} from 'react';
import {useReducedMotion} from '../../hooks/useReducedMotion.js';
import Picture from './Picture.jsx';

function deviceAllowsVideo(){
 if(typeof navigator==='undefined')return false;
 const connection=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
 const slowNetwork=Boolean(connection?.saveData)||['slow-2g','2g','3g'].includes(connection?.effectiveType);
 const lowMemory=typeof navigator.deviceMemory==='number'&&navigator.deviceMemory<=4;
 return !slowNetwork&&!lowMemory;
}

export default function HeroVideo({poster,alt='KFC food photography',posterAvifSrcSet,posterWebpSrcSet}){
 const mediaRef=useRef(null);
 const videoRef=useRef(null);
 const reduced=useReducedMotion();
 const source=import.meta.env.VITE_KFC_HERO_VIDEO;
 const [canLoad,setCanLoad]=useState(false);
 const [inView,setInView]=useState(false);
 const [frameReady,setFrameReady]=useState(false);
 const [playing,setPlaying]=useState(false);
 const [posterOnly,setPosterOnly]=useState(true);

 useEffect(()=>{
  if(!source||reduced||!deviceAllowsVideo())return undefined;
  let cancelled=false;
  const activate=()=>{if(!cancelled){setCanLoad(true);setPosterOnly(false);}};
  if('requestIdleCallback'in window){
   const handle=window.requestIdleCallback(activate,{timeout:3000});
   return()=>{cancelled=true;window.cancelIdleCallback?.(handle);};
  }
  const handle=window.setTimeout(activate,1200);
  return()=>{cancelled=true;window.clearTimeout(handle);};
 },[source,reduced]);

 useEffect(()=>{
  const node=mediaRef.current;
  if(!node||!('IntersectionObserver'in window))return undefined;
  const observer=new IntersectionObserver(([entry])=>setInView(entry.isIntersecting),{threshold:.15});
  observer.observe(node);
  return()=>observer.disconnect();
 },[]);

 useEffect(()=>{
  const video=videoRef.current;
  if(!video||!source||!canLoad||!inView||reduced)return;
  video.muted=true;
  if(!video.src){video.src=source;video.load();}
  video.play().then(()=>setPlaying(true)).catch(()=>setPlaying(false));
 },[source,canLoad,inView,reduced]);

 useEffect(()=>{
  const video=videoRef.current;
  if(!video)return;
  if(!inView){video.pause();setPlaying(false);}
 },[inView]);

 const togglePlayback=()=>{
  const video=videoRef.current;
  if(!video)return;
  video.muted=true;
  if(video.paused){video.play().then(()=>setPlaying(true)).catch(()=>setPlaying(false));}
  else{video.pause();setPlaying(false);}
 };

 return <div ref={mediaRef} className={`hero-media ${posterOnly?'hero-media--poster-only':''} ${frameReady?'has-video-frame':''}`}>
  <Picture src={poster} alt={alt} width={1800} height={1050} priority className="hero-poster" sizes="100vw" avifSrcSet={posterAvifSrcSet} webpSrcSet={posterWebpSrcSet}/>
  {source&&!reduced&&<video ref={videoRef} autoPlay muted loop playsInline preload="none" poster={poster} aria-label="KFC food preparation footage" onLoadedData={()=>setFrameReady(true)}/>}
  {source&&!reduced&&canLoad&&<button className="hero-video-control" type="button" onClick={togglePlayback} aria-pressed={playing} aria-label={playing?'Pause background video':'Play background video'}>
   <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">{playing?<path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor"/>:<path d="m8 5 11 7-11 7z" fill="currentColor"/>}</svg>
   {playing?'Pause':'Play'}
  </button>}
 </div>;
}
