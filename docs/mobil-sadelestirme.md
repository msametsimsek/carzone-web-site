# Carzone — Mobil arayüz sadeleştirmesi

3 Aralık 2026. Başlangıç: GitHub main, 4813912.

## Ekran görüntülerinde görülen sorunlar

- iPhone, dekoratif çapraz ok karakterlerini renkli emoji olarak gösteriyordu.
- Header, büyük başlık, tekrarlayan alt başlıklar, iki aksiyon ve kalın alt menü birlikte ilk ekranı dolduruyordu.
- Ana sayfa katalog kartlarında adet, araç bilgisi, not ve sipariş işlemleri ürün keşfiyle aynı anda görünüyordu.
- Hızlı menüde bütün kategoriler uzun bir kart yığını şeklindeydi; başlık ve yakın kapatma odağı da gereğinden çok öne çıkıyordu.

## Uygulanan düzen

- Platformdan bağımsız, dekoratif ve erişilebilirlik ağacından gizlenmiş ortak SVG yön ikonu kullanıldı. Yalnızca ikon görünümleri değişti; mevcut link hedefleri korundu.
- Mobil header ve logonun boyutu azaltıldı. Alt menü aynı beş hedefi koruyor: Ana Sayfa, Ürünler, Menü, Teklif, İletişim. Büyük turuncu merkez kutusu kaldırıldı; yalnız aktif sekme ince vurgu alıyor.
- Menü: Hizmetler / Araçlar / Diğer sekmeleri. Bir seferde tek panel gösteriliyor; klavyede yön tuşları, Home ve End destekleniyor. Native dialog, Escape, kapatma, odak dönüşü, diğer modal ile çakışma kontrolü ve arka plan scroll kilidi korunuyor.
- Hero: mobilde daha kısa başlık ölçeği, sakin sekmeler, tek ana aksiyon. DOM sırası başlık/metin → ön izleme → aksiyon. Masaüstünde iki sütun, CSS grid alanlarıyla sürdürülüyor.
- Ana sayfada tekrarlanan hizmet çipleri ve marka tanıtımı mobilde gizlendi. Hizmet listesi daha kısa görselli satırlara, ürünler kısa ön izlemelere dönüştü. Hakkımızda sayfası ve diğer tüm hizmetler menüden erişilebilir.
- Ürünler sayfasında sipariş alanları mobilde Sipariş seçenekleri düğmesiyle açılıyor. Adet, araç/not alanları ve WhatsApp yeni sekme gönderimi korunuyor. Masaüstünde sipariş alanları görünür kalıyor.
- Başlıkların eski dekoratif alt çizgileri ve büyük gölgeleri mobilde azaltıldı. Form alanlarında 16 px yazı ölçeği korundu; temel kontrollerde 44 px ve üzeri dokunma yüksekliği hedeflendi.
- Tarayıcı theme-color değeri turuncudan nötr açık tona alındı. Safe-area, kısa ekranlarda panel içi kaydırma ve reduced-motion davranışı korundu.
- Gönderim mekanizmasıyla uyuşmayan eski kopyala/Instagram açıklamaları mevcut WhatsApp akışına göre düzeltildi. Gerçek mesaj gönderme davranışı, telefon numarası ve form veri mantığı değiştirilmedi.
- Önceki Pages değişikliği sonrasında eski kalan testlerde alt dizin asset yolları, relatif font yolları ve düzenlenebilir WhatsApp formu beklentileri düzeltildi; doğrulamalar kaldırılmadı.

## Değişmeyenler

Ürün/duyuru/popup veri dosyaları, şirket iletişim verileri, Google harita embed'i, simülatör algoritmaları ve seçili alan/ton/renk aktarımı, Pages yayın yöntemi ve özel domain desteği korunur; mevcut workflow'a mobil yapı ve teklif doğrulamaları eklenmiştir. Yeni çalışma zamanı paketi, izleme kodu veya üçüncü taraf widget eklenmedi. Kampanya popup'ının açılma kuralı değiştirilmedi.

## Doğrulama ve sınırlar

- TypeScript + Vite üretim derlemesi ve Pages alt dizin kontrolü başarılı.
- Pages için 32 statik rota giriş dosyası ve 404 kabuğu üretildi.
- Mevcut sekiz test grubu geçti: render, anatomy, quote, ppf, simulators, header-photo, tint-selection, loading-security. Loading-security kontrolü 26 tam rota SSR çıktısını kapsar.
- Yeni verify-mobile-clean kontrolü: beş navigasyon öğesi, üç menü sekmesi/tek aktif panel, hizmet/araç linkleri, kısa ana sayfa ürünleri, tam katalog alanları, hero okuma sırası ve SVG ikonları doğrular.
- İzole JSDOM testinde menü açma, sekme klavye geçişi, kapatma/odak dönüşü, body overflow geri yükleme, geniş ekran değişimi, açık modal çakışması, navigasyonda kapanma ve ürün sipariş seçimi/adet-WhatsApp kodlaması doğrulandı. Dialog ve matchMedia bu testte taklit edilmiştir; gerçek Safari testi değildir. Bu test için kullanılan araçlar proje bağımlılıklarına eklenmedi.
- Canlı mevcut site tarayıcıda incelendi. Yerel değişikliklerin ön izlemesi bulut tarayıcıdan açılamadı. Bu nedenle yeni düzen için gerçek tarayıcıda taşma, piksel konumu ve iPhone Safari ekran görüntüsü doğrulaması yapıldığı iddia edilmez.
- Son kontrol: 320/375/390/414 px portre, landscape, açık menü içinde scroll, ürün alanları ve PPF sürükleme gerçek tarayıcıda denenmelidir. Mobil menü, formlar ve masaüstü görünümü yayından sonra gözle kontrol edilmelidir.

## Kaynaklar ve kararların dayanağı

- https://www.nngroup.com/articles/progressive-disclosure/ — ikincil seçenekleri ihtiyaç halinde gösterme.
- https://developer.apple.com/design/human-interface-guidelines/tab-bars.md — az sayıda, etiketli ve dengeli ana bölüm.
- https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html — asgari hedef 24×24 CSS px; bu projede önemli kontroller için daha geniş 44 px dokunma yüksekliği hedeflendi. Bu, tüm WCAG kriterlerinin karşılandığı iddiası değildir.
- https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html — reduced-motion ve gereksiz hareketi sınırlama.
