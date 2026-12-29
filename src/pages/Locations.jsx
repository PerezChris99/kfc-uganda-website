import {useMemo,useState} from 'react';
import {useLocation} from 'react-router-dom';
import {usePageMeta} from '../hooks/usePageMeta.js';
import BranchCard from '../components/branch/BranchCard.jsx';
import BranchMap from '../components/branch/BranchMap.jsx';
import branchesData from '../data/branches.json';
import {useBranchStore} from '../store/useBranchStore.js';

export default function Locations(){
 const location=useLocation();
 const [query,setQuery]=useState('');
 const selected=useBranchStore(state=>state.selectedBranchId);
 const setBranch=useBranchStore(state=>state.setBranch);
 const branches=useMemo(()=>branchesData.branches.filter(branch=>`${branch.name} ${branch.area} ${branch.address}`.toLowerCase().includes(query.toLowerCase())),[query]);
 const mappedBranches=useMemo(()=>branchesData.branches.filter(branch=>Number.isFinite(branch.lat)&&Number.isFinite(branch.lon)),[]);
 const unpinnedCount=branchesData.branches.length-mappedBranches.length;
 const selectedBranch=branchesData.branches.find(branch=>branch.id===selected);
 const selectedBranchNeedsPin=Boolean(selectedBranch)&&(!Number.isFinite(selectedBranch.lat)||!Number.isFinite(selectedBranch.lon));
 usePageMeta('A good thing is never far.','Explore KFC locations across Uganda, search the branch directory and get directions to a mapped restaurant.');

 return <main className="container section rewards-page locations-page">
  <header className="locator-overview" aria-labelledby="locator-title">
   <div className="locator-overview-copy">
    <p className="story-year">KFC UGANDA · BRANCH LOCATOR</p>
    <h1 id="locator-title">Find a KFC in Uganda.</h1>
    <p>Search the 28-branch directory or explore the map. Select a mapped branch for its location, contact details and route options.</p>
   </div>
   <div className="locator-overview-facts" aria-label="Directory coverage">
    <p><strong>{branchesData.branches.length} directory records · {mappedBranches.length} mapped branches.</strong></p>
    <p>{unpinnedCount} locations still need confirmed coordinates, so routes are available only for branches with mapped pins.</p>
   </div>
  </header>

  {location.state?.notice&&<p className="notice locator-status" role="status">{location.state.notice}</p>}
  {selectedBranchNeedsPin&&<p className="notice locator-status" role="status">{selectedBranch.name} is selected for this demo, but its exact map pin is still being confirmed. A reliable route is not available yet.</p>}

  <section id="branch-map-panel" className="locator-workspace" aria-label="KFC Uganda map and branch directory">
   <div className="locator-map-column">
    <BranchMap branches={mappedBranches} directoryCount={branchesData.branches.length} selectedBranchId={selected} onSelectBranch={setBranch}/>
   </div>
   <section id="branch-directory" className="branch-directory locator-directory" aria-labelledby="branch-directory-title">
    <div className="section-heading">
     <div className="locator-directory-heading">
      <p className="story-year">KFC UGANDA DIRECTORY</p>
      <h2 id="branch-directory-title">Choose a branch.</h2>
      <p>Search by restaurant, neighbourhood or town. Select a branch to see its details below the map.</p>
     </div>
     <span className="muted">{branches.length} of {branchesData.branches.length} entries</span>
    </div>
    <div className="branch-directory-tools locator-directory-tools">
     <div className="field">
      <label htmlFor="branch-query">Search locations</label>
      <input id="branch-query" type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Kyanja, Entebbe, Mukono…"/>
     </div>
     <p className="muted" aria-live="polite">Showing {branches.length} matching branches</p>
    </div>
    <div className="grid-auto locator-branch-grid">{branches.map(branch=><BranchCard key={branch.id} branch={branch}/>)}</div>
    {!branches.length&&<p className="notice" role="status">No branch matches that search. Try a nearby road or area.</p>}
   </section>
  </section>
 </main>;
}
