import { useSearchParams } from 'react-router';
import { products, coveragePackages } from './data.js';
import './quote-summary.css';

export function AnatomyQuoteSummary() {
  const [params] = useSearchParams();
  const value = params.get('anatomy');
  if (value !== 'ppf' && value !== 'multimedia') return null;
  const product = products[value];
  const layer = product.layers.find(item => item.id === params.get('katman'));
  const packages = value === 'ppf' ? coveragePackages.filter(item => params.getAll('paket').includes(item.id)) : [];
  return <aside className="ca-quote-summary" aria-label="Teklif tercihleriniz"><strong>{product.title}</strong>{layer && <p>İncelenen katman: {layer.name}</p>}{packages.length > 0 && <p>Koruma alanları: {packages.map(item => item.label).join(', ')}</p>}<p>Mesajınızda bu tercihleri de paylaşabilirsiniz.</p></aside>;
}
