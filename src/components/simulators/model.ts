export const windows = [{id:'oncam',label:'Ön cam',path:'M315 149 Q358 117 406 121 L431 159 L326 163Z'},{id:'on',label:'Ön yan camlar',path:'M330 173 L437 169 L459 240 L326 240Z'},{id:'arka',label:'Arka yan camlar',path:'M468 170 L557 174 L614 240 L478 240Z'},{id:'arkacam',label:'Arka cam',path:'M571 153 L627 181 L648 225 L626 229Z'}] as const;
export type WindowId=typeof windows[number]['id'];
export const tones=['yok','v80','v50','v35','v20','v15','v5'] as const;
export type Tone='yok' | `v${number}`;
export function validTone(raw:string|null):raw is Tone {return raw==='yok'||(raw!==null&&/^v(?:[1-9]|[1-9][0-9]|100)$/.test(raw));}
export const toneLabel=(tone:Tone)=>tone==='yok'?'Film yok':'%'+tone.slice(1)+' VLT';
export const colors=[{id:'original',name:'Orijinal gri',hex:'#62646b'},{id:'graphite',name:'Grafit gri',hex:'#626970'},{id:'pearl',name:'İnci beyazı',hex:'#e5e1d6'},{id:'black',name:'Derin siyah',hex:'#20242b'},{id:'blue',name:'Okyanus mavisi',hex:'#18619e'},{id:'green',name:'Orman yeşili',hex:'#22634c'},{id:'orange',name:'Bakır turuncu',hex:'#d07731'},{id:'purple',name:'Gece moru',hex:'#63477e'}] as const;
export const surfaces=[{id:'gloss',name:'Parlak'},{id:'satin',name:'Saten'},{id:'matte',name:'Mat'}] as const;
export const lighting=[{id:'studio',name:'Stüdyo'},{id:'day',name:'Gündüz'},{id:'night',name:'Gece'}] as const;
export function validPercent(raw:string|null):boolean {return raw!==null&&raw.trim()!==''&&Number.isFinite(Number(raw))&&Number(raw)>=0&&Number(raw)<=100;}
export function percent(raw:string|null,fallback:number):number { if(raw===null||raw.trim()==='')return fallback;const n=Number(raw);return Number.isFinite(n)&&n>=0&&n<=100?n:fallback; }
export function transmission(glass:number,film:number):number {return glass*film/100;}
export function requiredFilm(glass:number,target:number):number|null {return glass===0?(target===0?100:null):target/glass*100;}
export const format=(n:number)=>new Intl.NumberFormat('tr-TR',{maximumFractionDigits:1}).format(n);
export function readTint(p:URLSearchParams){return {glass:percent(p.get('cam'),80),tones:Object.fromEntries(windows.map(w=>[w.id,validTone(p.get(w.id))?p.get(w.id):'yok'])) as Record<WindowId,Tone>};}
export function readColor(p:URLSearchParams){return {color:colors.find(c=>c.id===p.get('renk'))??colors[0],surface:surfaces.find(s=>s.id===p.get('yuzey'))??surfaces[0],light:lighting.find(l=>l.id===p.get('isik'))??lighting[0]};}
export function simulatorDetails(p:URLSearchParams,service:string):string[]{
 if(service==='cam-filmi'&&p.get('simulator')==='cam-filmi'){const s=readTint(p);return ['Cam filmi görsel tercihi (ürün seçimi değildir)', 'Fabrika camı varsayımı: %'+format(s.glass),...windows.map(w=>w.label+': '+toneLabel(s.tones[w.id])+' · tahmini toplam %'+format(transmission(s.glass,s.tones[w.id]==='yok'?100:Number(s.tones[w.id].slice(1)))) )];}
 if(service==='ppf'&&p.get('simulator')==='renkli-ppf'){const s=readColor(p);return ['Renkli PPF görsel tercihi: '+s.color.name+' / '+s.surface.name+' (numune ve bulunabilirlik teyidi bekleniyor)'];}
 return [];
}
export const toolLinks=[{to:'/araclar/ppf-paket-secici',title:'PPF paket seçici',text:'Araç üzerindeki kaplama alanlarına dokunarak kapsam oluşturun.',tag:'01 / KORUMA'},{to:'/araclar/cam-filmi-simulatoru',title:'Cam filmi stüdyosu',text:'Dört cam grubunu ayrı ayrı seçin, tonları karşılaştırın.',tag:'02 / CAM FİLMİ'},{to:'/araclar/renkli-ppf-konfigurator',title:'Renkli PPF stüdyosu',text:'Renk, yüzey ve ışık tercihinizi birlikte inceleyin.',tag:'03 / RENK'},{to:'/araclar/cam-filmi-gecirgenlik-hesaplayici',title:'Geçirgenlik hesaplayıcı',text:'Cam ve film değerlerinden yaklaşık toplam VLT hesaplayın.',tag:'04 / HESAPLAMA'}];
