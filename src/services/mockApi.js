import menu from '../data/menu.json';
import branches from '../data/branches.json';
import offers from '../data/offers.json';

const pause=ms=>new Promise(resolve=>window.setTimeout(resolve,ms));
export const mockApi={
 async getMenu(){await pause(80);return menu;},
 async getBranches(){await pause(60);return branches.branches;},
 async getOffers(){await pause(60);return offers;},
 async placeOrder(order){
  await pause(450);
  if(!order.branchId)throw new Error('Choose a branch before placing a demo order.');
  if(!order.lines?.length)throw new Error('Your basket is empty.');
  return {orderNumber:`DEMO-${Date.now().toString().slice(-7)}`,status:'demo-confirmed',branchId:order.branchId,placedAt:new Date().toISOString(),message:'Demo only: no order was sent to KFC and no payment was processed.'};
 }
};