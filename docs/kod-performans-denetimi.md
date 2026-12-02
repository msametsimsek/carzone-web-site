# Carzone — Kod, güvenlik ve yükleme incelemesi

İnceleme: 2 Aralık 2026. İncelenen çalışma kopyası React/Vite tabanlıdır; bu inceleme sunucu sızma testi veya gerçek cihaz performans ölçümü değildir.

## Bulgular ve uygulanan değişiklikler

| Alan | Bulgu | Yapılan işlem |
| --- | --- | --- |
| İlk açılış | Ana sayfa da React.lazy ile ikinci adımda isteniyordu. | Ana sayfa başlangıç bağımlılık grafiğine alındı. Simülatörler ve diğer sayfalar ayrı parçalarda kaldı. |
| Yazı tipi | Google Fonts CSS bağlantısı ayrı bir origin üzerinden yükleniyordu. | Aynı Poppins 400/500/600/700 WOFF2 dosyaları yerelleştirildi. Türkçe karakterlerin Latin Extended aralıkları, font-display:swap ve OFL lisansı korundu. Normal Latin dosyasına preload eklendi. Sekiz font yaklaşık 54 KB, CSS/lisans ile toplam yaklaşık 61 KB. |
| Geliştirme yenilemesi | Vite ilk isteklerde modülleri dönüştürür. | Sık kullanılan main ve HomePage dosyaları için server.warmup eklendi. |
| İlk görsel | SVG içinde kullanılan hero fotoğrafı için ayrı bir öncelik ipucu yoktu. | Ana sayfa renderında React üzerinden image preload eklendi; diğer sayfalarda gereksiz global preload yapılmadı. |
| Kampanya | Kapalı veya önceden kapatılmış popup DOM'unda görsel src bulunuyordu. | Popup görseli yalnızca pencere açıldığında render ediliyor. Mevcut zamanlama ve içerik dosyası korunuyor. |
| Hata dayanıklılığı | Sayfa render/lazy chunk hatalarını yakalayan bir sınır yoktu. | Ana içerik için yeniden deneme ve ana sayfa bağlantısı bulunan Error Boundary eklendi. Ham hata/stack ziyaretçi arayüzüne yazılmıyor; hata günlükleri gizlenmiyor. |
| Bağlantı kontrolü | Yerel içerik linki kontrolü yalnızca baştaki // değerini reddediyordu. | Ters eğik çizgi, kontrol karakterleri ve farklı origin değerleri de reddediliyor. |
| Bakım | SiteLayout tek satırda ve yükleme fallback'i için özel stil eksikti. | Layout okunabilir hale getirildi; yükleme/hata görünümleri ayrı, kapsamı sınırlı bir CSS dosyasına taşındı. |

Ana sayfayı başlangıç paketine almak giriş JavaScript'ini yaklaşık 9 KB gzip büyütür; eskiden ayrı istenen ana sayfa kodunu aynı yükleme adımına taşır. Bu bir paket boyutunu azaltma iddiası değildir. Gerçek LCP/FCP/INP farkı tarayıcıda ölçülmelidir.

## Güvenlik ve konsol değerlendirmesi

- Kaynakta uygulamaya ait console.log/debugger, eval veya dangerouslySetInnerHTML kullanımı saptanmadı.
- 86 metin dosyasında taranan bilinen gizli anahtar kalıpları eşleşmedi. Bu tarama tüm olası sırların yokluğunu kanıtlamaz.
- Üretim dist çıktısında .map dosyası/sourceMappingURL, özel anahtar dosyası, .env dosyası veya yedek klasörü bulunmadı. Vite üretim source map ayarı açıkça false yapıldı.
- npm audit, hem üretim bağımlılıkları hem geliştirme dahil tüm bağımlılıklar için 0 bilinen açık raporladı. Bu yalnızca tarama tarihindeki npm veritabanı sonucudur.
- Telefon, Instagram, adres, ürün kataloğu ve kampanya içerikleri herkese açık site verileridir. Ön yüz JavaScript'i ve bu içerikler kullanıcıdan gizlenemez; VITE_ değişkenlerine gizli değer konmamalıdır.
- Formların otomatik olarak bir analiz veya API servisine veri gönderdiği bir istek kodu saptanmadı. WhatsApp bağlantılarındaki mesaj, kullanıcı ilgili bağlantıyı açtığında WhatsApp'a aktarılır.
- Tarayıcı konsolu canlı izlenemedi. React/Vite geliştirme bildirimleri, source map ve dosya yollarının localhost'ta görünmesi ile üretim sızıntısı birbirinden ayrılmalıdır. Hataları console'u kapatarak gizleyen bir değişiklik yapılmadı.
- Sunucu güvenlik başlıkları, gerçek hosting cache/compression, TLS, dış widget'lar ve yayın erişim izinleri kontrol edilmedi; kullanıcı yavaşlığı localhost'ta bildirdi.

