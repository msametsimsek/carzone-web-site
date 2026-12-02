// Ürün eklemek için aşağıdaki nesnelerden birini kopyalayın. id/code benzersiz olsun.
// price:null fiyatı gizler. Gerçek fiyat örneği: price:12500. Para birimi TRY.
export const shop = { enabled:true, whatsappNumber:'905528527619' };
export const products = [
 {id:'demo-multimedia',code:'ORNEK-001',active:true,demo:true,name:'Araç Multimedya Ekranı',category:'Multimedya',description:'Araç bilgisine göre değerlendirilecek örnek multimedya ürünü.',image:'/images/home/multimedia.jpg',imageAlt:'Temsili multimedya ekranı',price:null},
 {id:'demo-ambient',code:'ORNEK-002',active:true,demo:true,name:'Ambiyans Aydınlatma Seti',category:'Aydınlatma',description:'Konsol ve kapı aydınlatması için örnek ürün kaydı. Kapsam araçla birlikte netleştirilir.',image:'/images/home/ambient.jpg',imageAlt:'Temsili ambiyans aydınlatma',price:null},
 {id:'demo-ppf',code:'ORNEK-003',active:true,demo:true,name:'PPF Koruma Uygulaması',category:'Koruma',description:'Ürün ve uygulama kapsamı görüşmede belirlenecek örnek talep.',image:'/images/home/ppf.jpg',imageAlt:'Temsili PPF uygulaması',price:null},
];
