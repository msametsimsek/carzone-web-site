import DirectionIcon from '../ui/DirectionIcon';
import { Link } from 'react-router';
import { toolLinks } from './model';
import './studio.css';
export default function ToolCards(){return <section className="cz-tool-section container"><div className="cz-studio-heading"><p className="cz-kicker">SEÇİMİNİZİ GÖRÜN</p><h2>Aracınız, sizin tercihiniz.</h2><p>Koruma alanını, cam tonunu ve renk fikrinizi teklif almadan önce keşfedin.</p></div><div className="cz-tool-grid">{toolLinks.map(tool=><Link className="cz-tool-card" to={tool.to} key={tool.to}><span>{tool.tag}</span><h3>{tool.title}</h3><p>{tool.text}</p><strong>Keşfet <DirectionIcon direction="right"/></strong></Link>)}</div></section>}
