import {useEffect,useRef,useState} from 'react';
import {useReducedMotion} from '../../hooks/useReducedMotion.js';
import Picture from './Picture.jsx';
export default function HeroVideo({poster,alt='KFC food photography'}){
 const ref=useRef(null);const reduced=useReducedMotion();const source=import.meta.env.VITE_KFC_HERO_VIDEO;const [visible,setVisible]=useState(false);const [playing,setPlaying]=useState(false);
 useEffect(()=>{
  const video=ref.current;if(!video||!source)return undefined;
  if(!('IntersectionObserver' in window)){setVisible(true);return undefined;}
  const observer=new IntersectionObserver(([entry])=>{setVisible(entry.isIntersecting);if(!entry.isIntersecting){video.pause();setPlaying(false);}else if(!reduced&&video.paused){video.play().then(()=>setPlaying(true)).catch(()=>setPlaying(false));}},{threshold:.15});
  observer.observe(video);return()=>observer.disconnect();
 },[source,reduced]);
 useEffect(()=>{const video=ref.current;if(!video||!source)return;if(reduced){video.pause();setPlaying(false);}else if(visible){video.play().then(()=>setPlaying(true)).catch(()=>setPlaying(false));}},[reduced,visible,source]);
 const startPlayback=()=>{const video=ref.current;if(video)video.play().then(()=>setPlaying(true)).catch(()=>setPlaying(false));};
 return <div className="hero-media"><Picture src={poster} alt={alt} width={1600} height={1000} priority className="hero-poster"/>{source&&<video ref={ref} muted loop playsInline preload="none" poster={poster} aria-label="KFC food preparation footage"><source src={source} type="video/mp4"/></video>}{source&&reduced&&!playing&&<button className="hero-video-control" type="button" onClick={startPlayback} aria-label="Play hero footage">Play video</button>}</div>;
}