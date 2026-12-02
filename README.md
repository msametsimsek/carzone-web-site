# Carzone Luxury Garage

React + TypeScript / Vite.

```sh
npm install
npm run dev
```

Kontrol: `npm run build` ve `npm run verify:render`. Üretim çıktısı `dist/`. SPA yolları sunucuda index.html dosyasına yönlendirilmelidir.

İlk özelleştirme mevcut Oberlo düzenini korur. Görseller orijinal şablondan kalan temsili araç görselleridir; işletmenin uygulama fotoğrafları değildir. Orijinal şablon atfı korunmuştur.

İşletmenin Instagram profilinde görülen hizmetler ve kısmi adres kullanıldı (30 Kasım 2026). Google kısa bağlantısı CARZONE OTO AKSESUAR kaydına yönleniyor, ancak ayrıntıları doğrulama ekranı nedeniyle okunamadı. Kaynaklar: https://www.instagram.com/carzonegaragee/ ve https://share.google/0nFblNzXbrhlmdZEM .

Telefon, WhatsApp, e-posta, kapı numarası, çalışma saatleri, fiyat, garanti, müşteri yorumu ve referans sayısı eklenmedi. Başka rehberlerdeki adres farklılıkları nedeniyle yalnızca Instagram’daki mahalle ve cadde kullanıldı. İletişim Instagram bağlantısı üzerinden; otomatik mesaj gönderimi veya sunucuya bağlı form yoktur.


## Ürün anatomisi
Ana sayfaya Motion tabanlı PPF ve multimedya ürün anatomisi eklendi. İletişim sayfasında seçilen katman ve koruma alanları görüntülenir. Mevcut header ve mobil tab bar kaynakları korunmuştur.

- Görseller ve teknik bilgiler: `src/components/product-anatomy/data.js`
- Görsel klasörü: `public/images/anatomy/`
- `image: null` olduğunda şematik SVG çalışır. Gerçek görseller şeffaf ve ortak tuval hizasında hazırlanmalıdır.
- Teknik değerler ürün teknik föyüyle doğrulanıp merkezi dosyaya girilmelidir.
- Teklif akışı mevcut Instagram iletişimine yönlendirir; otomatik mesaj göndermez.
- `npm run verify:anatomy`: iki mod, katman sayıları ve teklif bağlamı için SSR kontrolleri.
- Derleme ve mevcut 11 sayfa kontrolü geçti. Tarayıcı önizlemesi yerel bağlantıya erişemedi; gerçek tarayıcı etkileşimi, mobil taşma ve iPhone safe area kontrolleri tamamlanamadı.

Kurulum: `npm ci`, ardından `npm run dev`. Hazır üretim çıktısı `dist/` klasöründedir.


## Görsel üzerinden PPF seçimi
`VehicleMap.tsx` doğrudan araç üzerinde seçim sağlar; paket için checkbox/listeli seçim kaldırıldı. `src/components/ppf/selection.ts` seçim geçişlerini, `data.js` içindeki `coverageArtwork` görselini; src/components/ppf/config.ts ise yeni kaporta maskelerini yönetir. Yerel WebP ve kaynak bilgisi için `docs/coverage-assets.md` dosyasına bakın.

## Karar rehberi ve teklif hazırlama
Altı hizmet detayında özgün karar içerikleri ve SSS bulunur. Ana sayfada ihtiyaç yönlendirmeleri ve genel SSS vardır. Teklif sayfası hizmet, araç ve beklenti adımlarından sonra iletişim ekranında kopyalanabilir bir mesaj hazırlar. Mesaj otomatik gönderilmez. PPF alanları ve incelenen katman bağlamı korunur.

Kontrol: npm run verify:quote
İnceleme ve sonraki iş listesi: docs/becar-analiz-ve-gelistirme.md

## Bağımsız PPF Paket Seçici
Adres: /araclar/ppf-paket-secici
Üç hazır kapsam, 10 doğrudan seçilebilir bölge grubu, parlak/mat görünüm tercihi, başlangıç kapsamı rehberi ve canlı teklif özeti bulunur. Ana sayfa, menü, mobil üst alan ve hizmet sayfasından erişilir. Ana sayfadaki ürün anatomisi korunur; paket oluşturma tam aracı ayrı sayfadadır.

Seçimler URL üzerinden korunur ve teklif mesajına aktarılır. Kullanılan film serisi, garanti, fiyat veya uygulama süresi için doğrulanmamış değer gösterilmez. Kontrol: npm run verify:ppf

## Dijital stüdyo, simülatörler ve rehber
Yeni araçlara `/araclar`, rehberlere `/rehber` üzerinden ulaşabilirsiniz. Cam filmi ve renkli PPF seçimleri URL'de korunur ve teklif mesajına taşınır. Kullanım, veri dosyaları, kaynaklar ve görsel sınırlar için `docs/simulatorler-ve-rehber.md` dosyasına bakın. Ek doğrulama: `npm run verify:simulators`.

Header güncellemesi: Hizmetler ve Araçlar açılır menüleri; simülatörlerde kullanıcı tarafından sağlanan yan araç fotoğrafı. Fotoğraf ve maskeler: `src/components/simulators/vehicleArtwork.ts`. Kontrol: `npm run verify:header-photo`.
