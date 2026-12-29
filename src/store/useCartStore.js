import {create} from 'zustand';
export const useCartStore=create(set=>({
 lines:[],
 addItem:(item,options={})=>set(state=>{
  const key=[item.slug,options.size||'regular',options.side||'none',options.drink||'none'].join(':');
  const old=state.lines.find(line=>line.key===key);
  if(old)return {lines:state.lines.map(line=>line.key===key?{...line,quantity:line.quantity+1}:line)};
  return {lines:[...state.lines,{key,slug:item.slug,name:item.name,unitPrice:item.price+(options.priceDelta||0),quantity:1,options}]};
 }),
 setQuantity:(key,quantity)=>set(state=>({lines:quantity<=0?state.lines.filter(line=>line.key!==key):state.lines.map(line=>line.key===key?{...line,quantity}:line)})),
 removeItem:key=>set(state=>({lines:state.lines.filter(line=>line.key!==key)})),
 clearCart:()=>set({lines:[]})
}));
export const formatUGX=amount=>new Intl.NumberFormat('en-UG',{style:'currency',currency:'UGX',maximumFractionDigits:0}).format(amount);
export const selectCartCount=state=>state.lines.reduce((total,line)=>total+line.quantity,0);
export const selectCartSubtotal=state=>state.lines.reduce((total,line)=>total+line.unitPrice*line.quantity,0);