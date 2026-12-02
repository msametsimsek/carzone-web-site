import { publicAsset } from '../../lib/publicAsset';
import {useId,useState} from 'react';
import {coverageArtwork} from '../product-anatomy/data.js';
import {regions} from './config';
import type {RegionId} from './config';
export default function VehicleMap({selected,onToggle}:{selected:readonly string[];onToggle:(id:RegionId)=>void}){
 const id=useId();const [hovered,setHovered]=useState<RegionId|null>(null);const [failed,setFailed]=useState(false);
 const active=regions.find(region=>region.id===hovered);
 return <div className="ppf-map"><p id={id+'-help'} className="ppf-map-help">Boyalı alanlara veya üzerlerindeki noktalara dokunun.<br/>Seçili alana tekrar dokunarak kaldırabilirsiniz.</p><svg viewBox="0 0 1100 1800" className="ppf-map-svg" role="group" aria-label="Araç üzerinde PPF bölge seçimi" aria-describedby={id+'-help'}>
 <defs><radialGradient id={id+'-glow'}><stop stopColor="#fc9d22" stopOpacity=".18"/><stop offset="1" stopColor="#fc9d22" stopOpacity="0"/></radialGradient></defs>
 <ellipse cx="550" cy="940" rx="520" ry="840" fill={'url(#'+id+'-glow)'}/>
 <g transform="translate(996 56) rotate(90)">
 {failed?<path d={coverageArtwork.zones.full} fillRule="evenodd" fill="#a62b32"/>:<image href={publicAsset(coverageArtwork.image)} width={1688} height={891} onError={()=>setFailed(true)}/>}
 {regions.map(region=><g key={region.id} className="ppf-region" role="checkbox" aria-label={region.label} aria-checked={selected.includes(region.id)} tabIndex={0} onClick={()=>{setHovered(region.id);onToggle(region.id);}} onKeyDown={event=>{if(event.key===' '||event.key==='Enter'){event.preventDefault();onToggle(region.id);}}} onFocus={()=>setHovered(region.id)} onBlur={()=>setHovered(null)} onPointerEnter={event=>{if(event.pointerType==='mouse')setHovered(region.id);}} onPointerLeave={event=>{if(event.pointerType==='mouse')setHovered(null);}}>
 <title>{region.label+' · '+region.description}</title><path d={region.path} fillRule="evenodd" className="ppf-region-hit"/><path d={region.path} fillRule="evenodd" className={'ppf-region-shape'+(selected.includes(region.id)?' is-selected':'')+(hovered===region.id?' is-hovered':'')}/>
 <circle cx={region.point[0]} cy={region.point[1]} r="90" className="ppf-dot-hit"/><circle cx={region.point[0]} cy={region.point[1]} r="27" className={'ppf-dot'+(selected.includes(region.id)?' is-selected':'')}/><g transform={'translate('+region.point.join(' ')+') rotate(-90)'} className="ppf-dot-symbol" aria-hidden="true"><path d={selected.includes(region.id)?'M-10 0l7 7 15-17':'M-10 0H10M0-10V10'}/></g>
 </g>)}</g><text x="550" y="24" textAnchor="middle" className="ppf-front-label">ARACIN ÖNÜ</text></svg>
 <div className="ppf-map-active" aria-live="polite" aria-atomic="true"><strong>{active?active.label+' · '+(selected.includes(active.id)?'Seçili':'Seçili değil'):'Aracınız, koruma planınız.'}</strong><span>{active?.description??'Turuncu alanlar seçili kapsamı gösterir.'}</span></div><p className="ppf-map-caption">Temsilî araç görünümü. Camlar ve farlar bu kapsama dahil değildir; gerçek panel sınırları aracınız üzerinde netleştirilir.</p></div>;
}
