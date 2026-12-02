# Bağımsız PPF Paket Seçici

Referans: https://www.becarstudio.com/araclar/ppf-paket-secici
İnceleme: 30 Kasım 2026.
Referanstaki hazır kapsam, araçta bölge seçimi ve teklif özeti akışı örnek alındı. Kod, fotoğraf, ürün serisi, fiyat veya garanti beyanları kopyalanmadı.

## Kullanım
- /araclar/ppf-paket-secici adresinde bağımsız ve tembel yüklenen sayfa.
- Ön 3 Parça, Ön 4 Parça ve Tam Gövde hazır kapsamları.
- 10 bölge grubu: kaput, ön tampon, ön çamurluklar, tavan, kapılar, aynalar, marşpiyeller, arka çamurluklar, arka kapak ve arka tampon.
- Bölgeler araç üzerinde seçilir. Altında tıklanacak bölge listesi yoktur; özet etiketleri salt okunurdur.
- Tam kapsamdan bir bölge çıkarılabilir; diğer bölgeler korunur.
- Parlak/mat görünüm tercihi ürün stoğu veya garanti vaadi değildir.
- İsteğe bağlı dört sorulu rehber başlangıç kapsamı oluşturur; ticari bir film serisi önermez.
- Seçim ve tercihler URL'de korunur. Tarayıcı adresi kopyalanarak aynı seçim açılabilir.
- Teklif akışına kapsam, görünüm ve kullanım notları aktarılır. Önceden girilmiş araç bilgileri korunur.
- Ana sayfa, masaüstü menü, mobil üst bağlantı, PPF hizmeti ve teklif hazırlama ekranı girişleri.
- Hakkımızda bağlantısı alt menüde; beşli mobil alt menü değişmedi.

## Dosyalar
src/pages/PpfPackagePage.tsx
src/components/ppf/config.ts
src/components/ppf/selection.ts
src/components/ppf/VehicleMap.tsx
src/components/ppf/PackageAdvisor.tsx
src/components/ppf/ppf-package.css

Görsel: önceki sürümdeki ticari kullanıma açık olarak listelenen yerel WebP. Kaynak ayrıntısı docs/coverage-assets.md dosyasında.

## Kontrol
TypeScript/Vite derlemesi; 12 rota render kontrolü; ürün anatomisi ve teklif kontrolleri; yeni 10 bölge/paket/URL/öneri/teklif bağlamı testleri.
Yeni sayfanın gerçek rota kaydı React streaming SSR ile ayrıca doğrulanır.
Gerçek tarayıcı, pano, fiziksel mobil dokunma ve safe area kontrolü yapılmadı.

Sayfa istemci yönlendirmesi kullanır; üretim sunucusunda bütün SPA yolları index.html dosyasına yönlendirilmelidir.
