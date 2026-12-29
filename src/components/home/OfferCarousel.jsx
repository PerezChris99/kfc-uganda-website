import {Link} from 'react-router-dom';
import offers from '../../data/offers.json';
import {kfcMedia} from '../../assets/mediaManifest.js';
import {formatUGX} from '../../store/useCartStore.js';
import Picture from '../media/Picture.jsx';
const images={hero:kfcMedia.hero,lunchbox:kfcMedia.lunchbox,burger:kfcMedia.burger};
export default function OfferCarousel(){return <section className="section container" aria-labelledby="favourites-heading"><div className="section-heading"><div><p className="eyebrow">The good stuff</p><h2 id="favourites-heading">Made for sharing.</h2></div><Link to="/offers">Explore favourites →</Link></div><div className="grid-auto">{offers.map(item=><article className="card offer-tile" key={item.id}><Picture src={images[item.imageKey]} alt={`KFC ${item.title} menu reference photograph`} width={900} height={650} className="offer-photo"/><div className="card-body"><span className="tag">{item.badge}</span><h3>{item.title}</h3><p>{item.description}</p><p className="price">{formatUGX(item.price)}</p><small className="muted">Public menu reference · confirm before ordering</small></div></article>)}</div></section>;}