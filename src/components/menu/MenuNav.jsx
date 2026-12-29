import {Link} from 'react-router-dom';

export default function MenuNav({categories,active,onSelect}) {
 return <nav className="category-rail menu-category-nav" aria-label="Menu categories">
  {categories.map(category=><button
   key={category}
   className="filter-pill"
   type="button"
   aria-current={active===category?'page':undefined}
   aria-pressed={active===category}
   onClick={()=>onSelect(category)}
  >{category}</button>)}
  <Link className="filter-pill menu-offers-link" to="/offers">Offers</Link>
 </nav>;
}
