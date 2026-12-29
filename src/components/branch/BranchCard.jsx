import {useBranchStore} from '../../store/useBranchStore.js';
import Button from '../ui/Button.jsx';
export default function BranchCard({branch,compact=false}){
 const selected=useBranchStore(state=>state.selectedBranchId===branch.id);
 const setBranch=useBranchStore(state=>state.setBranch);
 return <article className="branch-card" data-selected={selected?'true':'false'} aria-label={branch.name}>
  <div className="cluster"><span className="tag tag--sage">{branch.area}</span>{selected&&<span className="tag">Selected</span>}</div>
  <h3>{branch.name}</h3><p>{branch.address}</p>
  <small className="muted">{branch.addressStatus==='area_only'?'Exact street address to confirm':'Public listing; confirm exact pin and operating hours'}</small>
  <div className="cluster"><Button size="small" onClick={()=>setBranch(branch.id)} disabled={selected}>{selected?'Selected':'Choose branch'}</Button><a href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(branch.mapQuery)}`} target="_blank" rel="noreferrer">Map search ↗</a></div>
  {!compact&&<p className="muted">Delivery fee, minimum order and ETA are not available in this demo. They must be quoted from the live ordering service.</p>}
 </article>;
}