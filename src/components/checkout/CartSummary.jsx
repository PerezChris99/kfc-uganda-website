import {formatUGX,selectCartSubtotal,useCartStore} from '../../store/useCartStore.js';

function optionSummary(options={}){
 const labels=[];
 if(options.size&&options.size!=='regular')labels.push('Large portion');
 if(options.side&&options.side!=='none')labels.push('Chips');
 if(options.drink&&options.drink!=='none')labels.push('Drink');
 return labels.join(' · ');
}

export default function CartSummary({editable=false}){
 const lines=useCartStore(state=>state.lines);
 const subtotal=useCartStore(selectCartSubtotal);
 const setQuantity=useCartStore(state=>state.setQuantity);
 if(!lines.length)return <p className="notice">Your basket is empty. Browse the menu to add a favourite.</p>;
 return <section className="card card-body" aria-label="Basket summary">
  <h2>Order summary</h2>
  {lines.map(line=>{
   const options=optionSummary(line.options);
   return <div className="cart-line" key={line.key}>
    <div>
     <strong>{line.name}</strong>
     {options&&<small className="muted">{options}</small>}
     {editable&&<div className="cluster mt-2">
      <button className="icon-button" type="button" aria-label={"Remove one "+line.name} onClick={()=>setQuantity(line.key,line.quantity-1)}>−</button>
      <span>{line.quantity}</span>
      <button className="icon-button" type="button" aria-label={"Add one "+line.name} onClick={()=>setQuantity(line.key,line.quantity+1)}>+</button>
     </div>}
    </div>
    <strong>{formatUGX(line.unitPrice*line.quantity)}</strong>
   </div>;
  })}
  <div className="cart-line"><strong>Subtotal</strong><strong className="price">{formatUGX(subtotal)}</strong></div>
  <small className="muted">Delivery fee is not included. A live quote is not connected in this demonstration.</small>
 </section>;
}