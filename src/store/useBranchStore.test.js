import {beforeEach,describe,expect,it} from 'vitest';
import {useBranchStore} from './useBranchStore.js';
describe('branch store',()=>{
 beforeEach(()=>{useBranchStore.setState({selectedBranchId:null,fulfilment:'delivery',deliveryAddress:''});});
 it('stores a selected branch and fulfilment preference',()=>{
  useBranchStore.getState().setBranch('acacia');
  useBranchStore.getState().setFulfilment('pickup');
  expect(useBranchStore.getState().selectedBranchId).toBe('acacia');
  expect(useBranchStore.getState().fulfilment).toBe('pickup');
 });
});