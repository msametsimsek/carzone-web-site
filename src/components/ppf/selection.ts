import {regions,presets,finishes,uses,priorities,ownerships,parkings} from './config';
import type {RegionId} from './config';
export const ppfPath='/araclar/ppf-paket-secici';
export function normalizeRegions(values:readonly string[]):RegionId[]{
 if(values.includes('full'))return regions.map(region=>region.id);
 return regions.filter(region=>values.includes(region.id)).map(region=>region.id);
}
export function encodeRegions(values:readonly string[]):string[]{
 const normalized=normalizeRegions(values);
 return normalized.length===regions.length?['full']:normalized;
}
export function toggleRegion(values:readonly string[],id:RegionId):RegionId[]{
 const selected=normalizeRegions(values);
 return normalizeRegions(selected.includes(id)?selected.filter(value=>value!==id):[...selected,id]);
}
export function selectedPreset(values:readonly string[]):string|null{
 const selected=normalizeRegions(values);
 return presets.find(preset=>preset.regions.length===selected.length&&preset.regions.every(region=>selected.includes(region)))?.id??null;
}
export function coverageLabel(values:readonly string[]):string{
 const selected=normalizeRegions(values);
 return selected.length===regions.length?'Tam Gövde':selected.map(id=>regions.find(region=>region.id===id)!.label).join(' + ');
}
export function normalizedFinish(value:string|null):string{return finishes.some(item=>item.id===value)?value!:'recommend';}
export function finishLabel(value:string|null):string{return finishes.find(item=>item.id===normalizedFinish(value))!.label;}
export interface AdviceAnswers {use:string;priority:string;ownership:string;parking:string;}
export function suggestPreset(answers:AdviceAnswers):{preset:string;reason:string}|null{
 if(!uses.some(item=>item.id===answers.use)||!priorities.some(item=>item.id===answers.priority)||!ownerships.some(item=>item.id===answers.ownership)||!parkings.some(item=>item.id===answers.parking))return null;
 if(answers.priority==='whole')return {preset:'full',reason:'Gövdenin tamamını değerlendirmek istediğiniz için Tam Gövdeyi başlangıç kapsamı olarak işaretleyebilirsiniz.'};
 if(answers.use!=='city'||answers.ownership==='long')return {preset:'front-four',reason:'Kullanım ve süre tercihinizle birlikte ön tamponu da kapsayan bir başlangıcı görüşebilirsiniz.'};
 return {preset:'front-three',reason:'Ön bölgeden başlamak için kaput ve ön çamurlukları içeren kapsamı değerlendirebilirsiniz.'};
}
export function updatePpfParams(current:URLSearchParams,selected:readonly string[],finish:string):URLSearchParams{
 const next=new URLSearchParams(current);next.delete('paket');
 encodeRegions(selected).forEach(id=>next.append('paket',id));
 next.set('hizmet','ppf');next.set('anatomy','ppf');next.set('film',normalizedFinish(finish));
 // A layer from another product must not leak into a PPF request.
 if(current.get('anatomy')!=='ppf')next.delete('katman');
 return next;
}
export function advisorLabels(params:URLSearchParams):string[]{
 return [[uses,'ppf-use'],[priorities,'ppf-priority'],[ownerships,'ppf-ownership'],[parkings,'ppf-parking']].flatMap(([options,key])=>{
  const value=(options as {id:string;label:string}[]).find(item=>item.id===params.get(key as string));
  return value?[value.label]:[];
 });
}
