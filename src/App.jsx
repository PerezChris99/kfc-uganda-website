import {Suspense,lazy,useEffect,useRef} from 'react';
import {Navigate,Route,Routes,useLocation,useNavigate} from 'react-router-dom';
import {useLocaleStore} from './store/useLocaleStore.js';
import {toLocalePathname} from './localeRouting.js';
import i18n from './i18n.js';
import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import MobileNav from './components/layout/MobileNav.jsx';
import SkipLink from './components/layout/SkipLink.jsx';
import BackToTop from './components/layout/BackToTop.jsx';
import RouteScrollManager from './components/layout/RouteScrollManager.jsx';
const Home=lazy(()=>import('./pages/Home.jsx'));
const Menu=lazy(()=>import('./pages/Menu.jsx'));
const Item=lazy(()=>import('./pages/Item.jsx'));
const Offers=lazy(()=>import('./pages/Offers.jsx'));
const Locations=lazy(()=>import('./pages/Locations.jsx'));
const Story=lazy(()=>import('./pages/Story.jsx'));
const Checkout=lazy(()=>import('./pages/Checkout.jsx'));
const Account=lazy(()=>import('./pages/Account.jsx'));
const Legal=lazy(()=>import('./pages/Legal.jsx'));
const NotFound=lazy(()=>import('./pages/NotFound.jsx'));

function isLugandaPath(pathname){
 return pathname==='/lg'||pathname.startsWith('/lg/');
}

function LocaleSync(){
 const location=useLocation();
 const navigate=useNavigate();
 const locale=useLocaleStore(state=>state.locale);
 const setLocale=useLocaleStore(state=>state.setLocale);
 const initialPathResolved=useRef(false);

 useEffect(()=>{
  const pathLocale=isLugandaPath(location.pathname)?'lg':'en';

  // Resolve a saved preference once on first load. After that, the URL is
  // authoritative so a deliberate language switch cannot be redirected back.
  if(!initialPathResolved.current){
   initialPathResolved.current=true;
   if(locale==='lg'&&pathLocale==='en'){
    navigate({
     pathname:toLocalePathname(location.pathname,'lg'),
     search:location.search,
     hash:location.hash
    },{replace:true});
    return;
   }
  }

  if(locale!==pathLocale)setLocale(pathLocale);
  if(i18n.language!==pathLocale)void i18n.changeLanguage(pathLocale);
  document.documentElement.lang=pathLocale==='lg'?'lg-UG':'en-UG';
 },[location.pathname,location.search,location.hash,locale,navigate,setLocale]);

 useEffect(()=>{
  const onStorage=event=>{
   if(event.key!=='kfc-locale')return;
   const nextLocale=event.newValue==='lg'?'lg':'en';
   navigate({
    pathname:toLocalePathname(location.pathname,nextLocale),
    search:location.search,
    hash:location.hash
   },{replace:true});
  };
  window.addEventListener('storage',onStorage);
  return()=>window.removeEventListener('storage',onStorage);
 },[location.pathname,location.search,location.hash,navigate]);

 return null;
}

export default function App(){
 return <>
  <LocaleSync/><RouteScrollManager/>
  <SkipLink/><Header/><MobileNav/><div id="back-to-top-threshold" className="back-to-top-threshold" aria-hidden="true"/>
  <main id="main-content" tabIndex="-1">
   <Suspense fallback={<div className="route-fallback" role="status">Opening the Colonel’s kitchen…</div>}>
    <Routes>
     <Route path="/" element={<Home/>}/>
     <Route path="/menu/page/:page" element={<Menu/>}/>
     <Route path="/menu" element={<Menu/>}/>
     <Route path="/menu/:slug" element={<Item/>}/>
     <Route path="/offers" element={<Offers/>}/>
     <Route path="/locations" element={<Locations/>}/>
     <Route path="/story" element={<Story/>}/>
     <Route path="/checkout" element={<Checkout/>}/>
     <Route path="/account" element={<Account/>}/>
     <Route path="/rewards" element={<Navigate to="/account" replace/>}/>
     <Route path="/legal" element={<Legal pageKey="hub"/>}/>
     <Route path="/privacy" element={<Legal pageKey="privacy"/>}/>
     <Route path="/terms" element={<Legal pageKey="terms"/>}/>
     <Route path="/cookies" element={<Legal pageKey="cookies"/>}/>
     <Route path="/delivery" element={<Legal pageKey="delivery"/>}/>
     <Route path="/refunds" element={<Legal pageKey="refunds"/>}/>
     <Route path="/allergens" element={<Legal pageKey="allergens"/>}/>
     <Route path="/accessibility" element={<Legal pageKey="accessibility"/>}/>
     <Route path="/legal-notice" element={<Legal pageKey="legal-notice"/>}/>
     <Route path="/lg" element={<Home/>}/>
     <Route path="/lg/menu/page/:page" element={<Menu/>}/>
     <Route path="/lg/menu" element={<Menu/>}/>
     <Route path="/lg/menu/:slug" element={<Item/>}/>
     <Route path="/lg/offers" element={<Offers/>}/>
     <Route path="/lg/locations" element={<Locations/>}/>
     <Route path="/lg/story" element={<Story/>}/>
     <Route path="/lg/checkout" element={<Checkout/>}/>
     <Route path="/lg/account" element={<Account/>}/>
     <Route path="/lg/rewards" element={<Navigate to="/lg/account" replace/>}/>
     <Route path="/lg/legal" element={<Legal pageKey="hub"/>}/>
     <Route path="/lg/privacy" element={<Legal pageKey="privacy"/>}/>
     <Route path="/lg/terms" element={<Legal pageKey="terms"/>}/>
     <Route path="/lg/cookies" element={<Legal pageKey="cookies"/>}/>
     <Route path="/lg/delivery" element={<Legal pageKey="delivery"/>}/>
     <Route path="/lg/refunds" element={<Legal pageKey="refunds"/>}/>
     <Route path="/lg/allergens" element={<Legal pageKey="allergens"/>}/>
     <Route path="/lg/accessibility" element={<Legal pageKey="accessibility"/>}/>
     <Route path="/lg/legal-notice" element={<Legal pageKey="legal-notice"/>}/>
     <Route path="*" element={<NotFound/>}/>
    </Routes>
   </Suspense>
  </main>
  <Footer/><BackToTop/>
 </>;
}
