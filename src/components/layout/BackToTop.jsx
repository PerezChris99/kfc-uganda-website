import {useEffect,useState} from 'react';
import {useReducedMotion} from '../../hooks/useReducedMotion.js';
import KfcLogo from '../brand/KfcLogo.jsx';

export default function BackToTop(){
 const [visible,setVisible]=useState(false);
 const reduced=useReducedMotion();

 useEffect(()=>{
  const target=document.getElementById('back-to-top-threshold');
  if(!target||!('IntersectionObserver'in window))return undefined;
  const observer=new IntersectionObserver(([entry])=>setVisible(!entry.isIntersecting),{threshold:0});
  observer.observe(target);
  return()=>observer.disconnect();
 },[]);

 const returnTop=()=>window.scrollTo({top:0,behavior:reduced?'auto':'smooth'});

 return <button
  className={`chicken-top${visible?' is-visible':''}`}
  type="button"
  aria-label="Back to top"
  aria-hidden={!visible}
  tabIndex={visible?0:-1}
  onClick={returnTop}
 >
  <span className="back-to-top-logo" aria-hidden="true"><KfcLogo/></span>
  <span className="back-to-top-arrow" aria-hidden="true">
   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>
  </span>
 </button>;
}
