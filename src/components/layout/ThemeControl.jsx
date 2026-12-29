import {useEffect,useState} from 'react';

const KEY='kfc-theme';

function readMode(){
 try{
  const saved=window.localStorage.getItem(KEY);
  if(saved==='light'||saved==='dark')return saved;
 }catch{/* Storage can be unavailable. */}
 return window.matchMedia?.('(prefers-color-scheme: light)').matches?'light':'dark';
}

function applyMode(mode){
 const root=document.documentElement;
 const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 if(!reduced)root.classList.add('theme-transitioning');
 root.dataset.theme=mode;
 const themeMeta=document.querySelectorAll('meta[name="theme-color"]');
 const lightMeta=themeMeta[0];
 const darkMeta=themeMeta[1];
 if(lightMeta)lightMeta.media=mode==='light'?'all':'not all';
 if(darkMeta)darkMeta.media=mode==='dark'?'all':'not all';
 if(!reduced)window.setTimeout(()=>root.classList.remove('theme-transitioning'),300);
}

export default function ThemeControl(){
 const [mode,setMode]=useState(readMode);

 useEffect(()=>{applyMode(mode);},[mode]);

 useEffect(()=>{
  const onStorage=event=>{
   if(event.key!==KEY)return;
   setMode(event.newValue==='light'||event.newValue==='dark'?event.newValue:readMode());
  };
  const onSystemChange=event=>{
   let saved=null;
   try{saved=window.localStorage.getItem(KEY);}catch{/* Ignore unavailable storage. */}
   if(saved!=='light'&&saved!=='dark')setMode(event.matches?'light':'dark');
  };
  window.addEventListener('storage',onStorage);
  const preference=window.matchMedia?.('(prefers-color-scheme: light)');
  preference?.addEventListener?.('change',onSystemChange);
  return()=>{
   window.removeEventListener('storage',onStorage);
   preference?.removeEventListener?.('change',onSystemChange);
  };
 },[]);

 const toggle=()=>{
  const next=mode==='dark'?'light':'dark';
  try{window.localStorage.setItem(KEY,next);}catch{/* Keep the active choice in memory. */}
  setMode(next);
 };

 return <button
  type="button"
  className={`theme-toggle theme-toggle--${mode}`}
  aria-label={mode==='dark'?'Switch to light theme':'Switch to dark theme'}
  aria-pressed={mode==='dark'}
  title={mode==='dark'?'Switch to light theme':'Switch to dark theme'}
  onClick={toggle}
 >
  <span className="theme-toggle-icons" aria-hidden="true">
   <svg className="theme-toggle-icon theme-toggle-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4"/>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/>
   </svg>
   <svg className="theme-toggle-icon theme-toggle-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.3 15.2A8.6 8.6 0 0 1 8.8 3.7 8.8 8.8 0 1 0 20.3 15.2Z"/>
   </svg>
  </span>
 </button>;
}
