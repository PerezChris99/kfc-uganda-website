import {Link} from 'react-router-dom';
import {useState} from 'react';
import {useCartStore,selectCartCount,selectCartSubtotal,formatUGX} from '../../store/useCartStore.js';
import CartSummary from '../checkout/CartSummary.jsx';
import Dialog from '../ui/Dialog.jsx';
export default function CartBar(){
 const [open,setOpen]=useState(false);
 const count=useCartStore(selectCartCount);
 const subtotal=useCartStore(selectCartSubtotal);
 if(!count)return null;
 return <>
  <div className="cart-sticky"><span>{count} {count===1?'item':'items'} · {formatUGX(subtotal)}</span><button type="button" className="button button--small" onClick={()=>setOpen(true)}>View basket</button></div>
  <Dialog open={open} onClose={()=>setOpen(false)} title="Your basket"><CartSummary editable/><div className="cluster mt-3"><button type="button" className="button button--secondary" onClick={()=>setOpen(false)}>Keep browsing</button><Link className="button" to="/checkout" onClick={()=>setOpen(false)}>Continue to checkout</Link></div></Dialog>
 </>;
}