import {useEffect,useRef,useState} from 'react';
import {Link,NavLink,useLocation} from 'react-router-dom';
import {useLocaleStore} from '../../store/useLocaleStore.js';
import ThemeControl from './ThemeControl.jsx';

function Icon({name}){
 const common={viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:'1.8',strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true};
 if(name==='home')return <svg {...common}><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>;
 if(name==='menu')return <svg {...common}><path d="M4 6h16M4 12h16M4 18h16"/></svg>;
 if(name==='offers')return <svg {...common}><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>;
 if(name==='find')return <svg {...common}><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>;
 return <svg {...common}><circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/></svg>;
}

const secondaryLinks=[
 {to:'/account',title:'Account',description:'Your account and future rewards'},
 {to:'/story',title:'Our story',description:'The Colonel’s kitchen and the KFC story'},
 {to:'/legal',title:'Legal & policies',description:'All customer policies and notices'}
];

export default function MobileNav(){
 const [moreOpen,setMoreOpen]=useState(false);
 const dialogRef=useRef(null);
 const location=useLocation();
 const locale=useLocaleStore(state=>state.locale);
 const prefix=locale==='lg'?'/lg':'';
 const localized=to=>prefix+to;
 const moreRoutes=['/account','/story','/legal','/privacy','/terms','/cookies','/delivery','/refunds','/allergens','/accessibility','/legal-notice'];
 const currentPath=location.pathname.startsWith('/lg/')?location.pathname.slice(3):location.pathname==='/lg'?'/':location.pathname;
 const moreActive=moreRoutes.some(path=>currentPath===path||currentPath.startsWith(path+'/'));

 useEffect(()=>{setMoreOpen(false);},[location.pathname]);
 useEffect(()=>{
  const dialog=dialogRef.current;
  if(!dialog)return;
  if(moreOpen&&!dialog.open){
   dialog.showModal();
   requestAnimationFrame(()=>dialog.querySelector('.mobile-more-close')?.focus());
  }else if(!moreOpen&&dialog.open)dialog.close();
 },[moreOpen]);

 const close=()=>setMoreOpen(false);
 return <>
  <nav className="mobile-dock" aria-label="Primary mobile navigation">
   <NavLink to={localized("/")} end className={({isActive})=>`mobile-dock-link${isActive?' is-active':''}`}><Icon name="home"/><span>Home</span></NavLink>
   <NavLink to={localized("/menu")} className={({isActive})=>`mobile-dock-link${isActive?' is-active':''}`}><Icon name="menu"/><span>Menu</span></NavLink>
   <NavLink to={localized("/offers")} className={({isActive})=>`mobile-dock-link${isActive?' is-active':''}`}><Icon name="offers"/><span>Offers</span></NavLink>
   <NavLink to={localized("/locations")} className={({isActive})=>`mobile-dock-link${isActive?' is-active':''}`}><Icon name="find"/><span>Find us</span></NavLink>
   <button type="button" className={`mobile-dock-link${moreActive?' is-active':''}`} aria-expanded={moreOpen} aria-controls="mobile-more-sheet" onClick={()=>setMoreOpen(true)}><Icon name="more"/><span>More</span></button>
  </nav>
  <dialog ref={dialogRef} id="mobile-more-sheet" className="mobile-more-sheet" aria-labelledby="mobile-more-title" onClose={()=>setMoreOpen(false)}>
   <div className="mobile-sheet-handle" aria-hidden="true"/>
   <div className="mobile-sheet-heading"><div><p className="eyebrow">Explore KFC Uganda</p><h2 id="mobile-more-title">More to discover.</h2></div><button type="button" className="mobile-more-close" onClick={close} aria-label="Close menu">×</button></div>
   <nav className="mobile-more-links" aria-label="More pages">
    {secondaryLinks.map(link=><Link key={link.to} to={localized(link.to)} onClick={close}><span className="mobile-more-link-copy"><strong>{link.title}</strong><small>{link.description}</small></span><span className="mobile-more-arrow" aria-hidden="true">↗</span></Link>)}
   </nav>
   <div className="mobile-sheet-controls"><span>Appearance</span><ThemeControl/></div>
   <div className="mobile-sheet-footer"><span>Finger Lickin’ Good.</span><span>Made for sharing.</span></div>
  </dialog>
 </>;
}