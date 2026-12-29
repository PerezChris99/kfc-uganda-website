import {Link} from 'react-router-dom';
import {kfcMedia} from '../../assets/mediaManifest.js';
import {formatUGX} from '../../store/useCartStore.js';
import Picture from '../media/Picture.jsx';

const media={
 burger:kfcMedia.burger,
 lunchbox:kfcMedia.lunchbox,
 bucket:kfcMedia.bucket,
 redBurgerCombo:kfcMedia.redBurgerCombo,
 loadedBurger:kfcMedia.loadedBurger
};

export default function MenuCard({item}){
 const source=media[item.photo];
 if(!source)return null;
 const badge=item.tags.includes('Sharing')?'Made for sharing':item.tags.includes('Spicy')?'Bring the heat':item.tags.includes('Value')?'Everyday favourite':item.category;
 return <article className="card menu-card">
  <Link className="product-visual-link" to={`/menu/${item.slug}`} aria-label={`View ${item.name}`}>
   <div className="product-visual has-photo">
    <Picture src={source} alt={`KFC ${item.name} menu reference photography`} width={760} height={600} className="product-image"/>
    <span className="product-visual-badge">{badge}</span>
   </div>
  </Link>
  <div className="card-body product-card-body">
   <div className="product-card-heading"><span className="product-category">{item.category}</span></div>
   <h3><Link className="product-title-link" to={`/menu/${item.slug}`}>{item.name}</Link></h3>
   <p className="product-description">{item.description}</p>
   <div className="product-card-bottom"><p className="price">{formatUGX(item.price)}</p><div className="menu-card-actions"><Link className="product-view-link" to={`/menu/${item.slug}`}>View meal <span aria-hidden="true">↗</span></Link></div></div>
  </div>
 </article>;
}
