import {Fragment,useEffect,useId,useRef,useState} from 'react';
import {Link,NavLink,useLocation,useNavigate} from 'react-router';
import {services} from '../../data/services';
import {navigation} from '../../data/content';
import {shop} from '../../data/products.js';
import {toolLinks} from '../simulators/model';

// CARZONE_MOBILE_QUICK_MENU_V1
const tabs=[
 {to:'/',label:'Ana Sayfa',icon:'M3 10l9-7 9 7v10H15v-7H9v7H3Z'},
 {to:'/urunler',label:'Ürünler',icon:'M4 7h16v14H4ZM4 7l3-4h10l3 4M9 7v5h6V7'},
 {to:'/teklif',label:'Teklif Al',icon:'M7 3h10v18H7ZM10 8h4M10 12h4M10 16h2'},
 {to:'/iletisim',label:'İletişim',icon:'M21 11a8 8 0 0 1-8 8H6l-4 3 1-6a8 8 0 1 1 18-5Z'},
];
function Icon({path}:{path:string}){return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path}/></svg>;}

export default function MobileTabBar(){
 const [open,setOpen]=useState(false);const dialog=useRef<HTMLDialogElement>(null);const trigger=useRef<HTMLButtonElement>(null);const unlock=useRef<(()=>void)|null>(null);const returnFocus=useRef(true);const id=useId();const location=useLocation();const navigate=useNavigate();
 const otherActive=!tabs.some(t=>t.to==='/'?location.pathname==='/':location.pathname===t.to||location.pathname.startsWith(t.to+'/'));
 const pages=[...navigation.filter(([to])=>to!=='/hizmetler'&&to!=='/araclar'),['/hakkimizda','Hakkımızda'],['/rehber','Rehber']];
 const whatsapp=/^\d{10,15}$/.test(shop.whatsappNumber)?'https://wa.me/'+shop.whatsappNumber:'';
 function release(){unlock.current?.();unlock.current=null;}
 function close(focus=true){returnFocus.current=focus;if(dialog.current?.open)dialog.current.close();else release();}
 function show(){
  const node=dialog.current;if(!node||node.open||document.querySelector('dialog[open]'))return;
  if(typeof node.showModal!=='function'){navigate('/araclar');return;}
  returnFocus.current=true;node.showModal();setOpen(true);
  const overflow=document.body.style.overflow;document.body.style.overflow='hidden';unlock.current=()=>{document.body.style.overflow=overflow;};
 }
 useEffect(()=>{close(false);},[location.pathname,location.search,location.hash]);
 useEffect(()=>{
  const media=window.matchMedia('(min-width:768px)');const resize=()=>{if(media.matches)close(false);};
  media.addEventListener('change',resize);
  return()=>{media.removeEventListener('change',resize);release();};
 },[]);
 const choose=()=>close(false);
 return <>
  <nav className="mobile-tabbar cz-mobile-dock" aria-label="Mobil alt menü">
   {tabs.map((tab,index)=><Fragment key={tab.to}>
    {index===2&&<button ref={trigger} type="button" className={'mobile-tab cz-quick-trigger'+(open||otherActive?' is-active':'')} onClick={show} aria-haspopup="dialog" aria-expanded={open} aria-controls={id+'-sheet'}><span className="cz-quick-icon"><Icon path="M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z"/></span><span>Hızlı Menü</span></button>}
    <NavLink to={tab.to} end={tab.to==='/'} className={({isActive})=>'mobile-tab'+(isActive?' is-active':'')}><Icon path={tab.icon}/><span>{tab.label}</span></NavLink>
   </Fragment>)}
  </nav>
  <dialog ref={dialog} id={id+'-sheet'} className="cz-mobile-sheet" aria-labelledby={id+'-title'} onCancel={()=>{returnFocus.current=true;}} onClose={()=>{setOpen(false);release();if(returnFocus.current)trigger.current?.focus({preventScroll:true});}} onClick={event=>{if(event.target!==event.currentTarget)return;const box=event.currentTarget.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)close();}}>
   <div className="cz-sheet-handle" aria-hidden="true"/>
   <header className="cz-sheet-heading"><div><p>CARZONE / HIZLI ERİŞİM</p><h2 id={id+'-title'}>Nereye gitmek istersiniz?</h2></div><button type="button" onClick={()=>close()} autoFocus aria-label="Hızlı menüyü kapat"><Icon path="M6 6l12 12M18 6L6 18"/></button></header>
   <div className="cz-sheet-body">
    <section className="cz-sheet-section" aria-labelledby={id+'-tools'}><div className="cz-sheet-section-title"><h3 id={id+'-tools'}>Araçlar ve simülatörler</h3><Link to="/araclar" onClick={choose}>Tümü ↗</Link></div><nav className="cz-sheet-tools" aria-label="Mobil simülatörler">{toolLinks.map((tool,index)=><NavLink key={tool.to} to={tool.to} onClick={choose} className={({isActive})=>isActive?'is-current':''}><span>{String(index+1).padStart(2,'0')} / KEŞFET</span><strong>{tool.title}</strong><span aria-hidden="true">↗</span></NavLink>)}</nav></section>
    <section className="cz-sheet-section" aria-labelledby={id+'-services'}><div className="cz-sheet-section-title"><h3 id={id+'-services'}>Hizmetler</h3><Link to="/hizmetler" onClick={choose}>Tümü ↗</Link></div><nav className="cz-sheet-links" aria-label="Mobil hizmetler">{services.map(service=><NavLink key={service.id} to={'/hizmetler/'+service.id} onClick={choose} className={({isActive})=>isActive?'is-current':''}>{service.name}<span aria-hidden="true">↗</span></NavLink>)}</nav></section>
    <section className="cz-sheet-section" aria-labelledby={id+'-pages'}><h3 id={id+'-pages'}>Diğer sayfalar</h3><nav className="cz-sheet-links" aria-label="Tüm sayfalar">{pages.map(([to,label])=><NavLink key={to} to={to} end onClick={choose} className={({isActive})=>isActive?'is-current':''}>{label}<span aria-hidden="true">↗</span></NavLink>)}</nav></section>
    {whatsapp&&<a className="cz-sheet-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={choose}>WhatsApp üzerinden görüş ↗</a>}
   </div>
  </dialog>
 </>;
}
