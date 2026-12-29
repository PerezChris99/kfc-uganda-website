import {useState} from 'react';
import {Link,useNavigate,useParams} from 'react-router-dom';
import PageShell from '../components/layout/PageShell.jsx';
import Button from '../components/ui/Button.jsx';
import Picture from '../components/media/Picture.jsx';
import CartBar from '../components/menu/CartBar.jsx';
import menuData from '../data/menu.json';
import {kfcMedia} from '../assets/mediaManifest.js';
import {formatUGX,useCartStore} from '../store/useCartStore.js';
import {useBranchStore} from '../store/useBranchStore.js';

const media={
 burger:kfcMedia.burger,
 lunchbox:kfcMedia.lunchbox,
 hero:kfcMedia.hero,
 bucket:kfcMedia.bucket,
 redBurgerCombo:kfcMedia.redBurgerCombo,
 loadedBurger:kfcMedia.loadedBurger
};

export default function Item(){
 const {slug}=useParams();
 const item=menuData.items.find(entry=>entry.slug===slug);
 const addItem=useCartStore(state=>state.addItem);
 const branchId=useBranchStore(state=>state.selectedBranchId);
 const navigate=useNavigate();
 const [notice,setNotice]=useState('');
 if(!item)return <PageShell eyebrow="Menu" title="That item isn't here." intro="Return to the menu to find something good."><Link className="button" to="/menu">Back to menu</Link></PageShell>;

 const add=()=>{
  if(!branchId){
   navigate('/locations',{state:{notice:'Choose a branch before adding items to your basket.'}});
   return;
  }
  addItem(item);
  setNotice(item.name+' added to your basket.');
 };
 const photo=item.photo?media[item.photo]:null;

 return <>
  <PageShell eyebrow={item.category} title={item.name} intro={item.description}>
   <div className="item-detail-grid">
    <div>
     {photo
      ?<Picture src={photo} alt={'KFC '+item.name+' menu reference photography'} width={960} height={720} className="item-hero-image"/>
      :<div className="photo-pending photo-pending--large"><span>{item.name}</span><small>Official product photography to be supplied</small></div>}
    </div>
    <div className="stack item-purchase-panel">
     <p className="eyebrow">A KFC favourite</p>
     <p className="price item-total">{formatUGX(item.price)}</p>
     <p className="muted">Public menu reference price. The live branch price and availability must be confirmed before ordering.</p>
     <section className="product-customisation-note" aria-labelledby="customisation-heading">
      <h2 id="customisation-heading">Make it your meal.</h2>
      <p>Choose your KFC branch to see the options it actually serves. Portion sizes, sides, drinks and extras will appear here when the approved KFC ordering menu is connected. We do not show made-up add-ons or prices.</p>
     </section>
     <Button onClick={add}>{branchId?'Add to basket':'Choose a branch first'} · {formatUGX(item.price)}</Button>
     <p role="status" aria-live="polite">{notice}</p>
     <details className="nutrition-panel">
      <summary>Nutrition and allergens</summary>
      <p>Verified nutrition and allergen values were not supplied for this KFC Uganda reference menu. Ask the restaurant for current product-specific information before ordering if you have an allergy or dietary requirement.</p>
     </details>
    </div>
   </div>
  </PageShell>
  <CartBar/>
 </>;
}