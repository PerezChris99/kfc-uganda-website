import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';

export function usePageMeta(title,description){
 const location=useLocation();

 useEffect(()=>{
  const siteUrl=(import.meta.env.VITE_SITE_URL||window.location.origin).replace(/\/+$/,'');
  const canonicalUrl=siteUrl+(location.pathname==='/'?'/':location.pathname);
  const pageDescription=description||'KFC Uganda — menu, offers and locations.';

  document.title=title+' | KFC Uganda';

  const updateMeta=(selector,attribute,value)=>{
   const element=document.querySelector(selector);
   if(element)element.setAttribute(attribute,value);
  };

  updateMeta('meta[name="description"]','content',pageDescription);
  updateMeta('link[rel="canonical"]','href',canonicalUrl);
  updateMeta('meta[property="og:title"]','content',document.title);
  updateMeta('meta[property="og:description"]','content',pageDescription);
  updateMeta('meta[property="og:url"]','content',canonicalUrl);
  updateMeta('meta[name="twitter:title"]','content',document.title);
  updateMeta('meta[name="twitter:description"]','content',pageDescription);
 },[title,description,location.pathname]);
}