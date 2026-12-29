import {Link} from 'react-router-dom';
import offers from '../../data/offers.json';
import menuData from '../../data/menu.json';
import {formatUGX} from '../../store/useCartStore.js';

export default function OfferCarousel(){
 return <section className="section container" aria-labelledby="favourites-heading">
  <div className="section-heading"><div><p className="eyebrow">Menu references</p><h2 id="favourites-heading">A few KFC favourites.</h2><p>Browse these meal references and check the exact menu with your branch.</p></div><Link to="/offers">More meal ideas →</Link></div>
  <ol className="home-favourite-list">
   {offers.map(item=>{
    const product=menuData.items.find(entry=>entry.slug===item.id);
    return <li key={item.id}><span className="home-favourite-name">{item.title}</span><span className="home-favourite-price">{formatUGX(item.price)}</span><Link to={product?`/menu/${product.slug}`:'/menu'}>View meal <span aria-hidden="true">↗</span></Link></li>;
   })}
  </ol>
 </section>;
}
