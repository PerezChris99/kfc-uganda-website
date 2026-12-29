import {Link} from 'react-router-dom';
import PageShell from '../components/layout/PageShell.jsx';
import offers from '../data/offers.json';
import menuData from '../data/menu.json';
import {kfcMedia} from '../assets/mediaManifest.js';
import {formatUGX} from '../store/useCartStore.js';
import Picture from '../components/media/Picture.jsx';

const images={
 hero:kfcMedia.hero,
 lunchbox:kfcMedia.lunchbox,
 burger:kfcMedia.burger,
 bucket:kfcMedia.bucket,
 redBurgerCombo:kfcMedia.redBurgerCombo,
 loadedBurger:kfcMedia.loadedBurger
};

export default function Offers(){
 return <PageShell eyebrow="Good things to share" title="Favourites worth gathering for." intro="Find a meal for the moment. Featured prices and promotions are reference examples, not a live offer feed.">
  <div className="notice mb-3">These are menu-reference highlights, not guaranteed live promotions. Price, participation and product availability must be confirmed by KFC Uganda.</div>
  <div className="grid-auto">{offers.map(offer=>{
   const product=menuData.items.find(item=>item.slug===offer.id);
   const image=images[offer.imageKey];
   return <article className="card offer-tile" key={offer.id}>
    {image?<div className="offer-visual"><Picture src={image} alt={`KFC ${offer.title} reference meal photography`} width={900} height={650} className="offer-photo"/><span className="offer-visual-badge">{offer.badge}</span></div>:<div className="photo-pending-visual product-photo-pending"><span className="product-photo-title">{offer.title}</span><span className="product-photo-caption">Approved meal photography to be supplied</span></div>}
    <div className="card-body"><span className="tag">{offer.badge}</span><h2>{offer.title}</h2><p>{offer.description}</p><p className="price">{formatUGX(offer.price)}</p><small className="muted">{offer.sourceNote}</small><Link className="offer-card-link" to={product?`/menu/${product.slug}`:'/menu'}>{product?'Explore this meal':'Explore the menu'} <span aria-hidden="true">↗</span></Link></div>
   </article>;
  })}</div>
 </PageShell>;
}