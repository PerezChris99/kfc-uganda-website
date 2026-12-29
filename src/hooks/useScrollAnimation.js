import {useEffect, useRef} from 'react';
export function useScrollAnimation(){
 const ref=useRef(null);
 useEffect(()=>{
  const node=ref.current;
  if(!node)return undefined;
  if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){node.classList.add('is-visible');return undefined;}
  if(!('IntersectionObserver' in window)){node.classList.add('is-visible');return undefined;}
  const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){node.classList.add('is-visible');observer.disconnect();}},{threshold:.12});
  observer.observe(node);return()=>observer.disconnect();
 },[]);
 return ref;
}