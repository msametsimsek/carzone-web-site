// enabled:false şeridi gizler. Bağlantılar site içi / ile başlamalıdır.
// Tarihler isteğe bağlı: '2026-12-20T09:00:00+03:00'; null tarih sınırı koymaz.
export const announcements = {
 enabled:true, durationSeconds:40,
 items:[
  {id:'urunler',active:true,text:'Ürün seçeneklerini keşfedin · WhatsApp üzerinden sipariş talebi oluşturun',href:'/urunler',startsAt:null,endsAt:null},
  {id:'ppf',active:true,text:'Koruma planınızı araç üzerinde oluşturun · PPF paket seçici',href:'/araclar/ppf-paket-secici',startsAt:null,endsAt:null},
 ],
};
