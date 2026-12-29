import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';
export function usePageMeta(title,description){
 const location=useLocation();
 useEffect(()=>{
  document.title=`${title} | KFC Uganda`;
  const meta=document.querySelector('meta[name="description"]');
  if(meta)meta.setAttribute('content',description||'KFC Uganda — menu, offers and locations.');
  const canonical=document.querySelector('link[rel="canonical"]');
  if(canonical)canonical.setAttribute('href',`https://kfc.ug${location.pathname==='/'?'/':location.pathname}`);
 },[title,description,location.pathname]);
}