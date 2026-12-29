import {useEffect,useState} from 'react';

const KEY='kfc-theme';
const choices=[['system','System'],['light','Light'],['dark','Dark']];

function readPreference(){
 try{
  const value=window.localStorage.getItem(KEY);
  return choices.some(([key])=>key===value)?value:'system';
 }catch{return 'system';}
}

function applyPreference(value){
 const root=document.documentElement;
 const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 if(!reduced)root.classList.add('theme-transitioning');
 if(value==='system')root.removeAttribute('data-theme');
 else root.dataset.theme=value;
 const lightMeta=document.querySelector('meta[name="theme-color"][media*="light"]');
 const darkMeta=document.querySelector('meta[name="theme-color"][media*="dark"]');
 if(value==='system'){
  if(lightMeta)lightMeta.media='(prefers-color-scheme: light)';
  if(darkMeta)darkMeta.media='(prefers-color-scheme: dark)';
 }else{
  if(lightMeta)lightMeta.media=value==='light'?'all':'not all';
  if(darkMeta)darkMeta.media=value==='dark'?'all':'not all';
 }
 if(!reduced)window.setTimeout(()=>root.classList.remove('theme-transitioning'),250);
}

export default function ThemeControl(){
 const [preference,setPreference]=useState(readPreference);

 useEffect(()=>{
  applyPreference(preference);
  try{window.localStorage.setItem(KEY,preference);}catch{/* Storage can be unavailable; keep the selection in memory. */}
 },[preference]);

 useEffect(()=>{
  const onStorage=event=>{
   if(event.key!==KEY)return;
   const next=choices.some(([key])=>key===event.newValue)?event.newValue:'system';
   setPreference(next);
  };
  window.addEventListener('storage',onStorage);
  return()=>window.removeEventListener('storage',onStorage);
 },[]);

 return <div className="theme-switcher" role="group" aria-label="Colour theme">
  {choices.map(([value,label])=><button key={value} type="button" aria-pressed={preference===value} className={preference===value?'is-selected':''} onClick={()=>setPreference(value)}>{label}</button>)}
 </div>;
}
