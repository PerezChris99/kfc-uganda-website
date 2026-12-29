import {useMemo,useState} from 'react';
import {useLocation} from 'react-router-dom';
import PageShell from '../components/layout/PageShell.jsx';
import MenuNav from '../components/menu/MenuNav.jsx';
import MenuCard from '../components/menu/MenuCard.jsx';
import CartBar from '../components/menu/CartBar.jsx';
import menuData from '../data/menu.json';

export default function Menu(){
 const location=useLocation();
 const categories=['All',...new Set(menuData.items.map(item=>item.category))];
 const [active,setActive]=useState(location.state?.category||'All');
 const [query,setQuery]=useState('');
 const [filter,setFilter]=useState('All');
 const shown=useMemo(()=>menuData.items.filter(item=>(active==='All'||item.category===active)&&(`${item.name} ${item.description}`.toLowerCase().includes(query.toLowerCase()))&&(filter==='All'||item.tags.includes(filter))),[active,query,filter]);
 const grouped=active==='All'?categories.slice(1):[active];
 return <>
  <PageShell eyebrow="The KFC Uganda menu" title="Choose your KFC." intro="A compact look at familiar menu favourites and Ugandan price references. The live menu, exact branch prices and availability still need franchise confirmation.">
   <div className="notice mb-3"><strong>Menu reference, not a live POS feed.</strong> Prices shown are reference figures, not a branch quote. Product sizes, sides, availability, ingredients, nutrition and allergens must be confirmed with KFC Uganda before launch.</div>
   <div className="field mb-2"><label htmlFor="menu-search">Search the menu</label><input id="menu-search" type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search chicken, burgers, buckets…"/></div>
   <MenuNav categories={categories} active={active} onSelect={setActive}/>
   <div className="pill-row mt-2 mb-3" aria-label="Filter menu">
    <button type="button" className="filter-pill" aria-pressed={filter==='All'} onClick={()=>setFilter('All')}>All items</button>
    {['Value','Spicy','Sharing','Meal','Snack','Drink'].map(tag=><button type="button" key={tag} className="filter-pill" aria-pressed={filter===tag} onClick={()=>setFilter(tag)}>{tag}</button>)}
   </div>
   {shown.length===0?<p className="notice">No menu items match that search. Try another name or remove a filter.</p>:grouped.map(category=>{
    const items=shown.filter(item=>item.category===category);
    return items.length?<section className="menu-section" key={category}><h2>{category}</h2><div className="grid-auto menu-grid">{items.map(item=><MenuCard item={item} key={item.slug}/>)}</div></section>:null;
   })}
   <p className="muted mt-3">The figures are sample references, not guaranteed current prices. Confirm every item with the selected branch. Approved product photography, live menu availability, modifiers and verified nutrition/allergen data must come from the franchise.</p>
  </PageShell>
  <CartBar/>
 </>;
}
