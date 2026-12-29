import {useEffect,useMemo,useRef,useState} from 'react';
import {Link,useLocation,useNavigate,useParams,useSearchParams} from 'react-router-dom';
import PageShell from '../components/layout/PageShell.jsx';
import MenuCard from '../components/menu/MenuCard.jsx';
import CartBar from '../components/menu/CartBar.jsx';
import menuData from '../data/menu.json';

const CATEGORIES=menuData.categoryOrder;
const slugify=value=>value.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const categoryFor=value=>{const normalized=slugify(String(value||'').trim());return !normalized||normalized==='all'?'All':CATEGORIES.find(category=>slugify(category)===normalized)||'All';};
const normalize=value=>String(value||'').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase();
const money=value=>'USh '+Number(value).toLocaleString('en-UG');
const rangeText=(range,value)=>range&&range[0]!==range[1]?money(range[0])+'–'+money(range[1]):money(value);
const totalPages=count=>{if(!count)return 1;const pages=Math.ceil(count/12),rem=count%12;return pages>1&&rem>0&&rem<3?pages-1:pages;};
const takePage=(items,page)=>{if(items.length<=12)return items;const pages=totalPages(items.length),rem=items.length%12;const lastSize=page===pages&&pages<Math.ceil(items.length/12)?12+rem:12;return items.slice((page-1)*12,(page-1)*12+lastSize);};
const pageUrl=(basePath,params,page)=>{const next=new URLSearchParams(params);next.delete('page');const path=page<=1?basePath:basePath+'page/'+page+'/';return path+(next.toString()?'?'+next.toString():'');};

function Pagination({page,pages,basePath,params}){
 if(pages<=1)return null;
 return <nav className="catalogue-pagination" aria-label="Menu pagination">
  {page===1?<span className="pagination-step" aria-disabled="true">Previous</span>:<Link className="pagination-step" to={pageUrl(basePath,params,page-1)}>Previous</Link>}
  <div className="pagination-pages">{Array.from({length:pages},(_,i)=>i+1).map(number=><Link key={number} to={pageUrl(basePath,params,number)} aria-current={page===number?'page':undefined}>{number}</Link>)}</div>
  <span className="pagination-status" aria-live="polite">Page {page} of {pages}</span>
  {page===pages?<span className="pagination-step" aria-disabled="true">Next</span>:<Link className="pagination-step" to={pageUrl(basePath,params,page+1)}>Next</Link>}
 </nav>;
}

