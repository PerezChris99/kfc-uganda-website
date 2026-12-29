import {create} from 'zustand';

function initialLocale(){
 if(typeof window!=='undefined'&&(window.location.pathname==='/lg'||window.location.pathname.startsWith('/lg/')))return 'lg';
 try{return window.localStorage.getItem('kfc-locale')==='lg'?'lg':'en';}catch{/* Storage can be unavailable; default to English. */return 'en';}
}

export const useLocaleStore=create(set=>({
 locale:initialLocale(),
 setLocale:locale=>{
  try{window.localStorage.setItem('kfc-locale',locale);}catch{/* Keep the selected locale in memory when storage is blocked. */}
  set({locale});
 }
}));
