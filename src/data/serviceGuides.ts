export interface Question { question: string; answer: string; }
export interface ServiceGuide {
  eyebrow:string; headline:string; intro:string;
  quoteChecklist:string[];
  decisions:{title:string;text:string}[];
  faq:Question[];
}
export const serviceGuides:Record<string,ServiceGuide> = {
  ppf:{
    eyebrow:'BOYA KORUMA',headline:'Koruma planı, seçtiğiniz panellerle başlar.',
    intro:'Kaput, tampon ve çamurlukları araç üzerinde işaretleyin veya tam gövdeyi seçin. Kapsamı araç bilgilerinizle birlikte teklif talebine taşıyın.',
    quoteChecklist:['Marka, model ve üretim yılı','Korunmasını istediğiniz paneller','Varsa mevcut film, boya onarımı veya yüzey notları'],
    decisions:[{title:'Kapsamı görün',text:'Araç üzerindeki seçicide talebinize eklediğiniz bölgeleri kontrol edin.'},{title:'Ürünü netleştirin',text:'Film markası, serisi, teknik değerleri ve garanti kapsamını teklif görüşmesinde sorun.'},{title:'Araç durumunu paylaşın',text:'Mevcut film ve boya durumuna ilişkin bildiklerinizi talebinize ekleyin.'}],
    faq:[{question:'Yalnızca belirli paneller için talep oluşturabilir miyim?',answer:'Evet. Araç seçicisinde kaput, ön tampon ve ön çamurlukları ayrı ayrı işaretleyebilirsiniz. Tam Gövde seçimi diğer alanların yerine geçer.'},{question:'Film markası ve garanti süresi nedir?',answer:'Bilgiler seçilecek ürüne bağlıdır. Film markasını, seri adını, toplam kalınlığını ve yazılı garanti koşullarını teklif görüşmesinde birlikte isteyin.'}]
  },
  multimedya:{
    eyebrow:'ARAÇ İÇİ TEKNOLOJİ',headline:'Ekrandan önce, aracınızın mevcut düzeni.',
    intro:'Aracınızın modelini ve mevcut ekranını tanımlayın. İstediğiniz özellikleri ekleyerek uyumluluk görüşmesini daha anlaşılır bir taleple başlatın.',
    quoteChecklist:['Marka, model, yıl ve biliniyorsa donanım paketi','Mevcut ekran veya orta konsol fotoğrafı','Korunmasını istediğiniz kamera, direksiyon kumandası ve ses sistemi özellikleri'],
    decisions:[{title:'Mevcut sistemi tanımlayın',text:'Ekran ve konsol fotoğrafı, donanım düzeninizi anlatmanızı kolaylaştırır.'},{title:'Beklentiyi belirtin',text:'Navigasyon, telefon bağlantısı, kamera veya ses beklentinizi not edin.'},{title:'Özellikleri karşılaştırın',text:'Ekran, bellek, işlemci, bağlantı ve araç uyumu bilgilerini ürün modeli üzerinden görüşün.'}],
    faq:[{question:'Her ekran her araca uygun mu?',answer:'Ürün uyumunu yalnızca ekran boyutuyla değerlendirmeyin. Marka, model, yıl, mevcut konsol ve korunmasını istediğiniz araç özellikleriyle birlikte uyumluluk bilgisi isteyin.'},{question:'Hangi fotoğrafı paylaşmalıyım?',answer:'Mevcut ekranı ve orta konsolu birlikte gösteren bir fotoğraf hazırlayın. Direksiyon kumandası, kamera veya farklı bir ses sistemi varsa mesajınızda belirtin.'}]
  },
  ambiyans:{
    eyebrow:'İÇ MEKÂN TASARIMI',headline:'İç mekânda nasıl bir atmosfer istiyorsunuz?',
    intro:'Aydınlatmayı düşündüğünüz alanları, renk tercihinizi ve örnek görsellerinizi paylaşın. Talebinizi aracınızın iç mekânına göre tanımlayın.',
    quoteChecklist:['Marka, model ve yıl','Aydınlatma istediğiniz kapı, konsol veya ayak bölgesi','Renk, kontrol biçimi ve görünüm beklentiniz'],
    decisions:[{title:'Alanları belirleyin',text:'Kapı, konsol ve ayak bölgesi gibi istediğiniz alanları not edin.'},{title:'Görünümü tarif edin',text:'Sade bir çizgi mi, belirgin bir atmosfer mi istediğinizi örnekle anlatın.'},{title:'Kontrolü sorun',text:'Ürünün renk ve kontrol seçeneklerini teklif aşamasında netleştirin.'}],
    faq:[{question:'Örnek görsel gönderebilir miyim?',answer:'Evet. Beğendiğiniz görünümü ve aracınızın iç mekân fotoğrafını Instagram görüşmesinde paylaşabilirsiniz.'},{question:'Kontrol seçeneklerini nasıl öğrenebilirim?',answer:'Talebinizde renk ve kontrol beklentinizi belirtin. Ürün seçeneklerinin ve araç uyumunun görüşmede doğrulanmasını isteyin.'}]
  },
  'cam-filmi':{
    eyebrow:'CAM FİLMİ',headline:'Camlarınızı ve beklentinizi birlikte tanımlayın.',
    intro:'Hangi camlar için uygulama düşündüğünüzü, mevcut film durumunu ve görünüm beklentinizi paylaşarak seçenekler hakkında bilgi alın.',
    quoteChecklist:['Marka, model ve yıl','Uygulama düşündüğünüz camlar','Varsa mevcut film ve görünüm tercihiniz'],
    decisions:[{title:'Camları belirtin',text:'Talebin hangi camları kapsadığını açıkça yazın.'},{title:'Ürün bilgisini isteyin',text:'Film markası, seri adı ve teknik föy bilgilerini birlikte değerlendirin.'},{title:'Uygunluğu netleştirin',text:'Görünüm tercihinizle birlikte aracınız ve uygulama için geçerli koşulları görüşün.'}],
    faq:[{question:'Mevcut filmi belirtmeli miyim?',answer:'Evet. Aracınızda film varsa ve değişim düşünüyorsanız bunu talebinize ekleyin.'},{question:'Görseldeki ton ürün seçimi yerine geçer mi?',answer:'Hayır. Görsel örnek, ürünün teknik özelliklerini veya aracınıza uygunluğunu tek başına belirlemez. Ürün ve uygulama bilgilerini ayrıca isteyin.'}]
  },
  facelift:{
    eyebrow:'DIŞ GÖRÜNÜM YENİLEME',headline:'Hedef görünümü, mevcut araçla birlikte değerlendirin.',
    intro:'Aracınızın mevcut hâlini ve istediğiniz görünümü aynı talepte paylaşın. Parça kapsamını ve uyumluluk sorularını baştan tanımlayın.',
    quoteChecklist:['Marka, model, yıl ve mevcut donanım','Ön ve arka görünüm fotoğrafları','Hedef görünüm veya referans görseli'],
    decisions:[{title:'Mevcut hâli gösterin',text:'Aracın ön ve arka fotoğraflarını hazırlayın.'},{title:'Hedefi netleştirin',text:'Beğendiğiniz görünümü veya değiştirmek istediğiniz parçaları belirtin.'},{title:'Kapsamı sorun',text:'Parça, boya, montaj ve mevcut donanımların teklifte nasıl ele alındığını netleştirin.'}],
    faq:[{question:'Tek fotoğrafla kesin kapsam belirlenebilir mi?',answer:'Fotoğraf görüşmeyi başlatır. Kesin kapsamı aracın yılı, donanımı ve istenen değişikliklerle birlikte netleştirin.'},{question:'Hangi donanımları belirtmeliyim?',answer:'Sensör, kamera veya far düzeni gibi değişiklikten etkilenebileceğini düşündüğünüz mevcut donanımları belirtin.'}]
  },
  'paket-donusumu':{
    eyebrow:'ARACINIZA ÖZEL DÖNÜŞÜM',headline:'Mevcut paketinizden hedef görünüme.',
    intro:'Aracınızın mevcut donanımını ve istediğiniz dönüşümü tarif edin. Hangi parçaların değerlendirileceğini örnek görsellerle birlikte görüşün.',
    quoteChecklist:['Marka, model, yıl ve mevcut paket','Değişmesini istediğiniz parçalar','Hedef paket veya referans görseller'],
    decisions:[{title:'Başlangıcı tanımlayın',text:'Mevcut paketi biliyorsanız yazın; bilmiyorsanız fotoğrafla anlatın.'},{title:'Hedef parçaları belirtin',text:'Tampon, panjur veya diğer görünüm parçaları için beklentinizi netleştirin.'},{title:'Teklifi kalemlerle değerlendirin',text:'Parça ve uygulama kapsamının araç uyumuyla birlikte açıklanmasını isteyin.'}],
    faq:[{question:'Paket adını bilmiyorsam talep oluşturabilir miyim?',answer:'Evet. Marka, model ve yılı yazıp mevcut araç fotoğrafınızı Instagram görüşmesinde paylaşabilirsiniz.'},{question:'Referans görseli nasıl kullanmalıyım?',answer:'Özellikle hangi parçaları veya görünümü beğendiğinizi belirtin. Aynı görünümün aracınıza uygulanabilirliğini ayrıca görüşün.'}]
  }
};
export const generalQuestions:Question[]=[
 {question:'Teklif hazırlamak için hangi bilgiler gerekiyor?',answer:'İlgilendiğiniz hizmet, aracınızın marka, model ve yılı yeterli bir başlangıçtır. Not ve mevcut donanım bilgilerini de talebinize ekleyebilirsiniz.'},
 {question:'PPF koruma alanlarını nasıl seçebilirim?',answer:'PPF Paket Seçicide hazır bir kapsam seçebilir veya araç üzerindeki boyalı alanlara dokunabilirsiniz. Tam Gövdeyi seçtikten sonra istediğiniz bölgeyi ayrıca kaldırabilirsiniz.'},
 {question:'Hazırladığım talep otomatik gönderiliyor mu?',answer:'Hayır. Önce teklif mesajınızı görürsünüz. Gönder düğmesi WhatsApp sohbetini açar; son gönderimi WhatsApp içinde siz onaylarsınız.'},
 {question:'Neden sabit bir fiyat gösterilmiyor?',answer:'Teklifin araç, kapsam ve seçilecek ürün üzerinden değerlendirilmesi gerekiyor. Talebinizi hazırlayıp kapsam, ürün ve fiyat bilgisini birlikte isteyebilirsiniz.'},
 {question:'Uygulama süresini nereden öğrenebilirim?',answer:'Mesajınızda uygun olduğunuz zamanı belirtip seçtiğiniz hizmetin süre ve randevu bilgisini görüşebilirsiniz.'},
 {question:'Araç fotoğraflarımı nereden paylaşabilirim?',answer:'Fotoğrafları WhatsApp veya Instagram görüşmesinde paylaşabilirsiniz. Teklif hazırlama alanına dosya yüklenmez.'}
];
