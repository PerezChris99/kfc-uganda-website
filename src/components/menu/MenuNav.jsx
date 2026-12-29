import {Link} from 'react-router-dom';

const DEFAULT_CATEGORIES=['All','Buckets','Sharing','Chicken Pieces','Box Meals','Burgers','Twisters','Streetwise','Wings','Snacks & Sides','Krushers','Drinks','Desserts','Extras','Promos'];

export default function MenuNav({categories=DEFAULT_CATEGORIES,active='All',onSelect=()=>{}}) {
 return <nav className="category-rail menu-category-nav" aria-label="Menu categories">
  {categories.map(category=><button
   key={category}
   className="filter-pill"
   type="button"
   aria-current={active===category?'true':undefined}
   aria-pressed={active===category}
   onClick={()=>onSelect(category)}
  >{category}</button>)}
  <Link className="filter-pill menu-offers-link" to="/offers">Offers</Link>
 </nav>;
}
