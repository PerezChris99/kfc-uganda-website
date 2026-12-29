import {Suspense,lazy,useEffect} from 'react';
import {Navigate,Route,Routes,useLocation,useNavigate} from 'react-router-dom';
import {useLocaleStore} from './store/useLocaleStore.js';
import i18n from './i18n.js';
import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import MobileNav from './components/layout/MobileNav.jsx';
import SkipLink from './components/layout/SkipLink.jsx';
import BackToTop from './components/layout/BackToTop.jsx';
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

function LocaleSync(){
 const location=useLocation();
 const navigate=useNavigate();
 const locale=useLocaleStore(state=>state.locale);
 const setLocale=useLocaleStore(state=>state.setLocale);
 useEffect(()=>{
  const isLocalized=location.pathname==='/lg'||location.pathname.startsWith('/lg/');
  if(isLocalized&&locale!=='lg')setLocale('lg');
  if(!isLocalized&&locale==='lg'){
   navigate(location.pathname==='/'?'/lg':`/lg${location.pathname}`,{replace:true});
   return;
  }
  const activeLocale=isLocalized?'lg':locale;
  i18n.changeLanguage(activeLocale);
  document.documentElement.lang=activeLocale==='lg'?'lg-UG':'en-UG';
 },[location.pathname,locale,navigate,setLocale]);
 useEffect(()=>{
  const onStorage=event=>{
   if(event.key==='kfc-locale')setLocale(event.newValue==='lg'?'lg':'en');
  };
  window.addEventListener('storage',onStorage);
  return()=>window.removeEventListener('storage',onStorage);
 },[setLocale]);
 return null;
}

export default function App(){
 return <>
  <LocaleSync/>
  <SkipLink/><Header/><div id="back-to-top-threshold" className="back-to-top-threshold" aria-hidden="true"/>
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
  <Footer/><MobileNav/><BackToTop/>
 </>;
}
