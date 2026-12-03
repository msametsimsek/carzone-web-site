import DirectionIcon from '../components/ui/DirectionIcon';
import { simulatorDetails } from '../components/simulators/model';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { services } from '../data/services';
import { coveragePackages } from '../components/product-anatomy/data.js';
import { parseQuote, validateVehicle } from '../components/quote/quote';
import PageHeader from '../components/ui/PageHeader';
import '../components/quote/quote.css';
export default function PricesPage(){
 const [params]=useSearchParams();const navigate=useNavigate();const initial=parseQuote(params);
 const [service,setService]=useState(initial.serviceId);const [brand,setBrand]=useState(initial.brand);const [model,setModel]=useState(initial.model);const [year,setYear]=useState(initial.year);const [note,setNote]=useState(initial.note);const [step,setStep]=useState(1);const [error,setError]=useState('');
 useEffect(()=>{if(step>1)document.getElementById(step===2?'quote-brand':'quote-note')?.focus();},[step]);
 const areas=service===initial.serviceId?initial.packages:[];
 const selectorParams=new URLSearchParams(service===initial.serviceId?params:undefined);
 selectorParams.set('hizmet','ppf');if(brand)selectorParams.set('marka',brand);if(model)selectorParams.set('model',model);if(year)selectorParams.set('yil',year);if(note)selectorParams.set('not',note);
 const selected=services.find(item=>item.id===service);
 function submit(){
  if(!selected){setStep(1);setError('Bir hizmet seçin.');return;}
  const invalid=validateVehicle({brand,model,year});if(invalid){setStep(2);setError(invalid);return;}
  const next=new URLSearchParams(service===initial.serviceId?params:undefined);
  next.set('hizmet',service);next.set('marka',brand.trim());next.set('model',model.trim());next.set('yil',year);
  if(note.trim())next.set('not',note.trim());else next.delete('not');
  navigate('/iletisim?'+next.toString());
 }
 return <><PageHeader title="Teklif Al" description="Aracınızı ve beklentinizi tanımlayın; göndermeden önce talep mesajınızı inceleyin."/><section className="content-section"><div className="container"><div className="cz-quote-grid"><div className="cz-quote-form"><ol className="cz-stepper" aria-label="Teklif adımları">{['Hizmet','Araç','Beklentiniz'].map((name,index)=><li key={name} aria-current={step===index+1?'step':undefined}><span>{index+1}</span>{name}</li>)}</ol><form onSubmit={event=>{event.preventDefault();setError('');if(step===1){if(!selected){setError('Bir hizmet seçin.');return;}setStep(2);}else if(step===2){const invalid=validateVehicle({brand,model,year});if(invalid){setError(invalid);return;}setStep(3);}else submit();}}>
  {step===1&&<fieldset><legend>Hangi hizmetle ilgileniyorsunuz?</legend><label htmlFor="quote-service">Hizmet</label><select id="quote-service" value={service} required onChange={event=>setService(event.target.value)}><option value="">Hizmet seçin</option>{services.map(item=><option key={item.id} value={item.id}>{item.name}</option>)}</select>{selected&&<p className="cz-field-help">{selected.description}</p>}{service==='ppf'&&<div className="cz-selected-coverage"><strong>PPF koruma alanları</strong><p>{areas.length?coveragePackages.filter(item=>areas.includes(item.id)).map(item=>item.label).join(' + '):'Kapsamı görüşmede belirleyebilir veya araç üzerinde seçim yapabilirsiniz.'}</p><Link to={'/araclar/ppf-paket-secici?'+selectorParams.toString()}>Araç üzerinde alan seç <DirectionIcon direction="right"/></Link></div>}</fieldset>}
  {step===2&&<fieldset><legend>Aracınızdan bahsedin.</legend><div className="cz-fields"><div><label htmlFor="quote-brand">Marka</label><input id="quote-brand" autoComplete="off" placeholder="Örn. Volkswagen" maxLength={50} value={brand} required onChange={event=>setBrand(event.target.value)}/></div><div><label htmlFor="quote-model">Model</label><input id="quote-model" autoComplete="off" placeholder="Örn. Golf" maxLength={80} value={model} required onChange={event=>setModel(event.target.value)}/></div><div><label htmlFor="quote-year">Model yılı</label><input id="quote-year" inputMode="numeric" placeholder="Örn. 2022" maxLength={4} pattern="[0-9]{4}" value={year} required onChange={event=>setYear(event.target.value.replace(/\D/g,''))}/></div></div></fieldset>}
  {step===3&&<fieldset><legend>Beklentinizi ekleyin.</legend><label htmlFor="quote-note">Notunuz (isteğe bağlı)</label><textarea id="quote-note" rows={5} maxLength={1200} placeholder="Mevcut donanım, istediğiniz görünüm veya sormak istediğiniz konular…" value={note} onChange={event=>setNote(event.target.value)}/><p className="cz-field-help">Fotoğraflarınızı WhatsApp veya Instagram görüşmesinde ayrıca paylaşabilirsiniz.</p></fieldset>}
  {error&&<p className="cz-form-error" role="alert">{error}</p>}<div className="cz-actions">{step>1&&<button type="button" className="cz-back" onClick={()=>{setError('');setStep(step-1);}}>Geri</button>}<button type="submit" className="button-primary">{step===3?'Mesajımı Hazırla':'Devam Et'}<DirectionIcon/></button></div></form></div><aside className="cz-quote-aside"><p className="cz-kicker">TALEBİNİZİN ÖZETİ</p><h2>Doğru bilgiyle başlayalım.</h2><dl><div><dt>Hizmet</dt><dd>{selected?.name??'Henüz seçilmedi'}</dd></div><div><dt>Araç</dt><dd>{[brand,model,year].filter(Boolean).join(' / ')||'Henüz eklenmedi'}</dd></div>{areas.length>0&&<div><dt>PPF kapsamı</dt><dd>{coveragePackages.filter(item=>areas.includes(item.id)).map(item=>item.label).join(', ')}</dd></div>}</dl>{service===initial.serviceId&&simulatorDetails(params,service).length>0&&<div className="cz-selected-coverage"><strong>Simülatör tercihiniz</strong>{simulatorDetails(params,service).map(line=><p key={line}>{line}</p>)}</div>}<p>Son adımda mesajınızı kontrol edip WhatsApp görüşmesini açabilirsiniz. Gönderimi WhatsApp içinde siz onaylarsınız.</p></aside></div></div></section></>;
}
