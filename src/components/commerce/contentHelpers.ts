import type {Period,Product} from '../../data/contentTypes';
export function inPeriod(period:Period,now=Date.now()):boolean {
 const start=period.startsAt?Date.parse(period.startsAt):null;
 const end=period.endsAt?Date.parse(period.endsAt):null;
 return (start===null||(Number.isFinite(start)&&now>=start))&&(end===null||(Number.isFinite(end)&&now<end));
}
export function localLink(path:string):string {
 const fallback='/urunler';
 if(!path.startsWith('/')||path.startsWith('//')||/[\\\u0000-\u0020\u007f]/.test(path))return fallback;
 try {
  const target=new URL(path,'https://carzone.invalid');
  return target.origin==='https://carzone.invalid'?path:fallback;
 }catch{return fallback;}
}
export function orderLink(phone:string,p:Product,quantity:number,vehicle:string,note:string):string {
 if(!/^\d{10,15}$/.test(phone))return '';
 const count=Math.max(1,Math.min(20,Math.trunc(quantity)||1));
 const message=['Merhaba Carzone,',p.name+' için sipariş talebi oluşturmak istiyorum.','Ürün kodu: '+p.code,'Adet / talep sayısı: '+count,p.demo?'Örnek kaydı inceledim; gerçek ürün seçeneklerini teyit etmek istiyorum.':null,vehicle.trim()?'Araç: '+vehicle.trim().slice(0,120):null,note.trim()?'Not: '+note.trim().slice(0,500):null,'Araç uyumluluğu, stok, toplam fiyat, teslimat ve varsa uygulama koşullarını paylaşabilir misiniz?'].filter(Boolean).join('\n\n');
 return 'https://wa.me/'+phone+'?text='+encodeURIComponent(message);
}
