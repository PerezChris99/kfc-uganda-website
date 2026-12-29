import {useMemo,useState} from 'react';
import {Link} from 'react-router-dom';
import PageShell from '../components/layout/PageShell.jsx';
import CheckoutStepper from '../components/checkout/CheckoutStepper.jsx';
import CartSummary from '../components/checkout/CartSummary.jsx';
import PaymentMethods from '../components/checkout/PaymentMethods.jsx';
import Button from '../components/ui/Button.jsx';
import {useBranchStore} from '../store/useBranchStore.js';
import {useCartStore,selectCartSubtotal} from '../store/useCartStore.js';
import branchesData from '../data/branches.json';
import {api} from '../services/api.js';
const steps=['Branch','Delivery / Pickup','Cart','Payment','Confirm'];
export default function Checkout(){
 const [step,setStep]=useState(0);const [payment,setPayment]=useState('mtn');const [placing,setPlacing]=useState(false);const [error,setError]=useState('');const [confirmation,setConfirmation]=useState(null);
 const branchId=useBranchStore(s=>s.selectedBranchId);const fulfilment=useBranchStore(s=>s.fulfilment);const address=useBranchStore(s=>s.deliveryAddress);
 const setFulfilment=useBranchStore(s=>s.setFulfilment);const setAddress=useBranchStore(s=>s.setDeliveryAddress);
 const lines=useCartStore(s=>s.lines);const subtotal=useCartStore(selectCartSubtotal);const clearCart=useCartStore(s=>s.clearCart);
 const branch=useMemo(()=>branchesData.branches.find(item=>item.id===branchId),[branchId]);
 const validAddress=fulfilment==='pickup'||address.trim().length>=6;
 const submit=async()=>{setError('');setPlacing(true);try{const result=await api.placeOrder({branchId,fulfilment,address,lines,payment,subtotal});setConfirmation(result);clearCart();setStep(4);}catch(err){setError(err.message||'Unable to create demo order.');}finally{setPlacing(false);}};
 if(confirmation)return <PageShell eyebrow="Demo confirmation" title="Your basket made it." intro="This is a demonstration confirmation only. No order was sent to KFC and no payment was processed."><div className="rewards-panel stack"><p className="eyebrow">Demo order</p><h2>{confirmation.orderNumber}</h2><p>{confirmation.message}</p><p>Branch: {branch?.name||'Selected KFC branch'}</p><p>Fulfilment: {fulfilment==='delivery'?'Delivery':'Pickup'}</p><Button to="/menu">Back to menu</Button></div></PageShell>;
 if(!branch)return <PageShell eyebrow="Checkout" title="Choose your KFC first." intro="Branch selection comes before the basket so the order can be routed correctly."><p className="notice mb-3">Select a branch before adding items. This demo cannot calculate live delivery coverage or fees.</p><Link className="button" to="/locations">Choose a branch</Link></PageShell>;
 return <PageShell eyebrow="Checkout" title="Make it yours." intro="This pitch checkout models the customer journey. Live ordering and payment services are not connected.">
  <CheckoutStepper steps={steps} current={step}/>
  <div className="checkout-grid mt-3"><div className="stack">
   {step===0&&<section className="card card-body"><h2>Your branch</h2><p><strong>{branch.name}</strong><br/>{branch.address}</p><Link to="/locations">Change branch</Link><div className="notice">Branch delivery fee, minimum order and ETA are quoted only by the live ordering service; those values are not simulated here.</div><Button onClick={()=>setStep(1)}>Continue</Button></section>}
   {step===1&&<section className="card card-body"><h2>Delivery or pickup?</h2><div className="field"><label htmlFor="fulfilment">Choose fulfilment</label><select id="fulfilment" value={fulfilment} onChange={e=>setFulfilment(e.target.value)}><option value="delivery">Delivery</option><option value="pickup">Pickup</option></select></div>{fulfilment==='delivery'&&<div className="field"><label htmlFor="delivery-address">Delivery address</label><textarea id="delivery-address" rows="3" value={address} onChange={e=>setAddress(e.target.value)} placeholder="Street, building, neighbourhood and a useful delivery note"/></div>}<p className="muted">The real service must validate the address, coverage, fee, minimum order and ETA before confirming an order.</p><Button disabled={!validAddress} onClick={()=>setStep(2)}>Continue to basket</Button></section>}
   {step===2&&<section className="stack"><h2>Review your basket</h2>{lines.length?<><CartSummary editable/><div className="cluster"><Button variant="secondary" onClick={()=>setStep(1)}>Back</Button><Button onClick={()=>setStep(3)}>Continue to payment</Button></div></>:<div className="notice">Your basket is empty. <Link to="/menu">Choose menu items</Link>.</div>}</section>}
   {step===3&&<section className="card card-body"><h2>Payment</h2><PaymentMethods value={payment} onChange={setPayment} fulfilment={fulfilment}/><div className="notice">Demo mode: payment options are visual only. No card details, mobile-money PINs or payment credentials are collected.</div><div className="cluster"><Button variant="secondary" onClick={()=>setStep(2)}>Back</Button><Button disabled={!payment} onClick={()=>setStep(4)}>Review order</Button></div></section>}
   {step===4&&<section className="card card-body"><h2>Ready to confirm?</h2><p>Branch: {branch.name}</p><p>Fulfilment: {fulfilment}</p><p>Subtotal: {new Intl.NumberFormat('en-UG',{style:'currency',currency:'UGX',maximumFractionDigits:0}).format(subtotal)}</p><p>Payment selection: {payment}</p><div className="notice">This creates a local demo receipt only. No KFC order or payment transaction will occur.</div>{error&&<p role="alert" className="notice">{error}</p>}<div className="cluster"><Button variant="secondary" onClick={()=>setStep(3)}>Back</Button><Button disabled={placing||!lines.length} onClick={submit}>{placing?'Creating demo receipt…':'Confirm demo order'}</Button></div></section>}
  </div><aside className="stack"><section className="card card-body"><p className="eyebrow">Selected branch</p><h3>{branch.name}</h3><p>{branch.address}</p><Link to="/locations">Change branch</Link><div className="divider"/><p><strong>Delivery fee</strong><br/><span className="muted">Quote unavailable in demo</span></p><p><strong>Minimum order</strong><br/><span className="muted">Confirm with live service</span></p><p><strong>Estimated arrival</strong><br/><span className="muted">Shown after address validation</span></p></section>{lines.length>0&&<CartSummary/>}</aside></div>
 </PageShell>;
}