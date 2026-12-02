import { publicAsset } from '../../lib/publicAsset';
import { Link } from 'react-router';
import { aboutText } from '../../data/content';
import { asset } from '../../lib/assets';
import Arrow from '../ui/Arrow';
export default function AboutIntro({full=false,homeVisual=false}:{full?:boolean;homeVisual?:boolean}){return <section className="about_section layout_padding"><div className="container-fluid"><div className="row align-items-center"><div className="col-md-6"><div className={homeVisual?"about_img cz-home-about":"about_img"}><img src={homeVisual?publicAsset("/images/home/workshop.jpg"):asset('about-img.webp')} width="775" height="565" alt={homeVisual?"Koruyucu film hazırlığı — temsili uygulama fotoğrafı":"Otomobil tasarım görseli"} loading="lazy"/></div></div><div className="col-md-6 about-copy"><h2 className="about_taital">Carzone Luxury Garage</h2><p className="about_text">{aboutText}</p><div className="readmore_btn"><Link to={full?'/iletisim':'/hakkimizda'}>{full?'Bize Ulaşın':'Bizi Tanıyın'}<Arrow/></Link></div></div></div></div></section>}
