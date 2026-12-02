import {useEffect,useState} from 'react';
import {Link} from 'react-router';
import {announcements} from '../../data/announcements.js';
import {inPeriod,localLink} from './contentHelpers';
import './commerce.css';
export default function AnnouncementBar(){
 const [paused,setPaused]=useState(false);const [now,setNow]=useState(()=>Date.now());
 useEffect(()=>{const t=window.setInterval(()=>setNow(Date.now()),30000);return()=>clearInterval(t);},[]);
 const items=announcements.items.filter(x=>x.active&&inPeriod(x,now));
 if(!announcements.enabled||!items.length)return null;
 return <aside className={'cz-notices'+(paused?' is-paused':'')} aria-label="Carzone duyuruları"
    tabIndex={0}
    aria-describedby="cz-notice-controls-help"
    onKeyDown={event=>{
      if(event.target===event.currentTarget&&
         (event.key==='Enter'||event.key===' ')){
        event.preventDefault();
        setPaused(value=>!value);
      }
    }}
    onClick={event=>{
      if(!(event.target as HTMLElement).closest('a'))
        setPaused(value=>!value);
    }}><div className="cz-notices-window"><div className="cz-notices-track" style={{animationDuration:Math.max(15,announcements.durationSeconds||40)+'s'}}><div className="cz-notices-group">{items.map(x=><Link key={x.id} to={localLink(x.href)}><span aria-hidden="true">✦</span>{x.text}</Link>)}</div><div className="cz-notices-group cz-notices-copy" aria-hidden="true">{items.map(x=><span key={x.id}><span>✦</span>{x.text}</span>)}</div></div></div><span id="cz-notice-controls-help" className="cz-notice-sr">Duraklatmak veya devam etmek için bu şeritte Enter ya da boşluk tuşuna basın. Bağlantı dışındaki boş alana dokunarak da durdurabilirsiniz.</span></aside>;
}