## Doğrulama

- TypeScript + Vite üretim derlemesi başarılı.
- Mevcut 9 kontrol grubu: render, anatomy, quote, ppf, simulators, header-photo, tint-selection, commerce ve mobile-menu başarılı.
- Yeni kontrol: gerçek App rotalarıyla 26 SSR render; tek h1, görsel dosya yolları, target=_blank korumaları, popup görselinin ertelenmesi, yerel bağlantı sınırları ve üretim çıktısı kontrolü başarılı.
- Dev ve production preview için 14 HTTP yanıtı kontrol edildi: ana sayfa, alt sayfa yenileme adresleri, yerel fontlar ve hero görseli 200 döndü.
- WOFF2 imzaları ve Türkçe unicode aralıkları doğrulandı. Tam font glyph çözümlemesi çalıştırılamadı.
- Bu kontroller tarayıcı paint/LCP, konsol, dokunmatik etkileşim veya gerçek iPhone/Android testlerinin yerini tutmaz.

## Kullanıcının bilgisayarında karşılaştırma

1. Yama başarılı olunca açık dev sunucusunu Ctrl+C ile durdurun ve npm run dev ile yeniden başlatın.
2. Chrome Network bölümünde test sırasında No throttling seçili olsun. Vite geliştirmesinde normal çalışma için Disable cache kapalı olsun. Soğuk yüklemeyi ölçmek isterseniz bu seçeneği iki sürümde de aynı ayarla kullanın.
3. Üretim çıktısını ayrı değerlendirmek için npm run preview -- --host 127.0.0.1 --port 4173 çalıştırıp http://127.0.0.1:4173 adresini açın.
4. Console'da kırmızı hata, Network'te 404/500 veya sürekli pending istek varsa bunları paylaşın. HAR paylaşılacaksa kişisel bilgiler/cookie/header değerleri çıkarılmalıdır.
5. Performance kaydı ile LCP/FCP ve en uzun istek ölçülmeden yüzde veya saniye hızlanma iddiası yapılmamalıdır.

## Hiyerarşi ve sonraki bakım

routes → layouts → pages → özellik bileşenleri → merkezi data ayrımı mevcut ve korunmuştur. Ürünler/duyurular/popup verileri ayrı data.js dosyalarında kalır. Başlıca bakım borcu eski template CSS'i ile sonradan eklenen override'ların birikmesi ve birçok bileşenin tek satırda olmasıdır. Bunları bir defada silmek yerine header/footer/simülatör alanı bazında, görsel regresyon kontrolüyle birleştirmek gerekir. Bu yamada geniş CSS temizliği, bağımlılık yükseltmesi, iletişim/teklif formu değişikliği veya tasarım revizyonu yapılmadı.

Yayınlanacak klasör yalnızca dist olmalıdır; proje kökü, yedekler ve yerel ayar dosyaları yayınlanmamalıdır. Yama başarısız olursa değiştirdiği kaynakları ve önceki dist klasörünü geri yükler.

## Başvurulan resmi kaynaklar

- https://vite.dev/guide/performance
- https://vite.dev/config/server-options#server-warmup
- https://vite.dev/guide/env-and-mode
- https://web.dev/articles/optimize-lcp
- Poppins font dosyaları: Google Fonts; lisans public/fonts/OFL.txt içinde.
