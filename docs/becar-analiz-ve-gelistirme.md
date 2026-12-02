# BeCar Studio karşılaştırması ve Carzone geliştirme planı

İnceleme: 30 Kasım 2026. Kapsam: web üzerinden görülen içerik, bilgi mimarisi ve kullanıcı akışlarının mevcut Carzone kaynak koduyla karşılaştırılması. BeCar'ın ticari beyanları bağımsız olarak doğrulanmadı. Lighthouse, gerçek telefon veya canlı tıklama testi yapılmadı.

## Referansta gözlenen yapı

- Ana sayfa: hizmetler, etkileşimli araçlar, stüdyo görselleri, süreç, sosyal kanıt ve iletişim birbirine bağlanıyor. Hizmet ve bilgi sayfalarına birden çok giriş sunuluyor.
- PPF hizmet sayfası: kapsam, ürün serileri, süre, fiyat tablosu ve sorular ayrı bölümler hâlinde sunuluyor.
- Paket seçici: araç bölgeleri ve ürün seçimi teklif kanalına bağlanıyor. Ancak aynı sayfada fiyatlar hem 2026 liste fiyatı hem işletme onayı bekleyen yer tutucu olarak tanımlanmış. Bu, kullanıcı açısından tutarsızlık oluşturuyor.
- İletişim: araç ve hizmet bilgileriyle kullanıcı tarafından gönderilecek bir WhatsApp mesajı hazırlıyor.
- SSS: sık karar soruları ayrı sayfada toplanıyor.

Bunlar arayüzde gözlenen özelliklerdir; dönüşüm oranı, arama sırası veya iş başarısı hakkında ölçülmüş sonuç değildir. Referansın metinleri, kodu, fotoğrafları, fiyatları, yorum puanı ve bayi beyanları Carzone'a aktarılmadı.

## Carzone için fark ve öncelikler

| Alan | Bu turdan önce | Öncelik / işlem |
|---|---|---|
| Hizmet derinliği | Altı hizmetin detayında çoğunlukla kısa açıklama vardı | P0: her hizmet için özgün karar rehberi, teklif öncesi bilgiler ve iki soru eklendi |
| Teklif | İletişim sayfasına yönlendiren kısa bir metindi | P0: hizmet → araç → beklenti şeklinde üç adımlı hazırlama eklendi |
| PPF'den talebe geçiş | Seçilen alanlar iletişim özetinde görünüyordu | P0: alan ve katman bağlamı teklif hazırlama ekranına, ardından mesaj önizlemesine taşındı |
| Kullanıcı mesajı | Kullanıcıdan metni kendisinin yazması bekleniyordu | P0: araç + kapsam + not ile hazır metin, kopyalama ve Instagram bağlantısı eklendi |
| Ana sayfa yönlendirmesi | Hizmet kartları ve anatomiden sonra genel CTA vardı | P0: iki ihtiyaç yönlendirmesi, altı hizmet bağlantısı, üç adımlı rehber ve altı SSS eklendi |
| İnteraktif araçların bulunması | Esas olarak ana sayfada bulunuyordu | P0: PPF ve multimedya detaylarına da araçlar bağlandı |
| Gerçek uygulama kanıtı | Temsili görseller ve üç Instagram bağlantısı | P1: müşterinin kendi uygulama fotoğrafı/video dosyalarıyla filtreli galeri ve izinli vaka anlatımları |
| Ürün/garanti bilgisi | Doğrulanmış teknik ürün listesi yok | P1: film ve cihaz model/seri föyleri, koşullar ve varsa belgelenmiş yetki |
| Hızlı iletişim | Instagram ve Google konum bağlantısı | P1: doğrulanmış işletme telefonu/WhatsApp, çalışma saatleri ve tam adres |
| Rehber içerikleri | Kalıcı konu rehberleri yok | P2: müşterinin ürünleri ve sık soruları üzerinden kaynaklı içerik |
| SEO altyapısı | SPA, sayfa başlığı/açıklaması mevcut | P2: alan adı doğrulandıktan sonra canonical, sitemap ve uygun ön render/SSG değerlendirmesi |
| Performans | Kod bölme mevcut, şablon CSS ve görselleri hâlâ geniş | P2: kullanılmayan stiller, görsel varyantları ve bölümün görünürlükle yüklenmesi |
| Cam filmi/renk aracı | PPF ve ürün anatomisi var | P2: gerçek ürün seçenekleri ve uygun görsel sağlanınca yeni simülatörler |

## Bu turda uygulananlar

1. Ana sayfaya hizmet odaklı karar alanları ve genel SSS eklendi.
2. Altı hizmetin tamamına özgün başlık, hazırlık listesi, karar noktaları ve hizmet soruları eklendi.
3. PPF ve multimedya araçları ilgili detay sayfalarında da açılıyor.
4. Teklif hazırlama üç adıma ayrıldı; araç alanları doğrulanıyor.
5. Seçilen PPF alanları ve katman bilgisi mesaj önizlemesinde korunuyor.
6. İletişimde metin kopyalama var. Pano erişimi yoksa metin seçiliyor ve manuel kopyalama yönlendirmesi gösteriliyor.
7. Hizmet değişince diğer hizmete ait PPF/katman bilgilerinin mesaja karışması engelleniyor.
8. Menü, mobil tab bar ve araç üzerinden koruma seçimi korunuyor.

Mesaj otomatik gönderilmez. Sunucuya bağlı form, CRM, randevu kaydı veya WhatsApp bağlantısı eklenmedi. Taslak bilgileri iletişim ekranına URL parametreleriyle taşınır; bu alanlara hassas bilgi yazılmamalıdır. Kullanıcının kendi yazacağı not haricinde kişisel iletişim bilgisi istenmez.

## Bir sonraki tur için müşteriden gerekenler

- İşletmenin kendi çektiği 8–12 uygulama fotoğrafı; mümkünse hizmet, araç ve uygulama kapsamı notları.
- Doğrulanmış telefon/WhatsApp, tam adres ve çalışma saatleri.
- Kullanılan PPF/cam filmi marka-serileri ve multimedya cihaz modellerinin teknik föyleri.
- Varsa yetkili bayi belgeleri, garanti koşulları ve kullanımı onaylanmış müşteri yorumları.
- Liste fiyatı yayımlanacaksa kapsam, tarih ve işletmenin onayladığı fiyatlar.

Bunlar olmadan referanstaki marka yetkisi, fiyat veya garanti iddialarını kendi sitemizde kullanmak doğru olmaz. Carzone'un multimedya, ambiyans ve dönüşüm hizmetleri kendi farklılaşma alanı olarak işlenmeli.

## Doğrulama

- TypeScript + Vite üretim derlemesi.
- Mevcut route render kontrolleri.
- PPF/multimedya katman ve koruma seçimi testleri.
- Yeni teklif testleri: araç yılı, boş alan, PPF kapsamı, tam gövde normalizasyonu, hizmetler arası bilgi ayrımı, mesaj çıktısı, HTML metin kaçışı ve altı hizmetin render edilmesi.
- Gerçek tarayıcıda pano, mobil dokunma, ekran taşması ve safe area kontrolü bu turda yapılmadı.

## İncelenen bağlantılar

- https://www.becarstudio.com/
- https://www.becarstudio.com/hizmetler/ppf-kaplama
- https://www.becarstudio.com/araclar/ppf-paket-secici
- https://www.becarstudio.com/iletisim
- https://www.becarstudio.com/sss
