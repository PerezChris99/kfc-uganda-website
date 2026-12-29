import {mockApi} from './mockApi.js';
const mode=import.meta.env.VITE_ORDERING_MODE||'mock';
if(mode!=='mock')throw new Error('A production ordering adapter has not been configured. Set VITE_ORDERING_MODE=mock for this pitch build.');
export const api=mockApi;