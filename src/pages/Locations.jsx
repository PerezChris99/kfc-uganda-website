import {useMemo,useState} from 'react';
import {useLocation} from 'react-router-dom';
import PageShell from '../components/layout/PageShell.jsx';
import BranchCard from '../components/branch/BranchCard.jsx';
import BranchMap from '../components/branch/BranchMap.jsx';
import branchesData from '../data/branches.json';
import {useBranchStore} from '../store/useBranchStore.js';

export default function Locations(){
  const location=useLocation();
  const [query,setQuery]=useState('');
  const [fulfilment,setFulfilment]=useState(useBranchStore.getState().fulfilment);
  const selected=useBranchStore(state=>state.selectedBranchId);
  const setBranch=useBranchStore(state=>state.setBranch);
  const setFulfilmentStore=useBranchStore(state=>state.setFulfilment);
  const branches=useMemo(()=>branchesData.branches.filter(branch=>`${branch.name} ${branch.area} ${branch.address}`.toLowerCase().includes(query.toLowerCase())),[query]);
  const changeFulfilment=next=>{setFulfilment(next);setFulfilmentStore(next);};
  return <PageShell eyebrow="Find your KFC" title="A good thing is never far." intro="Explore every KFC Uganda store, find the closest branch to your location and open a road route.">
    {location.state?.notice&&<p className="notice mb-3" role="status">{location.state.notice}</p>}
    <section className="locator-intro-grid mb-3">
      <div className="locator-intro-copy">
        <p className="eyebrow">Across Uganda</p>
        <h2>19 stores. One map.</h2>
        <p>See all KFC branches on one interactive map. Allow location access to find the closest store by estimated driving time, or search for a neighbourhood or landmark.</p>
      </div>
      <div className="locator-service-card">
        <span className="locator-service-mark" aria-hidden="true">K</span>
        <div><strong>Delivery or pickup</strong><p>Choose your branch first. Live delivery coverage, fees and estimated arrival times still require the KFC ordering service.</p></div>
      </div>
    </section>
    <BranchMap branches={branchesData.branches} selectedBranchId={selected} onSelectBranch={setBranch}/>
    <section className="branch-directory section">
      <div className="section-heading">
        <div><p className="eyebrow">KFC Uganda directory</p><h2>Choose your branch.</h2></div>
        <span className="muted">{branches.length} of {branchesData.branches.length} stores</span>
      </div>
      <div className="branch-directory-tools">
        <div className="field">
          <label htmlFor="branch-query">Search the store list</label>
          <input id="branch-query" type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Kyanja, Entebbe, Mukono…" />
        </div>
        <div className="field">
          <label htmlFor="fulfilment-location">How would you like it?</label>
          <select id="fulfilment-location" value={fulfilment} onChange={event=>changeFulfilment(event.target.value)}>
            <option value="delivery">Delivery</option><option value="pickup">Pickup</option>
          </select>
        </div>
      </div>
      <div className="grid-auto">{branches.map(branch=><BranchCard key={branch.id} branch={branch}/>)}</div>
      {!branches.length&&<p className="notice mt-3">No branch matches that search. Try a nearby road or area.</p>}
    </section>
    <p className="muted mt-3">Branch names, addresses and public telephone numbers are taken from the official KFC Uganda store locator. Some map pins are approximations because exact GPS coordinates are not published there.</p>
  </PageShell>;
}