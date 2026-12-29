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
const media={burger:kfcMedia.burger,lunchbox:kfcMedia.lunchbox,hero:kfcMedia.hero};
export default function Item(){
 const {slug}=useParams();
 const item=menuData.items.find(entry=>entry.slug===slug);
 const addItem=useCartStore(state=>state.addItem);
 const branchId=useBranchStore(state=>state.selectedBranchId);
 const navigate=useNavigate();
 const [size,setSize]=useState('regular');
 const [side,setSide]=useState('none');
 const [drink,setDrink]=useState('none');
 const [notice,setNotice]=useState('');
 const total=useMemo(()=>item?item.price+(size==='large'?3000:0)+(side==='chips'?9000:0)+(drink==='soda'?3000:0):0,[item,size,side,drink]);
 if(!item)return <PageShell eyebrow="Menu" title="That item isn't here." intro="Return to the menu to find something good."><Link className="button" to="/menu">Back to menu</Link></PageShell>;
 const add=()=>{if(!branchId){navigate('/locations',{state:{notice:'Choose a branch before adding items to your basket.'}});return;}addItem(item,{size,side,drink,priceDelta:total-item.price});setNotice('Added to your basket.');};
 return <><PageShell eyebrow={item.category} title={item.name} intro={item.description}><div className="item-detail-grid"><div>{item.photo?<Picture src={media[item.photo]} alt={item.name+' KFC product photography'} width={960} height={720} className="item-hero-image"/>:<div className="photo-pending photo-pending--large"><span>Product photo</span><small>Awaiting approved KFC image</small></div>}</div><div className="stack"><p className="price">{formatUGX(total)}</p><p className="muted">Reference price only. Exact modifiers and availability must be confirmed by KFC Uganda.</p><ModifierGroup id="portion" label="Portion" options={[{value:'regular',label:'Regular'},{value:'large',label:'Large (+UGX 3,000)'}]} value={size} onChange={setSize}/><ModifierGroup id="side" label="Add a side" options={[{value:'none',label:'No side'},{value:'chips',label:'Regular chips (+UGX 9,000)'}]} value={side} onChange={setSide}/><ModifierGroup id="drink" label="Add a drink" options={[{value:'none',label:'No drink'},{value:'soda',label:'330ml soda (+UGX 3,000)'}]} value={drink} onChange={setDrink}/><Button onClick={add}>{branchId?'Add to basket':'Choose a branch first'} · {formatUGX(total)}</Button><p role="status" aria-live="polite">{notice}</p><details className="nutrition-panel"><summary>Nutrition and allergens</summary><p>Verified nutrition and allergen values were not supplied for this pitch build. Please ask KFC Uganda directly before ordering if you have an allergy or dietary requirement.</p></details></div></div></PageShell><CartBar/></>;
}