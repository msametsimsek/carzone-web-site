import DirectionIcon from '../components/ui/DirectionIcon';
import {useState} from 'react';
import {Link,useSearchParams} from 'react-router';
import PageHeader from '../components/ui/PageHeader';
import Faq from '../components/guidance/Faq';
import VehicleMap from '../components/ppf/VehicleMap';
import PackageAdvisor from '../components/ppf/PackageAdvisor';
import {regions,presets,finishes} from '../components/ppf/config';
import {ppfPath,normalizeRegions,selectedPreset,toggleRegion,updatePpfParams,normalizedFinish,finishLabel,coverageLabel} from '../components/ppf/selection';
import type {AdviceAnswers} from '../components/ppf/selection';
import type {RegionId} from '../components/ppf/config';
import '../components/ppf/ppf-package.css';
const questions=[
 {question:'Ön 3 Parça ve Ön 4 Parça neleri içerir?',answer:'Ön 3 Parça, kaput ile sağ ve sol ön çamurluğu içerir. Ön 4 Parçada ön tampon da eklenir. Araç üzerinde diğer alanları ayrıca seçebilirsiniz.'},
 {question:'Tam Gövdeye hangi alanlar dahildir?',answer:'Bu seçicideki boyalı kaput, tamponlar, çamurluklar, kapılar, tavan, arka kapak, ayna kapakları ve marşpiyel alanları işaretlenir. Camlar ve farlar dahil değildir. Cam tavan gibi yüzeyler ve aracın gerçek panel yapısı görüşmede ayrıca netleştirilir.'},
 {question:'Film tercihi bir ürün veya garanti seçimi mi?',answer:'Hayır. Parlak veya mat tercihiniz, görüşmeyi başlatmak içindir. Mevcut ürün seçenekleri, film serisi, kalınlığı, garanti, fiyat ve süre işletmeyle netleştirilir.'},
 {question:'Seçimimi kaybedebilir miyim?',answer:'Seçimler sayfa adresinde tutulur. Bu adresi kopyalayarak aynı kapsamı yeniden açabilirsiniz. Teklif hazırlama adımına geçerken seçiminiz aktarılır.'},
];
export default function PpfPackagePage(){
 const [params,setParams]=useSearchParams();
 const [previous,setPrevious]=useState<string|null>(null);
 const selected=normalizeRegions(params.getAll('paket'));const finish=normalizedFinish(params.get('film'));
 const presetId=selectedPreset(selected);const preset=presets.find(item=>item.id===presetId);
 function commit(next:readonly string[],nextFinish=finish){setPrevious(params.toString());setParams(updatePpfParams(params,next,nextFinish),{replace:true,preventScrollReset:true});}
 function toggle(id:RegionId){commit(toggleRegion(selected,id));}
 function applyAdvice(presetId:string,answers:AdviceAnswers){
  const preset=presets.find(item=>item.id===presetId);if(!preset)return;
  const next=updatePpfParams(params,preset.regions,finish);
  next.set('ppf-use',answers.use);next.set('ppf-priority',answers.priority);next.set('ppf-ownership',answers.ownership);next.set('ppf-parking',answers.parking);
  setPrevious(params.toString());setParams(next,{replace:true,preventScrollReset:true});
 }
 const quoteParams=updatePpfParams(params,selected,finish);
 return <><PageHeader title="PPF Paket Seçici" description="Hazır bir kapsamla başlayın veya korumak istediğiniz alanları doğrudan araç üzerinde seçin."/><section className="ppf-page"><div className="container">
 <nav className="ppf-page-links" aria-label="PPF araç bağlantıları"><Link to="/hizmetler/ppf">PPF hizmetini incele <DirectionIcon direction="right"/></Link><a href="#ppf-kapsam">Paketimi oluştur <DirectionIcon direction="down"/></a></nav>
 <div className="ppf-start-guide"><p className="ppf-eyebrow">KAPSAMINIZI 3 ADIMDA OLUŞTURUN</p><ol><li><strong>01</strong><span>Hazır kapsamla başlayın<small>Ya da araç üzerinde kendi alanlarınızı seçin.</small></span></li><li><strong>02</strong><span>Turuncu alanları kontrol edin<small>Aynı alana dokunarak seçimden çıkarın.</small></span></li><li><strong>03</strong><span>Kapsamınızla teklif isteyin<small>Seçimleriniz teklif mesajına taşınır.</small></span></li></ol></div><div className="ppf-presets" role="group" aria-label="Hazır PPF kapsamları">{presets.map(item=><button key={item.id} type="button" aria-pressed={presetId===item.id} onClick={()=>commit(item.regions)}><span>{item.name}</span><small>{item.description}</small></button>)}</div>
 <div className="ppf-workspace" id="ppf-kapsam"><VehicleMap selected={selected} onToggle={toggle}/><aside className="ppf-summary" aria-label="Seçilen PPF kapsamı"><p className="ppf-eyebrow">KORUMA PLANINIZ</p><h2>{preset?.name??(selected.length?'Size Özel Kapsam':'Aracın üzerinde başlayın.')}</h2><div className="ppf-coverage-count"><strong>{selected.length} / {regions.length} alan grubu seçili</strong><span>Bu sayı kaplanan yüzey yüzdesi değildir.</span></div><p className="ppf-summary-intro">{preset?.description??(selected.length?'Seçtiğiniz bölgelerle kişisel bir talep oluşturuyorsunuz.':'Bir hazır kapsam seçin veya araçtaki bölgelere dokunun.')}</p>
 <label className="ppf-finish" htmlFor="ppf-finish">Film / yüzey görünümü tercihi<select id="ppf-finish" value={finish} onChange={event=>commit(selected,event.target.value)}>{finishes.map(item=><option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
 <div className="ppf-edit-actions"><button type="button" disabled={previous===null} onClick={()=>{if(previous!==null){setParams(new URLSearchParams(previous),{replace:true,preventScrollReset:true});setPrevious(null);}}}>↶ Son değişikliği geri al</button></div><div className="ppf-selected-header"><h3>Seçili alanlar <span>({selected.length} grup)</span></h3><button type="button" onClick={()=>commit([])} disabled={!selected.length}>Temizle</button></div>
 <div className="ppf-selected-list" aria-live="polite" aria-atomic="true">{selected.length?selected.map(id=><span key={id}>{regions.find(region=>region.id===id)?.label}</span>):<p>Henüz bir alan seçilmedi.</p>}</div>
 <dl className="ppf-totals"><div><dt>Kapsam</dt><dd>{preset?.name??(selected.length?'Kişisel seçim':'Bekleniyor')}</dd></div><div><dt>Görünüm tercihi</dt><dd>{finishLabel(finish)}</dd></div><div><dt>Fiyat ve süre</dt><dd>Araç ve film üzerinden teklif</dd></div></dl>
 {selected.length?<Link className="button-primary ppf-quote" to={'/teklif?'+quoteParams.toString()}>Bu Kapsam İçin Teklif Hazırla <DirectionIcon direction="right"/></Link>:<p className="ppf-empty">Devam etmek için en az bir alan seçin.</p>}
 <p className="ppf-fine">Seçiminiz teklif adımına aktarılır. Film markası, garanti ve uygulama sınırları görüşmede netleştirilir.</p>
 <details className="ppf-share"><summary>Seçimi yeniden açma bağlantısı</summary><label>Bağlantı yolu<input readOnly value={ppfPath+'?'+quoteParams.toString()} onFocus={event=>event.target.select()}/></label><p>Tarayıcınızın adresini kopyalayarak da bu seçimi saklayabilirsiniz.</p></details>
 </aside></div>
 <PackageAdvisor onApply={applyAdvice}/>
 <div className="ppf-selection-caption" aria-live="polite">Kapsam özeti: {coverageLabel(selected)||'Henüz seçilmedi'}</div>
 <Faq id="ppf-paket-sorular" title="Paket seçimi hakkında." items={questions}/>
 </div></section></>;
}
