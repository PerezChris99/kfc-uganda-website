import {Link} from 'react-router-dom';
import {useState} from 'react';
import {kfcMedia} from '../../assets/mediaManifest.js';
import {formatUGX,useCartStore} from '../../store/useCartStore.js';
import Picture from '../media/Picture.jsx';
import Button from '../ui/Button.jsx';
const media={burger:kfcMedia.burger,lunchbox:kfcMedia.lunchbox,hero:kfcMedia.hero};
export default function MenuCard({item}){
 const addItem=useCartStore(s=>s.addItem);const [added,setAdded]=useState(false);
 const add=()=>{addItem(item);setAdded(true);window.setTimeout(()=>setAdded(false),1600);};
 return <article className="card menu-card">
  {item.photo?<Picture src={media[item.photo]} alt={item.photo==='burger'?'KFC Colonel burger product photograph':'KFC Uganda chicken meal product photograph'} width={680} height={520} className="menu-image"/>:<div className="photo-pending" role="img" aria-label="KFC product photography pending brand supply"><span>Product photo</span><small>Awaiting approved KFC image</small></div>}
  <div className="card-body"><div className="cluster">{item.tags.map(tag=><span className="tag" key={tag}>{tag}</span>)}</div><h3>{item.name}</h3><p className="muted">{item.description}</p><p className="price">{formatUGX(item.price)}</p><small className="muted">Public reference price · confirm before launch</small><div className="menu-card-actions"><Button size="small" onClick={add}>{added?'Added ✓':'Add to basket'}</Button><Link to={`/menu/${item.slug}`}>Customise</Link></div><span className="sr-only" aria-live="polite">{added?item.name+' added to basket':''}</span></div>
 </article>;
}