import {useState} from 'react';
import {Link,NavLink} from 'react-router-dom';
import {useTranslation} from 'react-i18next';
import {useLocaleStore} from '../../store/useLocaleStore.js';
const links=[['menu','/menu'],['offers','/offers'],['locations','/locations'],['ourStory','/story'],['rewards','/account']];
export default function Header(){
 const [open,setOpen]=useState(false);
 const {i18n,t}=useTranslation();
 const locale=useLocaleStore(state=>state.locale);
 const setLocale=useLocaleStore(state=>state.setLocale);
 const changeLocale=next=>{setLocale(next);i18n.changeLanguage(next);document.documentElement.lang=next==='lg'?'lg-UG':'en-UG';};
 return <header className="site-header"><div className="container header-inner">
  <Link className="brand" to="/" aria-label="KFC Uganda home" onClick={()=>setOpen(false)}><span className="brand-mark" aria-hidden="true">K</span><span>KFC <span className="muted">UGANDA</span></span></Link>
  <nav id="main-navigation" className={`primary-nav ${open?'is-open':''}`} aria-label="Main navigation">{links.map(([key,to])=><NavLink key={to} to={to} onClick={()=>setOpen(false)}>{t(key)}</NavLink>)}</nav>
  <div className="header-actions"><label className="sr-only" htmlFor="locale-select">Language</label><select id="locale-select" value={locale} onChange={event=>changeLocale(event.target.value)} aria-label="Language"><option value="en">EN</option><option value="lg">LG</option></select><Link className="button button--small" to="/locations">{t('findKfc')}</Link><button className="icon-button mobile-menu-toggle" type="button" aria-expanded={open} aria-controls="main-navigation" aria-label={open?'Close navigation':'Open navigation'} onClick={()=>setOpen(value=>!value)}>☰</button></div>
 </div></header>;
}