import {useEffect,useRef} from 'react';
export default function Dialog({open,onClose,title,children}){
 const ref=useRef(null);
 useEffect(()=>{
  const dialog=ref.current;
  if(!dialog)return;
  if(open&&!dialog.open)dialog.showModal();
  if(!open&&dialog.open)dialog.close();
 },[open]);
 return <dialog ref={ref} className="dialog" aria-labelledby="dialog-title" onClose={onClose}>
  <div className="cluster"><h2 id="dialog-title">{title}</h2><button type="button" className="icon-button" onClick={onClose} aria-label="Close basket">×</button></div>
  {children}
 </dialog>;
}