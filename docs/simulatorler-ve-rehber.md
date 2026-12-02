# Carzone dijital stüdyo

## Yeni sayfalar
- /araclar: araçlar merkezi; mevcut PPF paket seçici korunur.
- /araclar/cam-filmi-simulatoru: dört bağımsız cam grubu, kaynak fotoğraf karşılaştırması, ortam değişimi, tahmini toplam VLT.
- /araclar/renkli-ppf-konfigurator: yerel araç fotoğrafı, 8 görsel renk fikri, 3 yüzey, 3 ortam, orijinal/seçilen karşılaştırma kaydırıcısı.
- /araclar/cam-filmi-gecirgenlik-hesaplayici: iki yüzde üzerinden yaklaşık VLT; ters hedef hesabı, sıfır ve erişilemeyen hedef durumları.
- /rehber ve /rehber/:slug: arama/kategori filtresi ve altı özgün kullanım rehberi.
- /iletisim: mevcut mesaj hazırlayıcıya simülatör seçimleri ve görüşme hazırlığı eklendi.

## Veri ve mimari
Merkezi seçenekler ve saf hesaplama/URL okuma işlevleri: src/components/simulators/model.ts.
Rehberler: src/data/articles.ts.
Araç bileşenleri ayrı route dosyalarından lazy yüklenir. Yeni ağır bağımlılık, WebGL veya harici resim isteği yoktur. Stil sistemi mevcut Bootstrap + özel CSS yapısıyla devam eder.
Cam filmi için cam, oncam, on, arka, arkacam; renk için renk, yuzey, isik parametreleri kullanılır. Geçersiz seçimler bilinen seçeneklere düşer. URL tonu yok ise film yoktur. Fabrika camı örnek varsayımı %80'dir; gerçek ölçüm iddiası değildir.
Simülatör=cam-filmi yalnız cam-filmi hizmetine; simulator=renkli-ppf yalnız ppf hizmetine bağlam ekler. Teklif formunda hizmet değiştirilirse önceki hizmetin bağlamı taşınmaz. URL seçimleri kişisel veri içerebileceği için paylaşım öncesinde kontrol edilmelidir. Mesaj otomatik gönderilmez.

## Görsel sınırlar
Cam filmi ve renkli PPF görünümleri kullanıcı tarafından sağlanan 1600×893 yan araç fotoğrafını kullanır: public/images/simulators/car-side.webp. Fotoğraf değiştirilmeden kopyalanmıştır. Kaynak bağlantısı yerine yerel dosya kullanılır. Fotoğraf ve koordinatlar src/components/simulators/vehicleArtwork.ts içinde merkezidir; görsel değişirse maskeler de yeni fotoğrafa hizalanmalıdır. Görünür ön ve arka yan camların maskeleri ayrıdır; ön ve arka cam bu açıdan görünmediği için ayrı etiket/kontrollerle seçilir, yanlış yüzeye ton efekti uygulanmaz. Fotoğrafın camları zaten koyudur; Film yok yalnız ek koyulaştırmayı kaldırır. Gerçek filmsiz cam görünümü üretilmez. VLT hesabı ile görsel opaklık birbirinden ayrıdır. Gece, renk ve yüzey efektleri yaklaşık ön izlemedir; fiziksel optik veya 3D simülasyon değildir.

Header Hizmetler dropdown'ında mevcut altı hizmet, Araçlar dropdown'ında mevcut dört araç bulunur. Aç/kapa düğmeleri aria-expanded/aria-controls ile etiketlenir; Escape, dış tıklama ve bağlantı değişimi kapatır. Mobil hamburger ve Araçlar kısayolu aynı navigasyonu açar. Önceki sabit, yuvarlatılmış, saydam arka planlı header ve alt tab bar korunur.

## Teknik doğruluk
Hesap, birbirinden bağımsız katmanların VLT değerleri için cam * film / 100 yaklaşımıdır; spektral bağımlılık ve yansımaları modellemez. Üreticinin zaten cam üzerinde ölçtüğü birleşik VLT aynı camla tekrar çarpılmamalıdır. Teknik koşul örneği: https://llumar.com/content/dam/eastman/performance-films/llumar/documents/LL0113NAEN_ArchSolarSpecs_screen.pdf (üretici, NFRC ölçümü, 3mm cam); bu belge bayilik veya stok iddiası değildir. Mevzuat sınıflandırması/fiyat/garanti/seri eklenmedi.

## Referans araştırması
30 Kasım 2026'da BeCar'ın cam filmi simülatörü, renkli PPF, hesaplayıcı, rehber ve iletişim sayfaları incelendi. Alınan ürün fikirleri: bağımsız cam seçimleri, görünüm karşılaştırması, URL paylaşımı, sayfa bazlı araçlar ve seçimden iletişime geçiş. Rakibin görselleri, kodu, metni, ürün listesi, fiyatı ve iletişim bilgileri kullanılmadı.

## Doğrulama ve yayın
npm ci
npm run build
npm run verify:render
npm run verify:anatomy
npm run verify:quote
npm run verify:ppf
npm run verify:simulators

Testler sayısal sınırlar, geçersiz URL değerleri, teklif hizmet izolasyonu, route SSR ve rehberleri kapsar. Gerçek tarayıcı/telefon görsel veya dokunmatik testi yapılmadı. Clipboard ve yerleşim için ayrıca cihaz kontrolü gerekir. Stiller mobil tek sütun, min-width:0, güvenli alan boşlukları ve reduced-motion içerir. Yayında route yenilemeleri için sunucu SPA fallback ile index.html döndürmelidir. Telefon/WhatsApp/e-posta/çalışma saatleri teyit edilmediğinden eklenmedi.
