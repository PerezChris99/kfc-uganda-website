import {useState} from 'react';
import {Link,NavLink,useLocation,useNavigate} from 'react-router-dom';
import {useTranslation} from 'react-i18next';
import {useLocaleStore} from '../../store/useLocaleStore.js';
import {toLocalePathname} from '../../localeRouting.js';
import KfcLogo from '../brand/KfcLogo.jsx';
import ThemeControl from './ThemeControl.jsx';

const links=[['home','/'],['menu','/menu'],['offers','/offers'],['locations','/locations'],['ourStory','/story'],['account','/account']];

export default function Header(){
 const [open,setOpen]=useState(false);
 const {t}=useTranslation();
 const locale=useLocaleStore(state=>state.locale);
 const location=useLocation();
 const navigate=useNavigate();

 const changeLocale=next=>{
  if(next===locale)return;
  // Change the route only. LocaleSync observes the committed URL and then
  // updates i18next, the locale store, document language and saved preference.
  navigate({
   pathname:toLocalePathname(location.pathname,next),
   search:location.search,
   hash:location.hash
  });
  setOpen(false);
 };

 return <header className="site-header"><div className="container header-inner">
  <Link className="brand" to={locale==='lg'?'/lg':'/'} aria-label="KFC Uganda home" onClick={()=>setOpen(false)}><KfcLogo/><span className="brand-location">UGANDA</span></Link>
  <nav id="main-navigation" className={`primary-nav ${open?'is-open':''}`} aria-label="Main navigation">{links.map(([key,to])=><NavLink key={to} to={locale==='lg'?'/lg'+to:to} onClick={()=>setOpen(false)}>{key==='home'?'Home':t(key)}</NavLink>)}</nav>
  <div className="header-actions">
   <div className="language-switcher" role="group" aria-label="Choose language">
    <button type="button" className={locale==='en'?'is-selected':''} aria-pressed={locale==='en'} onClick={()=>changeLocale('en')}>EN</button>
    <button type="button" className={locale==='lg'?'is-selected':''} aria-pressed={locale==='lg'} onClick={()=>changeLocale('lg')}>LG</button>
   </div>
   <ThemeControl/>
   <Link className="button button--small" to={locale==='lg'?'/lg/locations':'/locations'}>{t('findKfc')}</Link>
   <button className="icon-button mobile-menu-toggle" type="button" aria-expanded={open} aria-controls="main-navigation" aria-label={open?'Close navigation':'Open navigation'} onClick={()=>setOpen(value=>!value)}>{open?'×':'☰'}</button>
  </div>
 </div></header>;
}
