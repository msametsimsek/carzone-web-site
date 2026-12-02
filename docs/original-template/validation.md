# Doğrulama — 29 Kasım 2026

## Başarılı kontroller

- npm install başarılı; tam sürümler manifest ve lockfile içinde.
- npm run build başarılı: TypeScript strict + Vite üretim derlemesi.
- npm run verify:render: 13 rota/sorgu varyasyonu, tek h1, boş arama, featured filtre sonucu, olmayan model ve asset kontrolleri geçti. Ayrıntılar render-checks.json.
- Üretim preview üzerinde Chromium/Playwright ile 390, 768 ve 1440 piksel genişliklerinde toplam 30 sayfa kontrolü geçti. Yatay taşma bulunmadı. Her görünümde tek h1 kontrol edildi.
- Ana sayfa, hakkımızda, model listesi, iki farklı model detayı, fiyatlar, featured, iletişim, genel 404 ve model 404 kontrol edildi.
- 10 etkileşim grubu geçti: mobil menü, model araması, boş durum ve sıfırlama, featured filtreleme, fiyat sıralaması, ana sayfa araması, detay bağlantısı/yenileme, iletişimde araç seçimi, form doğrulaması/gönderilmedi mesajı, eski URL yönlendirmeleri.
- Test boyunca pageerror ve yerel HTTP 400+ yanıtı kaydedilmedi. Ham sonuçlar browser-checks.json.
- Kaynak dosyalarda eski HTML uygulama sayfaları, iframe, HTML enjeksiyonu, eski API anahtarı ve CSS @import zinciri olmadığı doğrulandı.
- Vite çıktısında tek HTML giriş kabuğu bulunuyor. CSS asset referansları çözümleniyor.

İlk tarayıcı turunda detay ve iletişim sayfalarının mobil Bootstrap gutter taşması bulundu. Mobil g-5 satır yatay gutter'ı düzeltildi; yeniden yapılan 30 sayfa + etkileşim kontrolü hatasız tamamlandı.

## Koşullar ve sınırlar

Tarayıcı kontrolleri üretim preview üzerinde headless Chromium ile yapıldı. Google Fonts isteği test sırasında boş CSS ile karşılandı; ölçümler sistem fontu fallback'iyle. Gerçek cihaz/Safari, harici Google Fonts ve gerçek yayın sunucusu doğrulanmadı. Tarayıcı geri/ileri davranışı için ayrı otomatik senaryo çalıştırılmadı. Lighthouse puanı ölçülmedi. Form için gerçek gönderim servisi yok; harici servis testi yapılmadı. URL bazlı HTTP 404/SSR/SSG sağlanmaz.

Görseller orijinal çözünürlüklerinde kayıpsız WebP'ye çevrildi. Boyut toplamı %33.9 azaldı; kullanıcıya özgü görsel içerik eklenmedi.
