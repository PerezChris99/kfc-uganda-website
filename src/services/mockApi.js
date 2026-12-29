import menu from '../data/menu.json';
import branches from '../data/branches.json';
import offers from '../data/offers.json';
const pause=ms=>new Promise(resolve=>window.setTimeout(resolve,ms));
export const mockApi={
 async getMenu(){await pause(40);return menu.items;},
 async getBranches(){await pause(40);return branches.branches;},
 async getOffers(){await pause(40);return offers;},
 async placeOrder(order){
  await pause(350);
  if(!order.branchId)throw new Error('Choose a branch before placing a demo order.');
  if(!order.lines?.length)throw new Error('Your basket is empty.');
  if(order.fulfilment==='delivery'&&!order.address?.trim())throw new Error('Enter a delivery address.');
  return {orderNumber:`DEMO-${Date.now().toString().slice(-7)}`,status:'demo-confirmed',branchId:order.branchId,placedAt:new Date().toISOString(),message:'Demo only: no order was sent to KFC and no payment was processed.'};
 }
};