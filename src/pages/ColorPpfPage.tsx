import DirectionIcon from '../components/ui/DirectionIcon';
import { useId, useState } from 'react';
import { Link,useSearchParams } from 'react-router';
import ToolShell,{ShareSelection} from '../components/simulators/ToolShell';
import {colors,surfaces,lighting,readColor} from '../components/simulators/model';
import { sideArtwork } from '../components/simulators/vehicleArtwork';
export default function ColorPpfPage(){const [params,setParams]=useSearchParams();const s=readColor(params);const [compare,setCompare]=useState(50);const id=useId().replace(/:/g,'');
 function change(key:string,value:string){const p=new URLSearchParams(params);p.set(key,value);setParams(p,{replace:true,preventScrollReset:true});}
 const quote=new URLSearchParams(params);quote.set('hizmet','ppf');quote.set('simulator','renkli-ppf');quote.set('film',s.surface.id==='satin'?'recommend':s.surface.id);
 return <ToolShell title="Renkli PPF konfigüratörü" intro="Gerçek araç fotoğrafı üzerinde renk fikrinizi keşfedin. Görseldeki beyaz çizgiyi sürükleyerek orijinal ve seçilen görünümü karşılaştırın."><div className="cz-workspace"><div className={'cz-stage cz-color-stage cz-light-'+s.light.id}><span className="cz-stage-label">{s.light.name} / {s.surface.name}</span><div className="cz-image-compare"><svg viewBox="0 0 1600 893" className="cz-color-car" role="img" aria-label={s.color.name+' renk, '+s.surface.name+' yüzey için temsilî fotoğraf çalışması'}><defs><clipPath id={id+'body'}><path d={sideArtwork.body} fillRule="evenodd" clipRule="evenodd"/></clipPath><clipPath id={id+'reveal'}><rect width={1600*compare/100} height="893"/></clipPath><filter id={id+'paint'} colorInterpolationFilters="sRGB"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope={parseInt(s.color.hex.slice(1,3),16)/180}/><feFuncG type="linear" slope={parseInt(s.color.hex.slice(3,5),16)/180}/><feFuncB type="linear" slope={parseInt(s.color.hex.slice(5,7),16)/180}/></feComponentTransfer></filter></defs><image href={sideArtwork.image} width="1600" height="893"/><g clipPath={'url(#'+id+'reveal)'}>{<g clipPath={'url(#'+id+'body)'}><image href={sideArtwork.image} width="1600" height="893" filter={s.color.id==='original'?undefined:'url(#'+id+'paint)'}/>{s.surface.id!=='gloss'&&<path d={sideArtwork.body} fill={s.color.hex} fillRule="evenodd" opacity={s.surface.id==='matte'?.3:.15}/>}</g>}</g></svg>
<div className="cz-compare-divider"
     style={{left:compare+'%'}} aria-hidden="true">
  <span><DirectionIcon direction="compare"/></span>
</div>
<input
  className="cz-compare-overlay"
  aria-label="Orijinal ve seçilen görünümü karşılaştır"
  aria-valuetext={'Seçilen görünüm yüzde '+compare+', orijinal yüzde '+(100-compare)}
  type="range" min="0" max="100" step="1"
  value={compare}
  onChange={e=>setCompare(Number(e.target.value))}
/>
<div className="cz-compare-badges" aria-hidden="true">
  <span>Seçilen görünüm</span><span>Orijinal</span>
</div>
</div>
<p className="cz-compare-help">
  Beyaz çizgiyi sağa veya sola sürükleyin.
  Klavyede yön tuşlarını kullanabilirsiniz.
</p>
<p className="cz-caption">Fotoğraf bazlı 2D ön izleme. Renk ve parlaklık numunesi değildir.</p></div><aside className="cz-controls"><p className="cz-kicker">RENK KOLEKSİYONU / GÖRSEL FİKİRLER</p><h2>{s.color.name}</h2><div className="cz-swatches">{colors.map(c=><button type="button" key={c.id} onClick={()=>change('renk',c.id)} aria-pressed={c.id===s.color.id}><span style={{background:c.hex}}/>{c.name}</button>)}</div><label className="cz-field">Yüzey<select value={s.surface.id} onChange={e=>change('yuzey',e.target.value)}>{surfaces.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select></label><label className="cz-field">Ortam<select value={s.light.id} onChange={e=>change('isik',e.target.value)}>{lighting.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select></label><p>Renkler tercih toplamak içindir. Marka renk kodu, stok veya ürün performansı taahhüdü içermez.</p><Link to={'/teklif?'+quote} className="button-primary">Bu renk fikri için teklif al <DirectionIcon direction="right"/></Link><Link to={'/araclar/ppf-paket-secici?'+quote}>Kaplanacak alanları seç <DirectionIcon direction="right"/></Link><ShareSelection/></aside></div><div className="cz-info"><h2>Son kararınızı fiziksel numuneyle verin.</h2><p>Fotoğraftaki araç sabittir. Ekran, orijinal boya ve ışık koşulları son görünümü değiştirir. Tercihinizi ekibimizle paylaşarak mevcut ürünleri, yüzeyi ve uygulama kapsamını birlikte değerlendirin.</p><Link to="/rehber/renkli-ppf-secimi">Renkli PPF seçim rehberi <DirectionIcon direction="right"/></Link></div></ToolShell>}
