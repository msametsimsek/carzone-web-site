import { Link } from 'react-router';
import type { Service } from '../../data/services';
// CARZONE_SERVICE_VISUALS_V1
import { serviceVisual } from '../../data/serviceVisuals';
import '../../styles/service-visuals.css';
import Arrow from '../ui/Arrow';
export default function VehicleRows({items}:{items:readonly Service[]}){return <div className="vehicle-rows">{items.map((v,i)=><article key={v.id} className="models_section_2"><div className={`row align-items-center ${i%2?'row-alternate':''}`}><div className="col-md-6 model-photo"><Link to={`/hizmetler/${v.id}`}><img src={serviceVisual(v).src} className="models_img cz-service-photo" alt={serviceVisual(v).alt} loading="lazy" width="619" height="413"/></Link><p className="cz-service-photo-note">Hizmeti anlatan temsili görseldir.</p></div><div className="col-md-6 model-copy"><h2 className="carolo_text"><span className="number_text">{String(i+1).padStart(2,'0')}</span>{v.name}</h2><p className="ullamco_text">{v.description}</p><div className="price_main"><div className="read_btn"><Link to={`/hizmetler/${v.id}`}>Detaylı Bilgi<Arrow/></Link></div></div></div></div></article>)}</div>}
