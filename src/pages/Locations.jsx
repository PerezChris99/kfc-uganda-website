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
  const mappedBranches=useMemo(()=>branchesData.branches.filter(branch=>Number.isFinite(branch.lat)&&Number.isFinite(branch.lon)),[]);
  const unpinnedCount=branchesData.branches.length-mappedBranches.length;
  const selectedBranch=branchesData.branches.find(branch=>branch.id===selected);
  const selectedBranchNeedsPin=Boolean(selectedBranch)&&(!Number.isFinite(selectedBranch.lat)||!Number.isFinite(selectedBranch.lon));
  const changeFulfilment=next=>{setFulfilment(next);setFulfilmentStore(next);};
  return <PageShell eyebrow="Find your KFC" title="A good thing is never far." intro="Explore KFC locations found in public branch sources, find the closest mapped branch and open a road route. The franchise’s complete live directory and exact store pins are still being reconciled.">
    {location.state?.notice&&<p className="notice mb-3" role="status">{location.state.notice}</p>}
    <section className="locator-intro-grid mb-3">
      <div className="locator-intro-copy">
        <p className="eyebrow">Across Uganda</p>
        <h2>Find your nearest KFC.</h2>
        <p>See currently mapped locations on one interactive map. Allow location access to compare estimated driving times, or search for a neighbourhood or landmark. Additional confirmed locations appear in the directory while their entrance pins are being checked.</p>
      </div>
      <div className="locator-service-card">
        <span className="locator-service-mark" aria-hidden="true">K</span>
        <div><strong>Delivery or pickup</strong><p>Choose your branch first. Live delivery coverage, fees and estimated arrival times still require the KFC ordering service.</p></div>
      </div>
    </section>
    {selectedBranchNeedsPin&&<p className="notice mb-3" role="status">{selectedBranch.name} is selected for this demo, but its exact map pin is still being confirmed. We cannot calculate a reliable route to this branch yet.</p>}
    <BranchMap branches={mappedBranches} directoryCount={branchesData.branches.length} selectedBranchId={selected} onSelectBranch={setBranch}/>
    <section className="branch-directory section">
      <div className="section-heading">
        <div><p className="eyebrow">KFC Uganda directory</p><h2>Choose your branch.</h2></div>
        <span className="muted">{branches.length} of {branchesData.branches.length} directory entries</span>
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
      <p className="notice branch-directory-notice">Delivery coverage, fees, minimum order and arrival times are confirmed by the live KFC ordering service, which is not connected to this concept.</p>
      <div className="grid-auto">{branches.map(branch=><BranchCard key={branch.id} branch={branch}/>)}</div>
      {!branches.length&&<p className="notice mt-3">No branch matches that search. Try a nearby road or area.</p>}
    </section>
    <p className="muted mt-3">This working directory currently contains {branchesData.branches.length} publicly identified branch records; {mappedBranches.length} have coordinates suitable for map display and {unpinnedCount} still need an exact pin. Public sources reported 28 branches in November 2026, followed by later KFC Jinja and KFC Mbarara announcements. The current total and complete official directory require franchise confirmation. Nearest-route results include mapped pins only.</p>
  </PageShell>;
}