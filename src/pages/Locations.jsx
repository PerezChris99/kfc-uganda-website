import {useEffect,useMemo,useState} from 'react';
import {useLocation} from 'react-router-dom';
import {usePageMeta} from '../hooks/usePageMeta.js';
import BranchCard from '../components/branch/BranchCard.jsx';
import BranchMap from '../components/branch/BranchMap.jsx';
import branchesData from '../data/branches.json';
import {useBranchStore} from '../store/useBranchStore.js';

export default function Locations(){
 const location=useLocation();
 const [query,setQuery]=useState('');
 const [mobileLocatorView,setMobileLocatorView]=useState('map');
 const selected=useBranchStore(state=>state.selectedBranchId);
 const setBranch=useBranchStore(state=>state.setBranch);
 useEffect(()=>{if(selected)setMobileLocatorView('map');},[selected]);
 const branches=useMemo(()=>branchesData.branches.filter(branch=>`${branch.name} ${branch.area} ${branch.address}`.toLowerCase().includes(query.toLowerCase())),[query]);
 const mappedBranches=useMemo(()=>branchesData.branches.filter(branch=>Number.isFinite(branch.lat)&&Number.isFinite(branch.lon)),[]);
 const unpinnedCount=branchesData.branches.length-mappedBranches.length;
 const selectedBranch=branchesData.branches.find(branch=>branch.id===selected);
 const selectedBranchNeedsPin=Boolean(selectedBranch)&&(!Number.isFinite(selectedBranch.lat)||!Number.isFinite(selectedBranch.lon));
 usePageMeta('A good thing is never far.','Explore KFC locations across Uganda, search the branch directory and get directions to a mapped restaurant.');

 return <div className="container section rewards-page locations-page">
  <section className="reward-hero locator-hero" aria-labelledby="locator-title">
   <div className="stack">
    <p className="story-year">KFC UGANDA · BRANCH LOCATOR</p>
    <h1 id="locator-title">A good thing is never far.</h1>
    <p className="reward-hero-copy">Explore KFC locations across Uganda and find a nearby branch. Search the directory, choose a restaurant and check a route before you set off.</p>
    <div className="reward-actions">
     <a className="button" href="#branch-map-panel">Find nearby</a>
     <a className="button button--secondary" href="#branch-directory">Browse branches</a>
    </div>
   </div>
   <aside className="reward-progress locator-progress" aria-label="Branch directory snapshot">
    <div className="locator-stats">
     <div className="locator-stat"><strong>{branchesData.branches.length}</strong><span>Directory records</span></div>
     <div className="locator-stat"><strong>{mappedBranches.length}</strong><span>Mapped branches</span></div>
     <div className="locator-stat"><strong>{unpinnedCount}</strong><span>Pins to confirm</span></div>
    </div>
    <strong>Find your KFC.</strong>
    <p>These are public-reference directory counts, not a live franchise feed. Exact entrance pins and the official branch total still require confirmation.</p>
   </aside>
  </section>

  {location.state?.notice&&<p className="notice locator-status" role="status">{location.state.notice}</p>}
  {selectedBranchNeedsPin&&<p className="notice locator-status" role="status">{selectedBranch.name} is selected for this demo, but its exact map pin is still being confirmed. We cannot calculate a reliable route to this branch yet.</p>}

  <div className="locator-view-switch" role="group" aria-label="Choose locator view">
   <button type="button" aria-pressed={mobileLocatorView==='map'} onClick={()=>setMobileLocatorView('map')}>Map</button>
   <button type="button" aria-pressed={mobileLocatorView==='branches'} onClick={()=>setMobileLocatorView('branches')}>Branches</button>
  </div>
  <section id="branch-map-panel" className="locator-workspace" data-mobile-view={mobileLocatorView} aria-label="KFC Uganda map and branch directory">
   <div className="locator-map-column">
    <div className="locator-intro story-scene-heading">
     <p className="story-year">Find us</p><h2 id="locator-intro-title">Find your nearest KFC.</h2>
     <p>Explore mapped locations, search a neighbourhood or landmark, or allow location access to compare estimated driving times.</p>
    </div>
    <BranchMap branches={mappedBranches} directoryCount={branchesData.branches.length} selectedBranchId={selected} onSelectBranch={setBranch}/>
   </div>
   <section id="branch-directory" className="branch-directory locator-directory stack" aria-labelledby="branch-directory-title">
    <div className="section-heading"><div className="story-scene-heading"><p className="story-year">KFC Uganda directory</p><h2 id="branch-directory-title">Choose your branch.</h2><p>Search the directory and select a branch to review its public location details.</p></div><span className="muted">{branches.length} of {branchesData.branches.length} directory entries</span></div>
    <div className="branch-directory-tools locator-directory-tools"><div className="field"><label htmlFor="branch-query">Search the store list</label><input id="branch-query" type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Kyanja, Entebbe, Mukono…"/></div><p className="muted" aria-live="polite">Showing {branches.length} matching branches</p></div>
    <div className="grid-auto locator-branch-grid">{branches.map(branch=><BranchCard key={branch.id} branch={branch}/>)}</div>
    {!branches.length&&<p className="notice" role="status">No branch matches that search. Try a nearby road or area.</p>}
   </section>
  </section>

  <p className="muted locator-data-note">This working directory contains {branchesData.branches.length} publicly identified branch records; {mappedBranches.length} have coordinates suitable for map display and {unpinnedCount} still need an exact pin. Public sources reported 28 branches in November 2026, followed by later KFC Jinja and KFC Mbarara announcements. The current total and complete official directory require franchise confirmation. Nearest-route results include mapped pins only.</p>
 </div>;
}
