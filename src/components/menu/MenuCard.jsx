import {Link,useNavigate} from 'react-router-dom';
import {useState} from 'react';
import {kfcMedia} from '../../assets/mediaManifest.js';
import {formatUGX,useCartStore} from '../../store/useCartStore.js';
import {useBranchStore} from '../../store/useBranchStore.js';
import Picture from '../media/Picture.jsx';
import Button from '../ui/Button.jsx';
const media={burger:kfcMedia.burger,lunchbox:kfcMedia.lunchbox,hero:kfcMedia.hero};
export default function MenuCard({item}){
 const addItem=useCartStore(state=>state.addItem);
 const branchId=useBranchStore(state=>state.selectedBranchId);
 const navigate=useNavigate();
 const [added,setAdded]=useState(false);
 const add=()=>{
  if(!branchId){navigate('/locations',{state:{notice:'Choose a branch before adding items to your basket.'}});return;}
  addItem(item);setAdded(true);window.setTimeout(()=>setAdded(false),1600);
 };
 return <article className="card menu-card">
  {item.photo?<Picture src={media[item.photo]} alt={item.name+' KFC product photograph'} width={680} height={520} className="menu-image"/>:<div className="photo-pending" role="img" aria-label="KFC product photography pending brand supply"><span>Product photo</span><small>Awaiting approved KFC image</small></div>}
  <div className="card-body"><div className="cluster">{item.tags.map(tag=><span className="tag" key={tag}>{tag}</span>)}</div><h3>{item.name}</h3><p className="muted">{item.description}</p><p className="price">{formatUGX(item.price)}</p><small className="muted">Public reference price · confirm before launch</small><div className="menu-card-actions"><Button size="small" onClick={add}>{added?'Added ✓':branchId?'Add to basket':'Choose branch first'}</Button><Link to={`/menu/${item.slug}`}>Customise</Link></div><span className="sr-only" aria-live="polite">{added?item.name+' added to basket':''}</span></div>
 </article>;
}