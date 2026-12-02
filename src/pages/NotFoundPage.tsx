import { Link } from 'react-router';
import PageHeader from '../components/ui/PageHeader';
export default function NotFoundPage(){return <><PageHeader title="Sayfa Bulunamadı" description="Aradığınız sayfa veya hizmet bulunamadı."/><section className="content-section"><div className="container"><Link to="/hizmetler" className="button-primary">Hizmetleri Keşfet</Link></div></section></>}
