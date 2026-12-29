import {Suspense,lazy} from 'react';
import {Route,Routes} from 'react-router-dom';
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
export default function App(){
 return <>
  <SkipLink/><Header/><div id="back-to-top-threshold" className="back-to-top-threshold" aria-hidden="true"/>
  <main id="main-content" tabIndex="-1">
   <Suspense fallback={<div className="route-fallback" role="status">Opening the Colonel’s kitchen…</div>}>
    <Routes>
     <Route path="/" element={<Home/>}/><Route path="/menu" element={<Menu/>}/><Route path="/menu/:slug" element={<Item/>}/>
     <Route path="/offers" element={<Offers/>}/><Route path="/locations" element={<Locations/>}/><Route path="/story" element={<Story/>}/>
     <Route path="/checkout" element={<Checkout/>}/><Route path="/account" element={<Account/>}/>
     <Route path="/legal" element={<Legal pageKey="hub"/>}/><Route path="/privacy" element={<Legal pageKey="privacy"/>}/>
     <Route path="/terms" element={<Legal pageKey="terms"/>}/><Route path="/cookies" element={<Legal pageKey="cookies"/>}/>
     <Route path="/delivery" element={<Legal pageKey="delivery"/>}/><Route path="/refunds" element={<Legal pageKey="refunds"/>}/>
     <Route path="/allergens" element={<Legal pageKey="allergens"/>}/><Route path="/accessibility" element={<Legal pageKey="accessibility"/>}/>
     <Route path="/legal-notice" element={<Legal pageKey="legal-notice"/>}/><Route path="*" element={<NotFound/>}/>
    </Routes>
   </Suspense>
  </main>
  <Footer/><MobileNav/><BackToTop/>
 </>;
}
