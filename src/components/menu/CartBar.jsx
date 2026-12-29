import {Link} from 'react-router-dom';
import {useCartStore,selectCartCount,selectCartSubtotal,formatUGX} from '../../store/useCartStore.js';
export default function CartBar(){
 const count=useCartStore(selectCartCount);const subtotal=useCartStore(selectCartSubtotal);
 if(!count)return null;
 return <div className="cart-sticky"><span>{count} {count===1?'item':'items'} · {formatUGX(subtotal)}</span><Link className="button button--small" to="/checkout">View basket</Link></div>;
}