import { Link } from 'react-router';
import Seo from './Seo';
export default function PageHeader({title,description}:{title:string;description:string}){return <section className="page-header"><Seo title={title} description={description}/><div className="container"><nav aria-label="Sayfa yolu"><ol><li><Link to="/">Ana Sayfa</Link></li><li aria-current="page">{title}</li></ol></nav><h1>{title}</h1><p>{description}</p></div></section>}
