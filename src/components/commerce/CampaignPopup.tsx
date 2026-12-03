import DirectionIcon from '../ui/DirectionIcon';
import { publicAsset } from '../../lib/publicAsset';
import {useEffect,useId,useRef,useState} from 'react';
import {Link,useLocation} from 'react-router';
import {popup} from '../../data/popup.js';
import {inPeriod,localLink} from './contentHelpers';
import './commerce.css';
export default function CampaignPopup(){
 const {pathname}=useLocation();const dialog=useRef<HTMLDialogElement>(null);const seen=useRef(false);const restore=useRef<(()=>void)|null>(null);const id=useId();const [imageReady,setImageReady]=useState(false);
 function closed(){restore.current?.();restore.current=null;try{localStorage.setItem('cz-popup-'+popup.id,String(Date.now()));}catch{/* Depolama kapalıysa bu oturumda bir kez gösterilir. */}}
 useEffect(()=>{
  if(!popup.enabled||!inPeriod(popup)||(popup.homeOnly&&pathname!=='/')||seen.current)return;
  const repeat=Math.max(1,Number(popup.repeatHours)||24)*3600000;
  try{const last=Number(localStorage.getItem('cz-popup-'+popup.id));if(last>0&&Date.now()-last<repeat)return;}catch{/* Oturum içi koruma devam eder. */}
  const timer=window.setTimeout(()=>{
   const node=dialog.current;if(!node||typeof node.showModal!=='function'||document.querySelector('dialog[open]')||!inPeriod(popup))return;
   node.showModal();setImageReady(true);seen.current=true;const previous=document.body.style.overflow;document.body.style.overflow='hidden';restore.current=()=>{document.body.style.overflow=previous;};
  },Math.max(500,Math.min(60000,Number(popup.delayMs)||2500)));
  return()=>{clearTimeout(timer);if(dialog.current?.open)dialog.current.close();restore.current?.();restore.current=null;};
 },[pathname]);
 if(!popup.enabled)return null;
 return <dialog ref={dialog} className="cz-campaign-modal" aria-labelledby={id+'-title'} aria-describedby={id+'-text'} onClose={closed} onClick={e=>{if(e.target!==e.currentTarget)return;const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.currentTarget.close();}}><form method="dialog" className="cz-modal-close"><button type="submit" autoFocus aria-label="Tanıtım penceresini kapat">×</button></form>{imageReady&&popup.image&&<img className="cz-modal-image" src={publicAsset(popup.image)} alt={popup.imageAlt} decoding="async"/>}<div className="cz-modal-content"><p className="cz-commerce-kicker">{popup.badge}</p><h2 id={id+'-title'}>{popup.title}</h2><p id={id+'-text'}>{popup.text}</p><Link className="button-primary" to={localLink(popup.href)} onClick={()=>dialog.current?.close()}>{popup.buttonLabel} <DirectionIcon direction="right"/></Link></div></dialog>;
}
