import {useMemo,useState} from 'react';
import {useLocation} from 'react-router-dom';
import PageShell from '../components/layout/PageShell.jsx';
import MenuNav from '../components/menu/MenuNav.jsx';
import MenuCard from '../components/menu/MenuCard.jsx';
import CartBar from '../components/menu/CartBar.jsx';
import menuData from '../data/menu.json';

const categories=['Buckets','Streetwise','Chicken Pieces','Box Meals','Burgers','Wings','Snacks','Drinks'];
const visibleItems=menuData.items.filter(item=>Boolean(item.photo));

export default function Menu(){
 const location=useLocation();
 const requestedCategory=location.state?.category;
 const [active,setActive]=useState(categories.includes(requestedCategory)?requestedCategory:'All');
 const [query,setQuery]=useState('');
 const [filter,setFilter]=useState('All');
 const shown=useMemo(()=>visibleItems.filter(item=>
  (active==='All'||item.category===active)&&
  (`${item.name} ${item.description}`.toLowerCase().includes(query.toLowerCase()))&&
  (filter==='All'||item.tags.includes(filter))
 ),[active,query,filter]);
 return <>
  <PageShell eyebrow="The KFC Uganda menu" title="Choose your KFC." intro="A photo-verified selection of KFC Uganda menu references. The live branch menu, exact prices and availability still need franchise confirmation.">
   <div className="notice mb-3"><strong>Menu references, not a live POS feed.</strong> Prices are dated public references. Products without an approved, matching image are withheld from this photo-led selection rather than shown with a placeholder.</div>
   <div className="field mb-2"><label htmlFor="menu-search">Search the menu</label><input id="menu-search" type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search chicken, burgers, buckets…"/></div>
   <MenuNav categories={['All',...categories]} active={active} onSelect={setActive}/>
   <div className="pill-row mt-2 mb-3" aria-label="Filter menu">
    <button type="button" className="filter-pill" aria-pressed={filter==='All'} onClick={()=>setFilter('All')}>All items</button>
    {['Value','Spicy','Sharing','Meal','Snack','Drink'].map(tag=><button type="button" key={tag} className="filter-pill" aria-pressed={filter===tag} onClick={()=>setFilter(tag)}>{tag}</button>)}
   </div>
   <section className="menu-section" aria-labelledby="menu-selection-title">
    <h2 id="menu-selection-title">{active==='All'?'Photo-verified favourites':active}</h2>
    {shown.length
     ?<div className="grid-auto menu-grid menu-grid--balanced">{shown.map(item=><MenuCard item={item} key={item.slug}/>)}</div>
     :<p className="notice">No photo-verified items match this selection yet. Choose another category or clear your search.</p>}
   </section>
   <p className="muted mt-3">The wider menu needs current branch-approved product photography and a verified catalogue before every item can be listed here. Ask the selected branch for current price, ingredients and allergen information.</p>
  </PageShell>
  <CartBar/>
 </>;
}
