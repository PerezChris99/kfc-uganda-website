import {useLayoutEffect} from 'react';
import {useLocation,useNavigationType} from 'react-router-dom';

/**
 * Keep client-side route changes predictable without breaking browser history.
 * New PUSH/REPLACE routes start at the top; fragments navigate to their target;
 * POP leaves the browser's back/forward scroll restoration untouched.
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
    // Keep the raw id if the fragment is not valid URI encoding.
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
