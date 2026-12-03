import DirectionIcon from '../components/ui/DirectionIcon';
import { Link } from 'react-router';
import '../components/simulators/studio.css';
import QuoteComposer from '../components/quote/QuoteComposer';
import { AnatomyQuoteSummary } from '../components/product-anatomy/AnatomyQuoteSummary';
import PageHeader from '../components/ui/PageHeader';
export default function ContactPage(){return <><PageHeader title="İletişim" description="Uygulama seçenekleri ve fiyat bilgisi için Carzone ile iletişime geçin."/><section className="content-section"><div className="container"><AnatomyQuoteSummary/><div className="row g-5"><div className="col-lg-6"><QuoteComposer/></div><div className="col-lg-6 contact-card"><p className="eyebrow">CARZONE LUXURY GARAGE</p><h2>Bizi ziyaret edin</h2><p>Gülabibey Mahallesi<br/>Cemilbey Caddesi</p>
<iframe
  title="Carzone konum haritası"
  src="https://maps.google.com/maps?cid=5696334358878408497&output=embed"
  width="100%"
  height="360"
  loading="lazy"
  allowFullScreen
  referrerPolicy="no-referrer-when-downgrade"
  style={{
    display: 'block',
    width: '100%',
    border: 0,
    borderRadius: 16,
    margin: '20px 0',
    background: '#f3f3f3'
  }}
/>
<p>Ziyaret öncesinde konum ve uygunluk bilgisini iletişime geçerek teyit edebilirsiniz.</p></div></div><div className="cz-contact-steps"><h2>Görüşmeyi birlikte hazırlayalım</h2><ol><li>Aracınızın marka, model ve yıl bilgisini ekleyin.</li><li>Simülatör tercihinizi ve beklentinizi mesajda kontrol edin.</li><li>Gönder düğmesiyle WhatsApp görüşmesini açın; araç fotoğraflarını görüşmeye ayrıca ekleyin.</li><li>Ürün seçeneklerini, kapsamı ve randevu uygunluğunu ekiple teyit edin.</li></ol><Link to="/araclar">Seçim araçlarını keşfet <DirectionIcon direction="right"/></Link><p><Link to="/rehber/teklif-ve-ziyaret-hazirligi">Teklif ve ziyaret hazırlığı rehberi <DirectionIcon direction="right"/></Link></p></div></div></section></>}
