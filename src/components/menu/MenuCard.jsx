import {Link,useNavigate} from 'react-router-dom';
import {useState} from 'react';
import {kfcMedia} from '../../assets/mediaManifest.js';
import {formatUGX,useCartStore} from '../../store/useCartStore.js';
import {useBranchStore} from '../../store/useBranchStore.js';
import Picture from '../media/Picture.jsx';
import Button from '../ui/Button.jsx';
const media={burger:kfcMedia.burger,lunchbox:kfcMedia.lunchbox,hero:kfcMedia.hero,bucket:kfcMedia.bucket,redBurgerCombo:kfcMedia.redBurgerCombo,loadedBurger:kfcMedia.loadedBurger};
function ProductVisual({item}){
 const source=item.photo?media[item.photo]:null;
 const badge=item.tags.includes('Sharing')?'Made for sharing':item.tags.includes('Spicy')?'Bring the heat':item.tags.includes('Value')?'Everyday favourite':item.category;
 return <div className={`product-visual ${source?'has-photo':'photo-pending-visual'}`}>
  {source?<Picture src={source} alt={`KFC ${item.name} product reference photography`} width={760} height={600} className="product-image"/>:<div className="product-photo-pending"><span className="product-photo-kicker">KFC · {item.category}</span><span className="product-photo-title">{item.name}</span><span className="product-photo-caption">Official product photography to be supplied</span></div>}
  <span className="product-visual-badge">{badge}</span>
 </div>;
}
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
  <Link className="product-visual-link" to={`/menu/${item.slug}`} aria-label={`View ${item.name}`}><ProductVisual item={item}/></Link>
  <div className="card-body product-card-body">
   <div className="product-card-heading"><div className="cluster">{item.tags.map(tag=><span className="tag" key={tag}>{tag}</span>)}</div><span className="product-category">{item.category}</span></div>
   <h3><Link className="product-title-link" to={`/menu/${item.slug}`}>{item.name}</Link></h3>
   <p className="product-description">{item.description}</p>
   <div className="product-card-bottom"><p className="price">{formatUGX(item.price)}</p><div className="menu-card-actions"><Link className="product-customise-link" to={`/menu/${item.slug}`}>View meal <span aria-hidden="true">↗</span></Link><Button size="small" onClick={add}>{added?'Added ✓':branchId?'Add':'Choose branch'}</Button></div></div>
   <span className="sr-only" aria-live="polite">{added?item.name+' added to basket':''}</span>
  </div>
 </article>;
}