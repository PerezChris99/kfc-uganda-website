import {useMemo,useState} from 'react';
import {Link,useNavigate,useParams} from 'react-router-dom';
import PageShell from '../components/layout/PageShell.jsx';
import ModifierGroup from '../components/menu/ModifierGroup.jsx';
import Button from '../components/ui/Button.jsx';
import Picture from '../components/media/Picture.jsx';
import CartBar from '../components/menu/CartBar.jsx';
import menuData from '../data/menu.json';
import {kfcMedia} from '../assets/mediaManifest.js';
import {formatUGX,useCartStore} from '../store/useCartStore.js';
import {useBranchStore} from '../store/useBranchStore.js';
const media={burger:kfcMedia.burger,lunchbox:kfcMedia.lunchbox,hero:kfcMedia.hero,bucket:kfcMedia.bucket,redBurgerCombo:kfcMedia.redBurgerCombo,loadedBurger:kfcMedia.loadedBurger};
export default function Item(){
 const {slug}=useParams();
 const item=menuData.items.find(entry=>entry.slug===slug);
 const addItem=useCartStore(state=>state.addItem);
 const branchId=useBranchStore(state=>state.selectedBranchId);
 const navigate=useNavigate();
 const [size,setSize]=useState('regular');const [side,setSide]=useState('none');const [drink,setDrink]=useState('none');const [notice,setNotice]=useState('');
 const total=useMemo(()=>item?item.price+(size==='large'?3000:0)+(side==='chips'?9000:0)+(drink==='soda'?3000:0):0,[item,size,side,drink]);
 if(!item)return <PageShell eyebrow="Menu" title="That item isn't here." intro="Return to the menu to find something good."><Link className="button" to="/menu">Back to menu</Link></PageShell>;
 const add=()=>{if(!branchId){navigate('/locations',{state:{notice:'Choose a branch before adding items to your basket.'}});return;}addItem(item,{size,side,drink,priceDelta:total-item.price});setNotice('Added to your basket.');};
 const photo=item.photo?media[item.photo]:null;
 return <><PageShell eyebrow={item.category} title={item.name} intro={item.description}>
  <div className="item-detail-grid"><div>{photo?<Picture src={photo} alt={`KFC ${item.name} menu reference photography`} width={960} height={720} className="item-hero-image"/>:<div className="photo-pending photo-pending--large"><span>{item.name}</span><small>Official product photography to be supplied</small></div>}</div>
   <div className="stack item-purchase-panel"><p className="eyebrow">Make it your meal</p><p className="price item-total">{formatUGX(total)}</p><p className="muted">Menu reference price. The choices below illustrate a future customisation flow; live options and prices must come from KFC Uganda’s ordering system.</p>
    <ModifierGroup id="portion" label="Portion (illustrative)" options={[{value:'regular',label:'Regular'},{value:'large',label:'Large (+UGX 3,000)'}]} value={size} onChange={setSize}/>
    <ModifierGroup id="side" label="Add a side (illustrative)" options={[{value:'none',label:'No side'},{value:'chips',label:'Regular chips (+UGX 9,000)'}]} value={side} onChange={setSide}/>
    <ModifierGroup id="drink" label="Add a drink (illustrative)" options={[{value:'none',label:'No drink'},{value:'soda',label:'330ml soda (+UGX 3,000)'}]} value={drink} onChange={setDrink}/>
    <Button onClick={add}>{branchId?'Add to basket':'Choose a branch first'} · {formatUGX(total)}</Button><p role="status" aria-live="polite">{notice}</p>
    <details className="nutrition-panel"><summary>Nutrition and allergens</summary><p>Verified nutrition and allergen values were not supplied for this KFC Uganda reference menu. Ask the restaurant before ordering if you have an allergy or dietary requirement.</p></details>
   </div>
  </div>
 </PageShell><CartBar/></>;
}