import {Suspense,lazy,useEffect} from 'react';
import {Navigate,Route,Routes,useLocation} from 'react-router-dom';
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
 useEffect(()=>{
  const locale=location.pathname==='/lg'||location.pathname.startsWith('/lg/')?'lg':'en';
  useLocaleStore.getState().setLocale(locale);
  i18n.changeLanguage(locale);
  document.documentElement.lang=locale==='lg'?'lg-UG':'en-UG';
 },[location.pathname]);
 return null;
}

function RouteTable({localized=false}){
 const prefix=localized?'/lg':'';
 const path=route=>prefix+route;
 return <Routes>
  <Route path={path('/')} element={<Home/>}/>
  <Route path={path('/menu')} element={<Menu/>}/>
  <Route path={path('/menu/:slug')} element={<Item/>}/>
  <Route path={path('/offers')} element={<Offers/>}/>
  <Route path={path('/locations')} element={<Locations/>}/>
  <Route path={path('/story')} element={<Story/>}/>
  <Route path={path('/checkout')} element={<Checkout/>}/>
  <Route path={path('/account')} element={<Account/>}/>
  <Route path={path('/rewards')} element={<Navigate to={path('/account')} replace/>}/>
  <Route path={path('/legal')} element={<Legal pageKey="hub"/>}/>
  <Route path={path('/privacy')} element={<Legal pageKey="privacy"/>}/>
  <Route path={path('/terms')} element={<Legal pageKey="terms"/>}/>
  <Route path={path('/cookies')} element={<Legal pageKey="cookies"/>}/>
  <Route path={path('/delivery')} element={<Legal pageKey="delivery"/>}/>
  <Route path={path('/refunds')} element={<Legal pageKey="refunds"/>}/>
  <Route path={path('/allergens')} element={<Legal pageKey="allergens"/>}/>
  <Route path={path('/accessibility')} element={<Legal pageKey="accessibility"/>}/>
  <Route path={path('/legal-notice')} element={<Legal pageKey="legal-notice"/>}/>
  <Route path="*" element={<NotFound/>}/>
 </Routes>;
}

export default function App(){
 return <>
  <LocaleSync/>
  <SkipLink/><Header/><div id="back-to-top-threshold" className="back-to-top-threshold" aria-hidden="true"/>
  <main id="main-content" tabIndex="-1">
   <Suspense fallback={<div className="route-fallback" role="status">Opening the Colonel’s kitchen…</div>}>
    <Routes>
     <Route path="/lg/*" element={<RouteTable localized/>}/>
     <Route path="/*" element={<RouteTable/>}/>
    </Routes>
   </Suspense>
  </main>
  <Footer/><MobileNav/><BackToTop/>
 </>;
}
