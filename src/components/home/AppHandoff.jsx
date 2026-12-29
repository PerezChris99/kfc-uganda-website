import {useMemo,useState} from 'react';
import {Link} from 'react-router-dom';
import branchesData from '../../data/branches.json';
import BranchCard from './BranchCard.jsx';
export default function BranchPrompt(){
 const [query,setQuery]=useState('');
 const filtered=useMemo(()=>branchesData.branches.filter(branch=>`${branch.name} ${branch.area}`.toLowerCase().includes(query.toLowerCase())).slice(0,3),[query]);
 return <section className="section home-branch-section"><div className="container home-branch-container"><div className="section-heading home-branch-heading"><div><p className="eyebrow">Close to the craving</p><h2>Where should we meet you?</h2><p>Choose a branch before building your order. Exact delivery coverage and fees are confirmed against your address.</p></div><Link to="/locations">All locations →</Link></div><div className="field home-branch-search"><label htmlFor="branch-search-home">Search by area or branch</label><input id="branch-search-home" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try Acacia, Ntinda or Entebbe" /></div><div className="grid-auto home-branch-results">{filtered.map(branch=><BranchCard key={branch.id} branch={branch} compact />)}</div></div></section>;
}