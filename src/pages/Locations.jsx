import {useMemo,useState} from 'react';
import {useLocation} from 'react-router-dom';
import PageShell from '../components/layout/PageShell.jsx';
import BranchCard from '../components/branch/BranchCard.jsx';
import branchesData from '../data/branches.json';
import {useBranchStore} from '../store/useBranchStore.js';
export default function Locations(){
 const location=useLocation();const [query,setQuery]=useState('');const [fulfilment,setFulfilment]=useState(useBranchStore.getState().fulfilment);
 const selected=useBranchStore(s=>s.selectedBranchId);const setFulfilmentStore=useBranchStore(s=>s.setFulfilment);
 const branches=useMemo(()=>branchesData.branches.filter(branch=>`${branch.name} ${branch.area} ${branch.address}`.toLowerCase().includes(query.toLowerCase())),[query]);
 const changeFulfilment=next=>{setFulfilment(next);setFulfilmentStore(next);};
 const active=branchesData.branches.find(branch=>branch.id===selected);
 return <PageShell eyebrow="Find your KFC" title="A good thing is never far." intro="Choose the branch you want to order from. Public listings are starting points; KFC must confirm exact pins, hours and delivery coverage.">
  {location.state?.notice&&<p className="notice mb-3" role="status">{location.state.notice}</p>}
  <div className="two-column mb-3"><div className="stack"><div className="field"><label htmlFor="branch-query">Search by branch or area</label><input id="branch-query" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Acacia, Ntinda, Entebbe…"/></div><div className="field"><label htmlFor="fulfilment-location">How would you like it?</label><select id="fulfilment-location" value={fulfilment} onChange={e=>changeFulfilment(e.target.value)}><option value="delivery">Delivery</option><option value="pickup">Pickup</option></select></div><p className="notice">Delivery fee, minimum order and estimated arrival time are not available from the public branch directory. The production ordering API must quote these using your address before checkout.</p></div><div className="branch-map"><div className="stack text-center"><p className="eyebrow">Branch finder</p><h2>{active?active.name:'Select a branch'}</h2><p>{active?active.address:'Choose a result to view its map search.'}</p>{active&&<a className="button button--secondary" href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(active.mapQuery)}`} target="_blank" rel="noreferrer">Open branch map ↗</a>}<small>Map search is supplied by OpenStreetMap. Unverified branches may resolve to approximate places.</small></div></div></div>
  <div className="section-heading"><div><p className="eyebrow">KFC Uganda directory</p><h2>Choose your branch.</h2></div><span className="muted">{branches.length} matches</span></div><div className="grid-auto">{branches.map(branch=><BranchCard key={branch.id} branch={branch}/>)}</div>
  <p className="muted mt-3">The public directory source states 13 branches but enumerates 14 entries. This prototype preserves all 14 named entries and does not treat the count as verified.</p>
 </PageShell>;
}