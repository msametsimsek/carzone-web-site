import DirectionIcon from '../ui/DirectionIcon';
import {useState} from 'react';
import {uses,priorities,ownerships,parkings,presets} from './config';
import {suggestPreset} from './selection';
import type {AdviceAnswers} from './selection';
export default function PackageAdvisor({onApply}:{onApply:(preset:string,answers:AdviceAnswers)=>void}){
 const [answers,setAnswers]=useState<AdviceAnswers>({use:'',priority:'',ownership:'',parking:''});
 const suggestion=suggestPreset(answers);
 return <details className="ppf-advisor"><summary>Kapsamı seçmekte kararsız mısınız?<span aria-hidden="true">+</span></summary><div><p>Dört kısa soruyla görüşmeye başlayacağınız kapsamı belirleyin. Bu rehber film markası, garanti veya kesin uygulama önermez.</p><div className="ppf-advisor-fields">{([{key:'use',label:'Aracı nasıl kullanıyorsunuz?',options:uses},{key:'priority',label:'Kapsam beklentiniz nedir?',options:priorities},{key:'ownership',label:'Ne kadar süre kullanmayı düşünüyorsunuz?',options:ownerships},{key:'parking',label:'Çoğunlukla nerede park ediyorsunuz?',options:parkings}] as const).map(field=><label key={field.key}>{field.label}<select value={answers[field.key]} onChange={event=>setAnswers(previous=>({...previous,[field.key]:event.target.value}))}><option value="">Seçin</option>{field.options.map(option=><option key={option.id} value={option.id}>{option.label}</option>)}</select></label>)}</div>{suggestion&&<div className="ppf-suggestion" role="status"><strong>Başlangıç kapsamı: {presets.find(preset=>preset.id===suggestion.preset)?.name}</strong><p>{suggestion.reason} Park tercihiniz de talep notuna eklenir.</p><button className="button-primary" type="button" onClick={()=>onApply(suggestion.preset,answers)}>Bu Kapsamı Araçta Göster <DirectionIcon direction="external"/></button></div>}</div></details>;
}
