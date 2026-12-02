import { simulatorDetails } from '../simulators/model';
import { finishes } from '../ppf/config';
import { advisorLabels } from '../ppf/selection';
import { services } from '../../data/services';
import { products, coveragePackages } from '../product-anatomy/data.js';
export interface QuoteDraft {serviceId:string;brand:string;model:string;year:string;note:string;packages:string[];layer:string;finish:string;preferences:string[];simulator?:string[];}
const clean=(value:string|null,max:number)=>(value??'').trim().slice(0,max);
export function parseQuote(params:URLSearchParams):QuoteDraft{
 const serviceId=services.some(item=>item.id===params.get('hizmet'))?params.get('hizmet')!:'';
 const raw=coveragePackages.filter(item=>params.getAll('paket').includes(item.id)).map(item=>item.id);
 const packages=serviceId==='ppf'?(raw.includes('full')?['full']:raw):[];
 const mode=params.get('anatomy');
 const product=mode==='ppf'||mode==='multimedia'?products[mode]:null;
 const layer=product?.serviceId===serviceId?product.layers.find(item=>item.id===params.get('katman'))?.name??'':'';
 return {simulator:simulatorDetails(params,serviceId),serviceId,brand:clean(params.get('marka'),50),model:clean(params.get('model'),80),year:clean(params.get('yil'),4),note:clean(params.get('not'),1200),packages,layer,finish:serviceId==='ppf'?finishes.find(item=>item.id===params.get('film'))?.label??'':'',preferences:serviceId==='ppf'?advisorLabels(params):[]};
}
export function buildQuoteMessage(draft:QuoteDraft):string{
 const service=services.find(item=>item.id===draft.serviceId)?.name??'Hizmetleriniz';
 const areas=coveragePackages.filter(item=>draft.packages.includes(item.id)).map(item=>item.label);
 return ['Merhaba Carzone Luxury Garage,',service+' hakkında bilgi ve teklif almak istiyorum.',draft.brand||draft.model||draft.year?'Araç: '+[draft.brand,draft.model,draft.year].filter(Boolean).join(' / '):null,areas.length?'PPF kapsamı: '+areas.join(', '):null,draft.layer?'İncelediğim katman: '+draft.layer:null,draft.finish?'Görünüm tercihim: '+draft.finish:null,draft.preferences.length?'Kullanım notları: '+draft.preferences.join(' / '):null,draft.simulator?.length?'Simülatör tercihlerim:\n'+draft.simulator.join('\n'):null,draft.note?'Notum: '+draft.note:null,'Ürün seçenekleri, uygulama kapsamı, fiyat ve uygun randevu bilgisi paylaşabilir misiniz?'].filter(Boolean).join('\n\n');
}
export function validateVehicle(draft:Pick<QuoteDraft,'brand'|'model'|'year'>):string{
 if(!draft.brand.trim()||!draft.model.trim())return 'Aracınızın marka ve modelini yazın.';
 const year=Number(draft.year);
 if(!/^\d{4}$/.test(draft.year)||year<1900||year>new Date().getFullYear()+1)return 'Geçerli bir model yılı yazın.';
 return '';
}
