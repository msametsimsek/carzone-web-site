# Oberlo teknik inceleme

Kaynak: oberlo.zip içindeki oberlo/index.html; arşiv değiştirilmedi. Tek HTML dosyası; paket yöneticisi, React, TypeScript ve build sistemi yok.

| Kaynak teknoloji | Kanıt | Dönüşüm |
|---|---|---|
| Bootstrap 4.1.0 | css/bootstrap.css başlığı | Bootstrap 5.3.9 CSS; JavaScript eklenmedi |
| jQuery | js/jquery.min.js içinde 3.3.1 başlığı ve 3.3.0 kütüphane başlığı; ayrıca jquery-3.0.0.min.js yükleniyor | Tamamen kaldırıldı; dosya adı tek başına sürüm kanıtı sayılmadı |
| jQuery Migrate | jquery-3.0.0.min.js içeriği migrate API'si kullanıyor | Kaldırıldı |
| Custom Scrollbar | jquery.mCustomScrollbar.concat.min.js: 3.1.5; mousewheel: 3.1.13 | Native tarayıcı kaydırması |
| Popper, Bootstrap JS | index.html script listesi | React menü yönetimi; ikisi de yüklenmiyor |
| Font Awesome | HTML'de CDN 4.0.3 ve 4.7.0 iki kez yükleniyor | Küçük yerel SVG ikon bileşenleri |
| Google Fonts | Poppins 400/500/600/700 | Korundu; sistem font fallback mevcut |
| Slick, Swiper, Fancybox, Meanmenu, NiceSelect, validator | custom.js çağrıları / CSS importları | Kullanılmayan entegrasyonlar kaldırıldı |

## Kaynaktaki sorunlar

- Menü hedefleri boş, içerik aksiyonları # bağlantısı.
- style.css içinde bulunmayan swiper.min.css ve yanlış css/font-awesome.min.css yolu var.
- responsive.css içinde 768–991 medya sorgusu kapanmadan sonraki medya sorguları başlıyor; mobil kuralları güvenilir değil.
- Aynı kahraman slaytı üç kez tekrarlanmış; gerçek içerik farkı yok.
- HTML lang yok; meta viewport üç kez tanımlı ve zoom engelleyen maximum-scale kullanılmış.
- Çok sayıda h1; görsellerde alt ve boyut eksik.
- Form alanları açık label, uygun email/tel tipleri ve gerçek gönderim servisi içermiyor. Gönder düğmesi anchor.
- Map butonu mevcut olmayan .contact_heading elemanına erişiyor. Haritada örnek Eiffel Tower konumu ve gömülü API anahtarı var. Yeni projeye taşınmadı.
- Menüde Blog yazsa da ilgili içerik araç görselleri ve örnek fiyatlar. Gerçek makale yok.
- Favicon hedefi images/fevicon.png arşivde yok.
- custom.js içinde yüklü olmayan eklenti metotlarına çağrılar var; çalışma zamanı hata riski taşıyor.
- Boş sosyal bağlantılar ve doğrulanmamış örnek istatistikler var.

## Sonuç

Aktif kod tamamen TSX bileşenlerine taşındı. Eski HTML/JS/PHP uygulaması, @import eklenti zinciri ve harici ikon CDN'leri taşınmadı. Tema #fc9d22 vurgusu, arka planı, Poppins fontu, orijinal araç görselleri ve model kartları korundu. Bootstrap 5 geçişinde navbar ve etkileşimler React ile yeniden kuruldu; bozuk responsive CSS yerine ayrı kurallar yazıldı. Görseller kayıpsız WebP'ye dönüştürüldü: toplam 4,094,661 → 2,707,986 bayt (%33.9 küçülme).

Kaynakta lisans metni bulunamadı. Footer'daki Free Html Templates atfı korundu. Ticari kullanım yetkisi bu dosyalardan doğrulanamaz. Yeni kod için kaynak şablonun lisansını değiştiren bir iddia eklenmedi.
