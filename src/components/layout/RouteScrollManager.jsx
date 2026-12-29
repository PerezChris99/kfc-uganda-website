import {useLayoutEffect} from 'react';
import {useLocation,useNavigationType} from 'react-router-dom';

/**
 * Restore document scroll position after client-side route navigation.
 *
 * BrowserRouter changes routes without requesting a new document, so the
 * browser otherwise carries the previous page's scroll offset into the next
 * route. PUSH/REPLACE navigations start at the top; POP keeps browser history
 * restoration intact. Same-page hash navigation still targets its anchor.
 */
export default function RouteScrollManager(){
 const {pathname,hash}=useLocation();
 const navigationType=useNavigationType();

 useLayoutEffect(()=>{
  if(navigationType==='POP')return;

  if(hash){
   let targetId=hash.slice(1);
   try{
    targetId=decodeURIComponent(targetId);
   }catch{
    // Keep the raw id if the incoming fragment is not valid URI encoding.
   }
   const target=document.getElementById(targetId);
   if(target){
    target.scrollIntoView();
    return;
   }
  }

  window.scrollTo(0,0);
 },[pathname,hash,navigationType]);

 return null;
}
