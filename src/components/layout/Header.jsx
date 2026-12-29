import {useState} from 'react';
import {Link,NavLink} from 'react-router-dom';
import {useTranslation} from 'react-i18next';
import {useLocaleStore} from '../../store/useLocaleStore.js';
const links=[['Menu','/menu'],['Offers','/offers'],['Locations','/locations'],['Our story','/story'],['Rewards','/account']];
export default function Header(){
 const [open,setOpen]=useState(false);const {i18n}=useTranslation();const locale=useLocaleStore(s=>s.locale);const setLocale=useLocaleStore(s=>s.setLocale);
 const changeLocale=next=>{setLocale(next);i18n.changeLanguage(next);document.documentElement.lang=next==='lg'?'lg-UG':'en-UG';};
 return <header className="site-header"><div className="container header-inner">
 <Link className="brand" to="/" aria-label="KFC Uganda home" onClick={()=>setOpen(false)}><span className="brand-mark" aria-hidden="true">K</span><span>KFC <span className="muted">UGANDA</span></span></Link>
 <nav id="main-navigation" className={`primary-nav ${open?'is-open':''}`} aria-label="Main navigation">{links.map(([label,to])=><NavLink key={to} to={to} onClick={()=>setOpen(false)}>{label}</NavLink>)}</nav>
 <div className="header-actions"><label className="sr-only" htmlFor="locale-select">Language</label><select id="locale-select" value={locale} onChange={e=>changeLocale(e.target.value)} aria-label="Language"><option value="en">EN</option><option value="lg">LG</option></select><Link className="button button--small" to="/locations">Find a KFC</Link><button className="icon-button mobile-menu-toggle" type="button" aria-expanded={open} aria-controls="main-navigation" aria-label={open?'Close navigation':'Open navigation'} onClick={()=>setOpen(v=>!v)}>☰</button></div>
 </div></header>;
}