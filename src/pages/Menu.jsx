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

 const tags=['All','Value','Spicy','Sharing','Meal','Snack','Drink'];

 return <>
  <PageShell className="catalogue-page menu-catalogue-page" eyebrow="The KFC Uganda menu" title="Choose your KFC." intro="Photo-backed KFC favourites. Check the live menu with your selected branch for current prices and availability.">
   <div className="catalogue-controls">
    <MenuNav categories={['All',...categories]} active={active} onSelect={setActive}/>
    <div className="catalogue-tag-filters" role="group" aria-label="Filter menu items">
     {tags.map(tag=><button type="button" key={tag} className="filter-pill" aria-current={filter===tag?'true':undefined} aria-pressed={filter===tag} onClick={()=>setFilter(tag)}>{tag==='All'?'All items':tag}</button>)}
    </div>
   </div>
   <div className="catalogue-search field"><label htmlFor="menu-search">Search the menu</label><input id="menu-search" type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search chicken, burgers, buckets…"/></div>
   <div className="notice catalogue-notice"><strong>Menu references, not a live POS feed.</strong> Products without a matching photo are withheld from the photo-led selection rather than shown with placeholders.</div>
   <section className="menu-section" aria-labelledby="menu-selection-title">
    <h2 id="menu-selection-title">{active==='All'?'Photo-verified favourites':active}</h2>
    {shown.length
     ?<div className="grid-auto menu-grid menu-grid--balanced">{shown.map(item=><MenuCard item={item} key={item.slug}/>)}</div>
     :<p className="notice">No photo-verified items match this selection. Choose another category or clear your search.</p>}
   </section>
   <p className="muted catalogue-footnote">The wider menu still needs current branch-approved product photography and a verified catalogue. Ask the selected branch for exact contents, price and allergen information.</p>
  </PageShell>
  <CartBar/>
 </>;
}
