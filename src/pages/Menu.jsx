import {useMemo,useState} from 'react';
import {useLocation} from 'react-router-dom';
import PageShell from '../components/layout/PageShell.jsx';
import MenuNav from '../components/menu/MenuNav.jsx';
import MenuCard from '../components/menu/MenuCard.jsx';
import CartBar from '../components/menu/CartBar.jsx';
import menuData from '../data/menu.json';
export default function Menu(){
 const location=useLocation();const categories=['All',...new Set(menuData.items.map(item=>item.category))];
 const [active,setActive]=useState(location.state?.category||'All');const [query,setQuery]=useState('');const [filter,setFilter]=useState('All');
 const shown=useMemo(()=>menuData.items.filter(item=>(active==='All'||item.category===active)&&(`${item.name} ${item.description}`.toLowerCase().includes(query.toLowerCase()))&&(filter==='All'||item.tags.includes(filter)) ),[active,query,filter]);
 const grouped=active==='All'?categories.slice(1):[active];
 return <><PageShell eyebrow="The menu" title="Something good is cooking." intro="Browse the menu, find a favourite and make it yours. Prices are public references, not a live KFC Uganda feed."><div className="notice mb-3">Menu prices and product availability can change. Confirm final details with KFC Uganda before ordering.</div><div className="field mb-2"><label htmlFor="menu-search">Search the menu</label><input id="menu-search" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search chicken, burgers, buckets…" /></div><MenuNav categories={categories} active={active} onSelect={setActive}/><div className="pill-row mt-2 mb-3" aria-label="Filter menu"><button type="button" className="filter-pill" aria-pressed={filter==='All'} onClick={()=>setFilter('All')}>All items</button>{['Value','Spicy','Sharing','Meal','Snack','Drink'].map(tag=><button type="button" key={tag} className="filter-pill" aria-pressed={filter===tag} onClick={()=>setFilter(tag)}>{tag}</button>)}</div>{shown.length===0?<p className="notice">No menu items match that search. Try another name or remove a filter.</p>:grouped.map(category=>{const items=shown.filter(item=>item.category===category);return items.length?<section className="menu-section" key={category}><h2>{category}</h2><div className="grid-auto">{items.map(item=><MenuCard item={item} key={item.slug}/>)}</div></section>:null})}<p className="muted mt-3">Nutrition and allergen information has not been supplied in a verified KFC Uganda dataset. Ask the restaurant before ordering if you have a food allergy.</p></PageShell><CartBar/></>;
}