import DirectionIcon from '../ui/DirectionIcon';
// CARZONE_CORPORATE_FOOTER_V1
import { Link } from 'react-router';
import { navigation, brand, instagram, maps } from '../../data/content';
import { services } from '../../data/services';

export default function Footer(){
  return <footer className="site-footer cz-corporate-footer">
    <div className="container cz-footer-grid">
      <div className="cz-footer-identity">
        <Link to="/" className="cz-footer-logo" aria-label="Carzone ana sayfa">
          CARZONE<span>LUXURY GARAGE</span>
        </Link>
        <p>Aracınıza karakter katan dokunuşlar.</p>
        <p className="cz-footer-description">
          Boya koruma, multimedya ve araç içi kişiselleştirme çözümleri.
        </p>
        <a className="cz-footer-social" href={instagram}
          target="_blank" rel="noopener noreferrer">Instagram <DirectionIcon direction="external"/></a>
      </div>

      <nav aria-label="Alt menü">
        <h2>Keşfedin</h2>
        <ul>
          {navigation.map(([url,label])=>
            <li key={url}><Link to={url}>{label}</Link></li>
          )}
          <li><Link to="/rehber">Rehber</Link></li>
          <li><Link to="/hakkimizda">Hakkımızda</Link></li>
        </ul>
      </nav>

      <nav aria-label="Footer hizmetleri">
        <h2>Hizmetlerimiz</h2>
        <ul>
          {services.map(service=>
            <li key={service.id}>
              <Link to={'/hizmetler/'+service.id}>{service.name}</Link>
            </li>
          )}
        </ul>
      </nav>

      <div className="cz-footer-contact">
        <h2>İletişim</h2>
        <a className="cz-footer-phone" href="tel:+905528527619">
          0552 852 76 19
        </a>
        <address>Gülabibey Mahallesi,<br/>Cemilbey Caddesi</address>
        <a href={maps} target="_blank" rel="noopener noreferrer">
          Yol tarifi alın <DirectionIcon direction="external"/>
        </a>
        <a className="cz-footer-whatsapp"
          href="https://wa.me/905528527619"
          target="_blank" rel="noopener noreferrer">
          WhatsApp üzerinden ulaşın <DirectionIcon direction="external"/>
        </a>
      </div>
    </div>

    <div className="container cz-footer-bottom">
      <p>© {new Date().getFullYear()} {brand}.</p>
      <p>Tasarım ve geliştirme · <a href="https://megriva.com"
        target="_blank" rel="noopener noreferrer">Megriva <DirectionIcon direction="external"/></a></p>
    </div>
  </footer>;
}
