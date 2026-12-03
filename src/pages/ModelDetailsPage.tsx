import DirectionIcon from '../components/ui/DirectionIcon';
import { lazy, Suspense } from 'react';
import { Link, useParams } from 'react-router';
import { services } from '../data/services';
import { serviceGuides } from '../data/serviceGuides';
import { serviceVisual } from '../data/serviceVisuals';
import '../styles/service-visuals.css';
import PageHeader from '../components/ui/PageHeader';
import VehicleRows from '../components/sections/VehicleRows';
import Faq from '../components/guidance/Faq';
import NotFoundPage from './NotFoundPage';
import '../components/guidance/guidance.css';
const ProductAnatomy=lazy(()=>import('../components/product-anatomy/ProductAnatomy'));
export default function ModelDetailsPage(){
 const {id}=useParams();const v=services.find(item=>item.id===id);if(!v)return <NotFoundPage/>;
 const guide=serviceGuides[v.id];const hasTools=v.id==='ppf'||v.id==='multimedya';
 return <><PageHeader title={v.name} description={guide.intro}/><section className="content-section"><div className="container"><div className="row align-items-center g-5"><div className="col-lg-7"><img src={serviceVisual(v).src} alt={serviceVisual(v).alt} className="detail-image cz-service-photo"/><p className="cz-service-photo-note">Hizmeti anlatan temsili görseldir.</p></div><div className="col-lg-5"><p className="eyebrow">{guide.eyebrow}</p><h2 className="section-heading">{guide.headline}</h2><p>{guide.intro}</p><div className="cz-detail-actions"><Link className="button-primary" to={'/teklif?hizmet='+v.id}>Aracım İçin Teklif Hazırla <DirectionIcon direction="right"/></Link>{v.id==='ppf'&&<Link className="cz-text-link" to="/araclar/ppf-paket-secici">PPF Paket Seçici <DirectionIcon direction="right"/></Link>}{v.id==='ppf'&&<Link className="cz-text-link" to="/araclar/renkli-ppf-konfigurator">Renkli PPF Stüdyosu <DirectionIcon direction="right"/></Link>}{v.id==='cam-filmi'&&<><Link className="cz-text-link" to="/araclar/cam-filmi-simulatoru">Cam Filmi Simülatörü <DirectionIcon direction="right"/></Link><Link className="cz-text-link" to="/araclar/cam-filmi-gecirgenlik-hesaplayici">VLT Hesaplayıcı <DirectionIcon direction="right"/></Link></>}{hasTools&&<a className="cz-text-link" href="#urun-anatomisi">İnteraktif olarak incele <DirectionIcon direction="down"/></a>}</div><Link className="back-link" to="/hizmetler">Tüm hizmetlere dön</Link></div></div><section className="cz-service-guide" aria-label="Hizmet karar rehberi"><h2 className="section-heading">Seçim yaparken.</h2><div className="cz-guide-decisions">{guide.decisions.map((item,index)=><article key={item.title}><span>{String(index+1).padStart(2,'0')}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div><div className="cz-checklist"><h3>Teklif öncesi hazırlayabilecekleriniz</h3><ul>{guide.quoteChecklist.map(item=><li key={item}>{item}</li>)}</ul></div></section><div className="cz-guide-faq"><Faq items={guide.faq} id={'sorular-'+v.id} title={v.name+' hakkında sorular'}/></div></div></section>{hasTools&&<Suspense fallback={<div className="anatomy-loading" role="status">Ürün anatomisi yükleniyor…</div>}><ProductAnatomy key={v.id} initialMode={v.id==='ppf'?'ppf':'multimedia'}/></Suspense>}<section className="content-section"><div className="container"><h2 className="section-heading">Diğer Hizmetler</h2><VehicleRows items={services.filter(item=>item.id!==id).slice(0,2)}/></div></section></>;
}
