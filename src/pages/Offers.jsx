import {useEffect,useMemo,useRef,useState} from 'react';
import {Link,useLocation,useSearchParams} from 'react-router-dom';
import PageShell from '../components/layout/PageShell.jsx';
import offers from '../data/offers.json';
import menuData from '../data/menu.json';
import Picture from '../components/media/Picture.jsx';
const normalize=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const money=value=>'USh '+Number(value).toLocaleString('en-UG');
const priceLabel=offer=>offer.priceRange&&offer.priceRange[0]!==offer.priceRange[1]?money(offer.priceRange[0])+'–'+money(offer.priceRange[1]):money(offer.price);
const isVisibleOffer=offer=>{if(!offer.imageUrl||offer.status==='expired')return false;const now=Date.now();const starts=offer.startsAt?Date.parse(offer.startsAt):null;const ends=offer.endsAt?Date.parse(offer.endsAt):null;return(!Number.isFinite(starts)||starts<=now)&&(!Number.isFinite(ends)||ends>=now);};
const pageCount=n=>n<=12?1:(n%12>0&&n%12<3?Math.ceil(n/12)-1:Math.ceil(n/12));
const pageSlice=(items,page)=>{if(items.length<=12)return items;const pages=pageCount(items.length),rem=items.length%12;return items.slice((page-1)*12,(page-1)*12+(page===pages&&pages<Math.ceil(items.length/12)?12+rem:12));};
const urlFor=(path,params,n)=>{const next=new URLSearchParams(params);if(n<=1)next.delete('page');else next.set('page',String(n));return path+(next.toString()?'?'+next.toString():'');};
function Pagination({page,pages,path,params}){if(pages<=1)return null;return <nav className="catalogue-pagination" aria-label="Offers pagination"><Link className="pagination-step" to={urlFor(path,params,page-1)} aria-disabled={page===1?'true':undefined} tabIndex={page===1?-1:0} onClick={page===1?e=>e.preventDefault():undefined}>Previous</Link><div className="pagination-pages">{Array.from({length:pages},(_,i)=>i+1).map(n=><Link key={n} to={urlFor(path,params,n)} aria-current={n===page?'page':undefined}>{n}</Link>)}</div><span className="pagination-status" aria-live="polite">Page {page} of {pages}</span><Link className="pagination-step" to={urlFor(path,params,page+1)} aria-disabled={page===pages?'true':undefined} tabIndex={page===pages?-1:0} onClick={page===pages?e=>e.preventDefault():undefined}>Next</Link></nav>;}
function OfferCard({offer,index,item}){const [failed,setFailed]=useState(false);if(failed||!offer.imageUrl)return null;return <article className="card menu-card offer-card"><div className="menu-card-image"><Picture src={offer.imageUrl} alt={'KFC '+offer.title+' product photograph'} width={320} height={320} className="offer-photo" loading={index<4?'eager':'lazy'} priority={index<4} onError={()=>setFailed(true)}/></div><div className="menu-card-content"><div className="menu-card-meta"><span>{offer.badge}</span><span className="source-tag">Kampala listing</span></div><h3>{offer.title}</h3><p className="menu-card-description">{offer.description}</p><div className="menu-card-prices"><span className="price-chip"><small>Reference</small><strong>{priceLabel(offer)}</strong></span>{item?.mealPrice&&<span className="price-chip price-chip--meal"><small>Meal</small><strong>{money(item.mealPrice)}</strong></span>}</div><Link className="menu-card-cta" to={'/menu/'+offer.id}>View menu item <span aria-hidden="true">↗</span></Link><small className="offer-source">{offer.sourceNote}</small></div></article>;}
export default function Offers(){
 const location=useLocation(),[params,setParams]=useSearchParams(),heading=useRef(null),searchRef=useRef(null),last=useRef(Math.max(1,Number(params.get('page')||1)));
 const [search,setSearch]=useState(params.get('q')||''),[debounced,setDebounced]=useState(params.get('q')||'');
 const query=(params.get('q')||'').trim(),requested=Math.max(1,Number.parseInt(params.get('page')||'1',10)||1);
 useEffect(()=>setSearch(query),[query]);
 useEffect(()=>{const t=setTimeout(()=>setDebounced(search),200);return()=>clearTimeout(t);},[search]);
 useEffect(()=>{if(debounced===query)return;setParams(old=>{const next=new URLSearchParams(old);if(debounced.trim())next.set('q',debounced.trim());else next.delete('q');next.delete('page');return next;},{replace:true});},[debounced,query,setParams]);
 const filtered=useMemo(()=>offers.filter(o=>isVisibleOffer(o)&&(!query||normalize([o.title,o.description,o.sourceNote].join(' ')).includes(normalize(query)))),[query]);
 const pages=pageCount(filtered.length),page=Math.min(requested,pages),visible=pageSlice(filtered,page);
 useEffect(()=>{if(page!==requested)setParams(old=>{const next=new URLSearchParams(old);if(page===1)next.delete('page');else next.set('page',String(page));return next;},{replace:true});if(last.current!==page){last.current=page;requestAnimationFrame(()=>{heading.current?.focus({preventScroll:true});heading.current?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});});}},[page,requested,setParams]);
 const clear=()=>{setSearch('');setDebounced('');setParams(old=>{const n=new URLSearchParams(old);n.delete('q');n.delete('page');return n;},{replace:true});requestAnimationFrame(()=>searchRef.current?.focus());};
 const map=new Map(menuData.items.map(i=>[i.slug,i]));
 const linkParams=new URLSearchParams(params);
 return <PageShell className="catalogue-page offers-page" eyebrow="Menu inspiration" title="Favourites worth gathering for." intro="A focused selection of KFC Uganda favourites from the Kampala marketplace menu. This is not a redemption or live offers feed.">
  <div className="menu-toolbar menu-toolbar--search-only"><div className="menu-toolbar-spacer" aria-hidden="true"/><div aria-hidden="true"/><form className="menu-search" role="search" onSubmit={e=>e.preventDefault()}><label htmlFor="offers-search">Search menu highlights</label><div className="menu-search-control"><span aria-hidden="true">⌕</span><input ref={searchRef} id="offers-search" type="search" aria-label="Search menu highlights" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search favourites…"/>{search&&<button type="button" className="search-clear" aria-label="Clear search" onClick={clear}>×</button>}</div></form></div>
  <p className="catalogue-price-note">{menuData.priceNotice}</p><div className="catalogue-result-bar"><p aria-live="polite">Showing {visible.length} of {filtered.length} menu references</p>{query&&<button type="button" className="text-reset" onClick={clear}>Clear search</button>}</div>
  <div className="catalogue-source-note">These are sourced Kampala menu references, not active discounts or redeemable promotions. Confirm branch availability and price before ordering.</div>
  <section className="menu-section" aria-labelledby="offers-grid-heading"><div className="menu-section-heading"><div><p className="eyebrow">KFC favourites</p><h2 id="offers-grid-heading" tabIndex="-1" ref={heading}>Discover a favourite.</h2></div><span>{filtered.length} items</span></div>
   {visible.length?<div className="menu-grid offers-grid">{visible.map((offer,index)=><OfferCard key={offer.id} offer={offer} index={index} item={map.get(offer.id)}/>)}</div>:<div className="catalogue-empty"><h3>{query?'Nothing matches “'+query+'”.':'No current menu references are available.'}</h3><p>Try a broader search.</p><button type="button" className="button button--secondary" onClick={clear}>Reset search</button></div>}
  </section>
  <Pagination page={page} pages={pages} path={location.pathname} params={linkParams}/>
 </PageShell>;
}
