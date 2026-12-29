import {useBranchStore} from '../../store/useBranchStore.js';
import Button from '../ui/Button.jsx';
export default function BranchCard({branch,compact=false}){
 const selected=useBranchStore(state=>state.selectedBranchId===branch.id);
 const setBranch=useBranchStore(state=>state.setBranch);
 const hasPin=Number.isFinite(branch.lat)&&Number.isFinite(branch.lon);
 const isApproximate=branch.coordinateQuality?.includes('approximation');
 return <article className="branch-card" data-selected={selected?'true':'false'} aria-label={branch.name}>
  <div className="cluster"><span className="tag tag--sage">{branch.area}</span>{selected&&<span className="tag">Selected</span>}{isApproximate&&<span className="tag">Approx. pin</span>}{!hasPin&&<span className="tag">Pin pending</span>}</div>
  <h3>{branch.name}</h3><p>{branch.address}</p>
  <small className="muted">{!hasPin?'Exact storefront coordinates are awaiting confirmation.':isApproximate?'Map point represents the host premises or surrounding area; confirm the exact KFC entrance.':'Public map reference; confirm the exact restaurant entrance and operating hours.'}</small>
  <div className="cluster">
   <Button size="small" onClick={()=>setBranch(branch.id)} disabled={selected}>{selected?'Selected':'Choose branch'}</Button>
   {branch.phone&&<a href={'tel:'+branch.phone.replace(/\s/g,'')}>Call {branch.phone}</a>}
   <a href={'https://www.openstreetmap.org/search?query='+encodeURIComponent(branch.mapQuery)} target="_blank" rel="noreferrer">{hasPin?'Map ↗':'Search map ↗'}</a>
  </div>
  {!compact&&<p className="muted">Delivery fee, minimum order and ETA are not available in this demo. They must be quoted from the live ordering service.</p>}
 </article>;
}