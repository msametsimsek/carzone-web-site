import DirectionIcon from '../ui/DirectionIcon';
import { useState } from 'react';
import { Link } from 'react-router';
import Seo from '../ui/Seo';
import type { ReactNode } from 'react';
import './studio.css';
export default function ToolShell({title,intro,children}:{title:string;intro:string;children:ReactNode}){return <section className="cz-studio"><Seo title={title} description={intro}/><div className="container"><nav className="cz-breadcrumb" aria-label="İçerik yolu"><Link to="/">Ana sayfa</Link><span>/</span><Link to="/araclar">Araçlar</Link></nav><header className="cz-studio-heading"><p className="cz-kicker">CARZONE / DİJİTAL STÜDYO</p><h1>{title}</h1><p>{intro}</p></header>{children}<nav className="cz-studio-bottom" aria-label="Yardımcı bağlantılar"><Link to="/araclar"><DirectionIcon direction="left"/> Tüm araçlar</Link><Link to="/rehber">Karar vermeden önce rehbere göz atın <DirectionIcon direction="right"/></Link></nav></div></section>}
export function ShareSelection(){const [status,setStatus]=useState('');return <div><button type="button" className="cz-secondary" onClick={async()=>{try{await navigator.clipboard.writeText(window.location.href);setStatus('Bağlantı kopyalandı.');}catch{setStatus('Adres çubuğundaki bağlantıyı kopyalayın.');}}}>Seçim bağlantısını kopyala</button><p role="status">{status}</p></div>}
