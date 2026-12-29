import {Link} from 'react-router-dom';

const categories=['Buckets','Sharing','Chicken Pieces','Box Meals','Burgers','Twisters','Streetwise','Wings','Snacks & Sides','Krushers','Drinks','Desserts','Extras','Promos'];
const slugify=value=>value.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

export default function MenuRail(){
 return <section className="section container appetite-section home-category-section" aria-labelledby="category-heading">
  <div className="section-heading"><div><p className="eyebrow">Find your favourite</p><h2 id="category-heading">Follow your appetite.</h2></div><Link to="/menu">Browse the menu →</Link></div>
  <nav className="category-rail" aria-label="Menu categories">
   <Link to="/menu">All</Link>
   {categories.map(category=><Link key={category} to={'/menu?category='+slugify(category)}>{category}</Link>)}
  </nav>
 </section>;
}
