import {useCallback,useEffect,useMemo,useRef,useState} from 'react';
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
const PAGE_SIZE=12;
function Pagination({page,pages,hrefFor}){
 if(pages<=1)return null;
 const previous=page>1? <Link className="pagination-step" to={hrefFor(page-1)}>Previous</Link>:<span className="pagination-step" aria-disabled="true">Previous</span>;
 const next=page<pages? <Link className="pagination-step" to={hrefFor(page+1)}>Next</Link>:<span className="pagination-step" aria-disabled="true">Next</span>;
 return <nav className="catalogue-pagination" aria-label="Menu pagination">{previous}<div className="pagination-pages">{Array.from({length:pages},(_,index)=>index+1).map(number=>number===page?<span key={number} aria-current="page">{number}</span>:<Link key={number} to={hrefFor(number)}>{number}</Link>)}</div><span className="pagination-status" aria-live="polite">Page {page} of {pages}</span>{next}</nav>;
}
const rangeText=(range,value)=>range&&range[0]!==range[1]?money(range[0])+'–'+money(range[1]):money(value);

export default function Menu(){
 const location=useLocation();
 const navigate=useNavigate();
 const {page:routePage}=useParams();
 const [searchParams]=useSearchParams();
 const searchInputRef=useRef(null);
 const localized=location.pathname.startsWith('/lg/');
 const basePath=localized?'/lg/menu/':'/menu/';
 const queryString=searchParams.toString();
 const query=(searchParams.get('q')||'').trim();
 const rawCategory=searchParams.get('category')||'';
 const active=categoryFor(rawCategory);
 const [searchInput,setSearchInput]=useState(query);
 const [debounced,setDebounced]=useState(query);
 const items=useMemo(()=>[...menuData.items].sort((a,b)=>(a.priceRange?.[0]??a.price)-(b.priceRange?.[0]??b.price)||a.name.localeCompare(b.name)),[]);
 const counts=useMemo(()=>Object.fromEntries(CATEGORIES.map(category=>[category,items.filter(item=>item.category===category).length])),[items]);

 useEffect(()=>setSearchInput(query),[query]);
 useEffect(()=>{const timer=window.setTimeout(()=>setDebounced(searchInput),200);return()=>window.clearTimeout(timer);},[searchInput]);
 useEffect(()=>{
  if(debounced===query)return;
  const next=new URLSearchParams(queryString);
  if(debounced.trim())next.set('q',debounced.trim());else next.delete('q');
  next.delete('page');
  navigate(basePath+(next.toString()?'?'+next.toString():''),{replace:true});
 },[basePath,debounced,navigate,query,queryString]);
 useEffect(()=>{
  if(rawCategory&&active==='All'&&slugify(rawCategory)!=='all'){
   const next=new URLSearchParams(queryString);
   next.delete('category');
   next.delete('page');
   navigate(basePath+(next.toString()?'?'+next.toString():''),{replace:true});
  }
 },[active,basePath,navigate,queryString,rawCategory]);

 const filtered=useMemo(()=>items.filter(item=>(active==='All'||item.category===active)&&(!normalize(query)||normalize([item.name,item.alternateName,(item.aliases||[]).join(' '),item.description,item.category].filter(Boolean).join(' ')).includes(normalize(query)))),[items,active,query]);
 const totalPages=Math.max(1,Math.ceil(filtered.length/PAGE_SIZE));
 const parsedPage=Number.parseInt(routePage||'1',10);
 const currentPage=Math.min(Math.max(Number.isFinite(parsedPage)?parsedPage:1,1),totalPages);
 const startIndex=(currentPage-1)*PAGE_SIZE;
 const visible=filtered.slice(startIndex,startIndex+PAGE_SIZE);
 const missingPhotos=filtered.filter(item=>!item.imageUrl);
 const hrefForPage=useCallback(page=>{
  const path=page<=1?basePath:(localized?'/lg/menu/page/'+page+'/':'/menu/page/'+page+'/');
  return path+(queryString?'?'+queryString:'');
 },[basePath,localized,queryString]);
 useEffect(()=>{
  if(routePage&&Number.parseInt(routePage,10)!==currentPage){
   navigate(hrefForPage(currentPage),{replace:true});
  }
 },[currentPage,hrefForPage,navigate,routePage]);
 const setCategory=category=>{
  const next=new URLSearchParams(queryString);
  if(category==='All')next.delete('category');else next.set('category',slugify(category));
  next.delete('page');
  navigate(basePath+(next.toString()?'?'+next.toString():''),{replace:true});
 };
 const clearSearch=()=>{
  setSearchInput('');
  setDebounced('');
  const next=new URLSearchParams(queryString);
  next.delete('q');
  next.delete('page');
  navigate(basePath+(next.toString()?'?'+next.toString():''),{replace:true});
  requestAnimationFrame(()=>searchInputRef.current?.focus());
 };

 return <>
  <PageShell className="catalogue-page menu-catalogue-page" eyebrow="KFC Uganda · Menu" title="Explore the menu" intro={menuData.items.length+' KFC Uganda favourites, sorted by reference price.'}>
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
   <div className="catalogue-result-bar"><p aria-live="polite">{filtered.length?('Showing '+(startIndex+1)+'–'+Math.min(startIndex+PAGE_SIZE,filtered.length)+' of '+filtered.length+' menu items'):'No menu items found'}</p>{query&&<button type="button" className="text-reset" onClick={clearSearch}>Clear search</button>}</div>
   <div className="catalogue-source-note">Reference menu only — not a live ordering feed. Branch availability and prices may vary. Product photography is matched where a verified source image is available.</div>
   <section className="menu-section" aria-label="Complete KFC Uganda menu">
    <div className="menu-grid">{visible.map((item,index)=><MenuCard item={item} key={item.slug} priority={index<4}/>)}</div>
    {filtered.length===0&&<div className="catalogue-empty"><p className="eyebrow">No matches</p><h3>{query?'Nothing matches “'+query+'”.':'No items in this category yet.'}</h3><p>Try another search or browse one of these categories.</p><div>{['Burgers','Buckets','Streetwise'].map(category=><button type="button" className="filter-pill" key={category} onClick={()=>setCategory(category)}>{category}</button>)}</div><button type="button" className="button button--secondary" onClick={()=>{clearSearch();setCategory('All');}}>Reset filters</button></div>}
   </section>
   <Pagination page={currentPage} pages={totalPages} hrefFor={hrefForPage}/>
   {missingPhotos.length>0&&<details className="catalogue-missing-photos"><summary>{missingPhotos.length} products still need matched, verified photography</summary><ul>{missingPhotos.map(item=><li key={item.slug}><span>{item.name}</span><span>{rangeText(item.priceRange,item.price)}</span></li>)}</ul></details>}
  </PageShell>
  <CartBar/>
 </>;
}
