import {beforeEach,describe,expect,it} from 'vitest';
import {useCartStore,selectCartCount,selectCartSubtotal} from './useCartStore.js';
const item={slug:'streetwise-2',name:'Streetwise 2',price:17500};
describe('cart store',()=>{
 beforeEach(()=>useCartStore.getState().clearCart());
 it('adds items and calculates quantities and subtotal',()=>{
  useCartStore.getState().addItem(item);
  useCartStore.getState().addItem(item);
  expect(selectCartCount(useCartStore.getState())).toBe(2);
  expect(selectCartSubtotal(useCartStore.getState())).toBe(35000);
 });
 it('updates quantity and removes a line at zero',()=>{
  useCartStore.getState().addItem(item);
  const key=useCartStore.getState().lines[0].key;
  useCartStore.getState().setQuantity(key,0);
  expect(useCartStore.getState().lines).toHaveLength(0);
 });
});