import {useState} from 'react';
import {Link,useNavigate,useParams} from 'react-router-dom';
import PageShell from '../components/layout/PageShell.jsx';
import Button from '../components/ui/Button.jsx';
import Picture from '../components/media/Picture.jsx';
import CartBar from '../components/menu/CartBar.jsx';
import menuData from '../data/menu.json';
import {formatUGX,useCartStore} from '../store/useCartStore.js';
import {useBranchStore} from '../store/useBranchStore.js';
export default function Item(){
 const {slug}=useParams(),item=menuData.items.find(entry=>entry.slug===slug),addItem=useCartStore(state=>state.addItem),branchId=useBranchStore(state=>state.selectedBranchId),navigate=useNavigate(),[notice,setNotice]=useState('');
 if(!item)return <PageShell eyebrow="Menu" title="That item could not be found." intro="Return to the menu to explore the current reference catalogue."><Link className="button" to="/menu">Back to menu</Link></PageShell>;
 const add=()=>{if(!branchId){navigate('/locations',{state:{notice:'Choose a branch before adding items to your basket.'}});return;}addItem(item);setNotice(item.name+' added to your basket.');};
 return <><PageShell className="catalogue-page item-detail-page" eyebrow={item.category} title={item.name} intro={item.description||'KFC Uganda menu reference. Confirm product contents and availability with your selected branch.'}><div className="item-detail-grid">{item.imageUrl?<Picture src={item.imageUrl} alt={'KFC '+item.name+' product photograph'} width={960} height={720} className="item-hero-image"/>:<div className="catalogue-source-note">A distinct verified product photo is not available for this listing.</div>}<div className="stack item-purchase-panel"><p className="eyebrow">Reference menu price</p><p className="price item-total">{formatUGX(item.price)}</p>{item.mealPrice&&<p>Meal option: {formatUGX(item.mealPrice)}</p>}<p className="muted">Live branch price, contents and availability must be confirmed before ordering.</p><p className="product-customisation-note">Concept basket only — not connected to KFC live ordering or point-of-sale systems.</p><Button onClick={add}>{branchId?'Add reference item to basket':'Choose a branch first'} · {formatUGX(item.price)}</Button><p role="status" aria-live="polite">{notice}</p><details className="nutrition-panel"><summary>Nutrition and allergens</summary><p>Verified nutrition and allergen values were not supplied for this reference menu. Ask the restaurant for current product-specific information.</p></details></div></div></PageShell><CartBar/></>;
}