export default function Menu(){
 const location=useLocation();
 const navigate=useNavigate();
 const routeParams=useParams();
 const [searchParams]=useSearchParams();
 const heading=useRef(null);
 const searchInputRef=useRef(null);
 const localized=location.pathname.startsWith('/lg/');
 const basePath=localized?'/lg/menu/':'/menu/';
 const queryString=searchParams.toString();
 const query=(searchParams.get('q')||'').trim();
 const rawCategory=searchParams.get('category')||'';
 const active=categoryFor(rawCategory);
 const rawPage=routeParams.page||searchParams.get('page')||'1';
 const requested=Math.max(1,Number.parseInt(rawPage,10)||1);
 const [searchInput,setSearchInput]=useState(query);
 const [debounced,setDebounced]=useState(query);
 const previousPage=useRef(requested);
 const items=menuData.items;
 const counts=useMemo(()=>Object.fromEntries(CATEGORIES.map(category=>[category,items.filter(item=>item.category===category).length])),[items]);

 useEffect(()=>setSearchInput(query),[query]);
 useEffect(()=>{const timer=window.setTimeout(()=>setDebounced(searchInput),200);return()=>window.clearTimeout(timer);},[searchInput]);
 useEffect(()=>{
  if(debounced===query)return;
  const next=new URLSearchParams(queryString);
  if(debounced.trim())next.set('q',debounced.trim());else next.delete('q');
  next.delete('page');
  navigate(pageUrl(basePath,next,1),{replace:true});
 },[basePath,debounced,navigate,query,queryString]);
 useEffect(()=>{
  if(rawCategory&&active==='All'&&slugify(rawCategory)!=='all'){
   const next=new URLSearchParams(queryString);
   next.delete('category');
   next.delete('page');
   navigate(pageUrl(basePath,next,1),{replace:true});
  }
 },[active,basePath,navigate,queryString,rawCategory]);

 const filtered=useMemo(()=>items.filter(item=>(active==='All'||item.category===active)&&(!normalize(query)||normalize([item.name,item.alternateName,(item.aliases||[]).join(' '),item.description,item.category].filter(Boolean).join(' ')).includes(normalize(query)))),[items,active,query]);
 const catalogueItems=filtered;
 const missingPhotos=filtered.filter(item=>!item.imageUrl);
 const pages=totalPages(catalogueItems.length);
 const page=Math.min(requested,pages);
 const visible=takePage(catalogueItems,page);
 useEffect(()=>{
  const legacyPage=searchParams.has('page');
  if(page!==requested||legacyPage){
   const next=new URLSearchParams(queryString);
   next.delete('page');
   navigate(pageUrl(basePath,next,page),{replace:true});
  }
  if(previousPage.current!==page){
   previousPage.current=page;
   requestAnimationFrame(()=>{heading.current?.focus({preventScroll:true});heading.current?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});});
  }
 },[basePath,navigate,page,queryString,requested,searchParams]);
 const setCategory=category=>{
  const next=new URLSearchParams(queryString);
  if(category==='All')next.delete('category');else next.set('category',slugify(category));
  next.delete('page');
  navigate(pageUrl(basePath,next,1),{replace:true});
 };
 const clearSearch=()=>{
  setSearchInput('');
  setDebounced('');
  const next=new URLSearchParams(queryString);
  next.delete('q');
  next.delete('page');
  navigate(pageUrl(basePath,next,1),{replace:true});
  requestAnimationFrame(()=>searchInputRef.current?.focus());
 };
 const groups=active==='All'?CATEGORIES.filter(category=>visible.some(item=>item.category===category)):[active];
 const linkParams=new URLSearchParams(queryString);

 return <>
  <PageShell className="catalogue-page menu-catalogue-page" eyebrow="The KFC Uganda menu" title="Good things, made to share." intro="Explore a composite KFC Uganda menu reference. Branch availability and prices may change.">
   <div className="menu-toolbar">
    <div className="menu-toolbar-spacer" aria-hidden="true"/>
    <nav className="menu-filters" aria-label="Menu categories">
     <button className="filter-pill" type="button" aria-current={active==='All'?'true':undefined} onClick={()=>setCategory('All')}>All <span>({items.length})</span></button>
     {CATEGORIES.map(category=><button className="filter-pill" type="button" key={category} aria-current={active===category?'true':undefined} onClick={()=>setCategory(category)}>{category} <span>({counts[category]||0})</span></button>)}
    </nav>
    <form className="menu-search" role="search" onSubmit={event=>event.preventDefault()}>
     <label htmlFor="menu-search-input">Search menu</label>
     <div className="menu-search-control"><span aria-hidden="true">⌕</span><input ref={searchInputRef} id="menu-search-input" type="search" aria-label="Search the menu" value={searchInput} onChange={event=>setSearchInput(event.target.value)} placeholder="Search chicken, burgers, sides…"/>{searchInput&&<button type="button" className="search-clear" aria-label="Clear menu search" onClick={clearSearch}>×</button>}</div>
    </form>
   </div>
   <noscript><p className="catalogue-source-note">JavaScript is disabled. Search and category filters are unavailable; static menu pages and numbered pagination remain accessible.</p></noscript>
   <p className="catalogue-price-note">{menuData.priceNotice}</p>
   <div className="catalogue-result-bar"><p aria-live="polite">Showing {visible.length} of {catalogueItems.length} items <span>· {filtered.length} catalogue matches</span></p>{query&&<button type="button" className="text-reset" onClick={clearSearch}>Clear search</button>}</div>
   <div className="catalogue-source-note">This is a reference menu, not a live ordering feed. The full catalogue remains visible; products without distinct verified photography are clearly labelled rather than assigned substitute images.</div>
   <section className="menu-section" aria-labelledby="menu-grid-heading">
    <div className="menu-section-heading"><div><p className="eyebrow">{active==='All'?'Browse the menu':active}</p><h2 id="menu-grid-heading" ref={heading} tabIndex="-1">{active==='All'?'The menu, category by category.':active}</h2>{active!=='All'&&<p>{menuData.categoryDescriptions?.[active]}</p>}</div><span>{catalogueItems.length} catalogue items</span></div>
    {visible.length?<div className="menu-grid">{groups.map(category=>{
      const group=visible.filter(item=>item.category===category);
      return group.length?<section className="menu-grid-category" key={category}><header className="menu-category-heading"><div><h3>{category}</h3><p>{menuData.categoryDescriptions?.[category]}</p></div><span>{counts[category]} items</span></header><div className="menu-grid menu-grid--inner">{group.map(item=><MenuCard item={item} key={item.slug} priority={visible.indexOf(item)<4}/>)}</div></section>:null;
    })}</div>:<div className="catalogue-empty"><p className="eyebrow">No matches</p><h3>{query?'Nothing matches “'+query+'”.':'No photo-backed products in this category yet.'}</h3><p>Try another search or browse one of these categories.</p><div>{['Burgers','Buckets','Streetwise'].map(category=><button type="button" className="filter-pill" key={category} onClick={()=>setCategory(category)}>{category}</button>)}</div><button type="button" className="button button--secondary" onClick={()=>{clearSearch();setCategory('All');}}>Reset filters</button></div>}
   </section>
   {missingPhotos.length>0&&<details className="catalogue-missing-photos"><summary>{missingPhotos.length} listed products awaiting distinct verified photography</summary><ul>{missingPhotos.map(item=><li key={item.slug}><span>{item.name}</span><span>{rangeText(item.priceRange,item.price)}</span></li>)}</ul></details>}
   <Pagination page={page} pages={pages} basePath={basePath} params={linkParams}/>
  </PageShell>
  <CartBar/>
 </>;
}
