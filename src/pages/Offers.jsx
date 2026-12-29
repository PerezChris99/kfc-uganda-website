import {useEffect,useMemo,useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import PageShell from '../components/layout/PageShell.jsx';
import MenuCard from '../components/menu/MenuCard.jsx';
import offers from '../data/offers.json';
import menuData from '../data/menu.json';

const normalize=value=>String(value||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase();
const isVisibleOffer=offer=>{
 if(!offer.imageUrl||offer.status==='expired')return false;
 const now=Date.now();
 const starts=offer.startsAt?Date.parse(offer.startsAt):null;
 const ends=offer.endsAt?Date.parse(offer.endsAt):null;
 return(!Number.isFinite(starts)||starts<=now)&&(!Number.isFinite(ends)||ends>=now);
};
const menuBySlug=new Map(menuData.items.map(item=>[item.slug,item]));
const offerItems=offers
 .filter(isVisibleOffer)
 .map(offer=>({offer,item:menuBySlug.get(offer.id)}))
 .filter(entry=>entry.item&&entry.item.imageUrl===entry.offer.imageUrl)
 .sort((a,b)=>(a.item.priceRange?.[0]??a.item.price)-(b.item.priceRange?.[0]??b.item.price)||a.item.name.localeCompare(b.item.name));
const categories=menuData.categoryOrder.filter(category=>offerItems.some(entry=>entry.item.category===category));

export default function Offers(){
 const [params,setParams]=useSearchParams();
 const [search,setSearch]=useState(params.get('q')||'');
 const [debounced,setDebounced]=useState(params.get('q')||'');
 const query=(params.get('q')||'').trim();
 const rawCategory=params.get('category')||'';
 const active=categories.includes(rawCategory)?rawCategory:'All';
 const counts=useMemo(()=>Object.fromEntries([['All',offerItems.length],...categories.map(category=>[category,offerItems.filter(entry=>entry.item.category===category).length])]),[]);
 useEffect(()=>setSearch(query),[query]);
 useEffect(()=>{
  const timer=window.setTimeout(()=>setDebounced(search),200);
  return()=>window.clearTimeout(timer);
 },[search]);
 useEffect(()=>{
  if(debounced===query)return;
  setParams(old=>{
   const next=new URLSearchParams(old);
   if(debounced.trim())next.set('q',debounced.trim());else next.delete('q');
   next.delete('page');
   return next;
  },{replace:true});
 },[debounced,query,setParams]);
 useEffect(()=>{
  if(rawCategory&&!categories.includes(rawCategory)){
   setParams(old=>{
    const next=new URLSearchParams(old);
    next.delete('category');
    next.delete('page');
    return next;
   },{replace:true});
  }
 },[rawCategory,setParams]);
 const filtered=useMemo(()=>offerItems.filter(({offer,item})=>
  (active==='All'||item.category===active)&&
  (!query||normalize([offer.title,offer.description,offer.badge,offer.sourceNote,item.name,item.category,(item.aliases||[]).join(' ')].filter(Boolean).join(' ')).includes(normalize(query)))
 ),[active,query]);
 const setCategory=category=>{
  setParams(old=>{
   const next=new URLSearchParams(old);
   if(category==='All')next.delete('category');else next.set('category',category);
   next.delete('page');
   return next;
  },{replace:true});
 };
 const clearSearch=()=>{
  setSearch('');
  setDebounced('');
  setParams(old=>{
   const next=new URLSearchParams(old);
   next.delete('q');
   next.delete('page');
   return next;
  },{replace:true});
 };
 return <PageShell className="catalogue-page offers-page" eyebrow="KFC Uganda · Offers" title="Explore the offers" intro={offerItems.length+' selected KFC Uganda favourites, sorted by reference price.'}>
  <div className="menu-toolbar">
   <div className="menu-toolbar-spacer" aria-hidden="true"/>
   <nav className="menu-filters" aria-label="Offer categories">
    <button className="filter-pill" type="button" aria-current={active==='All'?'true':undefined} onClick={()=>setCategory('All')}>All <span>({counts.All})</span></button>
    {categories.map(category=><button className="filter-pill" type="button" key={category} aria-current={active===category?'true':undefined} onClick={()=>setCategory(category)}>{category} <span>({counts[category]||0})</span></button>)}
   </nav>
   <form className="menu-search" role="search" onSubmit={event=>event.preventDefault()}>
    <label htmlFor="offers-search">Search offers</label>
    <div className="menu-search-control"><span aria-hidden="true">⌕</span><input id="offers-search" type="search" aria-label="Search offers" value={search} onChange={event=>setSearch(event.target.value)} placeholder="Search buckets and favourites…"/>{search&&<button type="button" className="search-clear" aria-label="Clear offer search" onClick={clearSearch}>×</button>}</div>
   </form>
  </div>
  <p className="catalogue-price-note">{menuData.priceNotice}</p>
  <div className="catalogue-result-bar"><p aria-live="polite">Showing {filtered.length} of {offerItems.length} menu references</p>{query&&<button type="button" className="text-reset" onClick={clearSearch}>Clear search</button>}</div>
  <p className="catalogue-source-note">These are sourced Kampala menu references, not active discounts or redeemable promotions. Confirm branch availability and price before ordering.</p>
  <section className="menu-section" aria-label="KFC Uganda offers">
   {filtered.length?<div className="menu-grid offers-grid">{filtered.map(({offer,item},index)=><MenuCard key={offer.id} item={{...item,name:offer.title||item.name,description:offer.description||item.description,offerBadge:offer.badge}} priority={index<4} className="offer-card"/>)}</div>:<div className="catalogue-empty"><h3>{query||rawCategory?'No offers match those filters.':'No current menu references are available.'}</h3><p>Try another category or a broader search.</p><button type="button" className="button button--secondary" onClick={()=>{setSearch('');setDebounced('');setParams({}, {replace:true});}}>Reset filters</button></div>}
  </section>
 </PageShell>;
}
