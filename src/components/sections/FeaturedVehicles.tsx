import { homeServiceVisuals } from '../../data/homeVisuals';
import { Link } from 'react-router';
import { services } from '../../data/services';
import { asset } from '../../lib/assets';
import Arrow from '../ui/Arrow';
export default function FeaturedVehicles(){return <section className="blog_section layout_padding cz-home-featured"><div className="container"><h2 className="blog_taital">Öne Çıkan Hizmetler</h2><div className="row featured-grid">{services.filter(v=>v.featured).map(v=><article className="col-md-4" key={v.id}><Link to={`/hizmetler/${v.id}`} className="blog_img"><img src={homeServiceVisuals[v.id]?.src??asset(v.image)} alt={homeServiceVisuals[v.id]?.alt??`${v.name} için temsili otomobil görseli`} width="375" height="342" loading="lazy"/></Link><div className="blog_box"><h3 className="blog_text">{v.name}</h3><p className="lorem_text">{v.description}</p></div><div className="read_bt"><Link to={`/hizmetler/${v.id}`}>İncele<Arrow/></Link></div></article>)}</div><p className="cz-home-photo-note">Hizmetleri anlatan temsili fotoğraflardır.</p></div></section>}
