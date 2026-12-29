import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';
import {kfcMedia} from '../assets/mediaManifest.js';
import menuData from '../data/menu.json';

const productImages={
 burger:kfcMedia.burger,
 lunchbox:kfcMedia.lunchbox,
 bucket:kfcMedia.bucket,
 redBurgerCombo:kfcMedia.redBurgerCombo,
 loadedBurger:kfcMedia.loadedBurger
};

function imageForPage(path){
 if(path==='/')return kfcMedia.hero;
 if(path==='/story')return kfcMedia.colonelArchival;
 if(path==='/locations')return kfcMedia.ugandaBugolobi;
 if(path==='/offers')return kfcMedia.offerBurger;
 if(path==='/account')return kfcMedia.offerBucket;
 const productMatch=path.match(/^\/menu\/([^/]+)$/);
 if(productMatch){
  const product=menuData.items.find(item=>item.slug===decodeURIComponent(productMatch[1]));
  return product?.photo?productImages[product.photo]||null:null;
 }
 return null;
}

function setAlternate(language,url){
 let element=document.querySelector(`link[rel="alternate"][hreflang="${language}"]`);
 if(!element){
  element=document.createElement('link');
  element.rel='alternate';
  element.hreflang=language;
  document.head.append(element);
 }
 element.href=url;
}

export function usePageMeta(title,description){
 const location=useLocation();

 useEffect(()=>{
  const siteUrl=(import.meta.env.VITE_SITE_URL||window.location.origin).replace(/\/+$/,'');
  const pagePath=location.pathname.replace(/\/+$/,'')||'/';
  const localized=pagePath==='/lg'||pagePath.startsWith('/lg/');
  const englishPath=localized?(pagePath==='/lg'?'/':pagePath.slice(3)):pagePath;
  const lugandaPath=englishPath==='/'?'/lg':`/lg${englishPath}`;
  const canonicalUrl=siteUrl+pagePath;
  const englishUrl=siteUrl+englishPath;
  const lugandaUrl=siteUrl+lugandaPath;
  const pageDescription=description||'KFC Uganda concept — menu references, locations and the Colonel’s story.';
  const socialImage=imageForPage(englishPath);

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
  if(socialImage){
   updateMeta('meta[property="og:image"]','content',socialImage);
   updateMeta('meta[name="twitter:image"]','content',socialImage);
  }else{
   document.querySelector('meta[property="og:image"]')?.remove();
   document.querySelector('meta[name="twitter:image"]')?.remove();
  }
  setAlternate('en-UG',englishUrl);
  setAlternate('lg-UG',lugandaUrl);
  setAlternate('x-default',englishUrl);
 },[title,description,location.pathname]);
}
