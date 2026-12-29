import {useEffect,useMemo,useRef,useState} from 'react';
import {Link,useLocation,useSearchParams} from 'react-router-dom';
import PageShell from '../components/layout/PageShell.jsx';
import MenuCard from '../components/menu/MenuCard.jsx';
import CartBar from '../components/menu/CartBar.jsx';
import menuData from '../data/menu.json';

const CATEGORIES=menuData.categoryOrder;
const slugify=value=>value.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const categoryFor=value=>CATEGORIES.find(category=>slugify(category)===value)||'All';
const normalize=value=>String(value||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase();
const money=value=>'USh '+Number(value).toLocaleString('en-UG');
const rangeText=(range,value)=>range&&range[0]!==range[1]?money(range[0])+'–'+money(range[1]):money(value);
const totalPages=count=>{if(!count)return 1;const pages=Math.ceil(count/12);const rem=count%12;return pages>1&&rem>0&&rem<3?pages-1:pages;};
const takePage=(all,page)=>{if(all.length<=12)return all;const pages=totalPages(all.length);const rem=all.length%12;const size=page===pages&&pages<Math.ceil(all.length/12)?12+rem:12;return all.slice((page-1)*12,(page-1)*12+size);};
const pageUrl=(path,params,n)=>{const next=new URLSearchParams(params);if(n<=1)next.delete('page');else next.set('page',String(n));return path+(next.toString()?'?'+next.toString():'');};
function Pagination({page,pages,path,params,label}){if(pages<=1)return null;return <nav className="catalogue-pagination" aria-label={label}><Link className="pagination-step" to={pageUrl(path,params,page-1)} aria-disabled={page===1?'true':undefined} tabIndex={page===1?-1:0} onClick={page===1?event=>event.preventDefault():undefined}>Previous</Link><div className="pagination-pages">{Array.from({length:pages},(_,i)=>i+1).map(number=><Link key={number} to={pageUrl(path,params,number)} aria-current={page===number?'page':undefined}>{number}</Link>)}</div><span className="pagination-status" aria-live="polite">Page {page} of {pages}</span><Link className="pagination-step" to={pageUrl(path,params,page+1)} aria-disabled={page===pages?'true':undefined} tabIndex={page===pages?-1:0} onClick={page===pages?event=>event.preventDefault():undefined}>Next</Link></nav>;}
export default function Menu(){
 const location=useLocation();
 const [params,setParams]=useSearchParams();
 const heading=useRef(null);
 const lastPage=useRef(Math.max(1,Number.parseInt(params.get('page')||'1',10)||1));
 const [searchInput,setSearchInput]=useState(params.get('q')||'');
 const [debounced,setDebounced]=useState(params.get('q')||'');
 const rawCategory=params.get('category')||'';
 const active=categoryFor(rawCategory);
 const query=params.get('q')||'';
 const requested=Math.max(1,Number.parseInt(params.get('page')||'1',10)||1);
 const items=menuData.items;
 const counts=useMemo(()=>Object.fromEntries(CATEGORIES.map(category=>[category,items.filter(item=>item.category===category).length])),[items]);
 useEffect(()=>setSearchInput(query),[query]);
 useEffect(()=>{const timer=window.setTimeout(()=>setDebounced(searchInput),200);return()=>window.clearTimeout(timer);},[searchInput]);
 useEffect(()=>{if(debounced===query)return;setParams(old=>{const next=new URLSearchParams(old);if(debounced.trim())next.set('q',debounced.trim());else next.delete('q');next.delete('page');return next;},{replace:true});},[debounced,query,setParams]);
 useEffect(()=>{if(rawCategory&&!CATEGORIES.includes(active))setParams(old=>{const next=new URLSearchParams(old);next.delete('category');next.delete('page');return next;},{replace:true});},[rawCategory,active,setParams]);
 const filtered=useMemo(()=>items.filter(product=>(active==='All'||product.category===active)&&(!normalize(query)||normalize([product.name,product.alternateName,(product.aliases||[]).join(' '),product.description,product.category].filter(Boolean).join(' ')).includes(normalize(query)))),[items,active,query]);
 const photoItems=filtered.filter(product=>product.imageUrl);
 const missing=filtered.filter(product=>!product.imageUrl);
 const pages=totalPages(photoItems.length);
 const page=Math.min(requested,pages);
 const visible=takePage(photoItems,page);
 useEffect(()=>{if(page!==requested)setParams(old=>{const next=new URLSearchParams(old);if(page===1)next.delete('page');else next.set('page',String(page));return next;},{replace:true});if(lastPage.current!==page){lastPage.current=page;requestAnimationFrame(()=>{heading.current?.focus({preventScroll:true});heading.current?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});});}},[page,requested,setParams]);
 const setCategory=category=>setParams(old=>{const next=new URLSearchParams(old);if(category==='All')next.delete('category');else next.set('category',slugify(category));next.delete('page');return next;},{replace:true});
 const clearSearch=()=>{setSearchInput('');setDebounced('');setParams(old=>{const next=new URLSearchParams(old);next.delete('q');next.delete('page');return next;},{replace:true});};
 const linkParams=new URLSearchParams(params);
 const groups=active==='All'?CATEGORIES.filter(category=>visible.some(product=>product.category===category)):[active];
 return <>
  <PageShell className="catalogue-page menu-catalogue-page" eyebrow="The KFC Uganda menu" title="Good things, made to share." intro="Explore a composite KFC Uganda menu reference. Branch availability and prices may change.">
   <div className="menu-toolbar">
    <div className="menu-toolbar-spacer" aria-hidden="true"/>
    <nav className="menu-filters" aria-label="Menu categories">
     <button className="filter-pill" type="button" aria-current={active==='All'?'true':undefined} onClick={()=>setCategory('All')}>All <span>({items.length})</span></button>
     {CATEGORIES.map(category=><button className="filter-pill" type="button" key={category} aria-current={active===category?'true':undefined} onClick={()=>setCategory(category)}>{category} <span>({counts[category]||0})</span></button>)}
    </nav>
    <form className="menu-search" role="search" onSubmit={event=>event.preventDefault()}>
     <label htmlFor="menu-search-input">Search menu</label><div className="menu-search-control"><span aria-hidden="true">⌕</span><input id="menu-search-input" type="search" aria-label="Search menu" value={searchInput} onChange={event=>setSearchInput(event.target.value)} placeholder="Search chicken, burgers, sides…"/>{searchInput&&<button type="button" className="search-clear" aria-label="Clear menu search" onClick={clearSearch}>×</button>}</div>
    </form>
   </div>
   <p className="catalogue-price-note">{menuData.priceNotice}</p>
   <div className="catalogue-result-bar"><p aria-live="polite">Showing {visible.length} of {photoItems.length} photo-backed items <span>· {filtered.length} total catalogue matches</span></p>{query&&<button type="button" className="text-reset" onClick={clearSearch}>Clear search</button>}</div>
   <div className="catalogue-source-note">This is a reference menu, not a live ordering feed. Items without a distinct verified photo remain listed below and are not given substitute imagery.</div>
   <section className="menu-section" aria-labelledby="menu-grid-heading">
    <div className="menu-section-heading"><div><p className="eyebrow">{active==='All'?'Browse the menu':active}</p><h2 id="menu-grid-heading" ref={heading} tabIndex="-1">{active==='All'?'The menu, category by category.':active}</h2>{active!=='All'&&<p>{menuData.categoryDescriptions?.[active]}</p>}</div><span>{photoItems.length} photo-backed items</span></div>
    {visible.length?<div className="menu-grid">{groups.map(category=>{const group=visible.filter(product=>product.category===category);return group.length?<section className="menu-grid-category" key={category}><header className="menu-category-heading"><div><h3>{category}</h3><p>{menuData.categoryDescriptions?.[category]}</p></div><span>{counts[category]} items</span></header><div className="menu-grid menu-grid--inner">{group.map((product,index)=><MenuCard item={product} key={product.slug} priority={(page-1)*12+index<4}/>)}</div></section>:null;})}</div>:<div className="catalogue-empty"><p className="eyebrow">No matches</p><h3>{query?'Nothing matches “'+query+'”.':'No photo-backed products in this category yet.'}</h3><p>Try another search or browse one of these categories.</p><div>{['Burgers','Buckets','Streetwise'].map(category=><button type="button" className="filter-pill" key={category} onClick={()=>setCategory(category)}>{category}</button>)}</div><button type="button" className="button button--secondary" onClick={()=>{clearSearch();setCategory('All');}}>Reset filters</button></div>}
   </section>
   {missing.length>0&&<details className="catalogue-missing-photos"><summary>{missing.length} listed products awaiting distinct verified photography</summary><ul>{missing.map(product=><li key={product.slug}><span>{product.name}</span><span>{rangeText(product.priceRange,product.price)}</span></li>)}</ul></details>}
   <Pagination page={page} pages={pages} path={location.pathname} params={linkParams} label="Menu pagination"/>
  </PageShell>
  <CartBar/>
 </>;
}
