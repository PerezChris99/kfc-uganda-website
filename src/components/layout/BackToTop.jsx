import {useEffect,useState} from 'react';
import {useReducedMotion} from '../../hooks/useReducedMotion.js';

export default function BackToTop(){
 const [visible,setVisible]=useState(false);
 const reduced=useReducedMotion();
 useEffect(()=>{
  const target=document.getElementById('back-to-top-threshold');
  if(!target||!('IntersectionObserver'in window))return undefined;
  const observer=new IntersectionObserver(([entry])=>setVisible(!entry.isIntersecting),{rootMargin:'0px 0px 1px 0px'});
  observer.observe(target);
  return()=>observer.disconnect();
 },[]);
 const returnTop=()=>window.scrollTo({top:0,behavior:reduced?'auto':'smooth'});
 return visible?<button className="chicken-top" type="button" onClick={returnTop} aria-label="Back to top">
  <svg viewBox="0 0 56 56" width="54" height="54" role="img" aria-hidden="true">
   <path d="M12 30c-4-2-5-7-2-10 2-2 5-2 7 0l5-5c1-7 8-10 14-6 6 4 7 12 2 17l-8 8-4 9c-1 3-5 4-7 1l-3-5c-3-1-5-4-4-7z" fill="currentColor"/>
   <path d="M28 33V18m-6 6 6-6 6 6" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
 </button>:null;
}
