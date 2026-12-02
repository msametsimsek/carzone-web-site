# Carzone ürünler, duyurular ve popup

## Düzenlenecek üç dosya
- src/data/products.js: shop.whatsappNumber, shop.enabled ve products dizisi.
- src/data/announcements.js: kayan yazı ve tarih aralıkları.
- src/data/popup.js: popup başlığı, metni, görseli, bağlantısı ve gösterim sıklığı.

Bunlar kaynak dosyasıdır. Güncellemeden sonra npm run build çalıştırın ve yeni dist klasörünü yayınlayın. Yönetim paneli veya veritabanı eklenmedi.

## Ürün yönetimi
Bir ürün nesnesini kopyalayıp id ve code alanlarını benzersiz yapın. active:false ürünü gizler. demo:true örnek rozetini gösterir; gerçek ürün eklerken demo:false yapın. price:null fiyatı gizler. price:12500 örneği 12.500 TL olarak biçimlenir. Sayısal fiyatı tırnaksız yazın. Para birimi TRY'dir. image alanı örneğin /images/products/ekran.jpg ise fotoğrafı public/images/products/ekran.jpg konumuna koyun. Temsili fotoğraf yerine gerçek ürün fotoğrafını girin.

Ürünler ana sayfada ilk üç aktif kayıt olarak ve /urunler sayfasında tüm aktif kayıtlar olarak görünür. Hizmetler açılır menüsüne ve alt menüye Ürünler bağlantısı eklenir; header sütun düzeni ve mobil alt menü korunur. Miktar 1–20, araç bilgisi 120, not 500 karakterdir. WhatsApp yeni sekmede açılır. Bu bir sipariş talebidir; stok tutma, ödeme, sipariş kaydı veya otomatik mesaj gönderimi yapılmaz.

## Duyurular
announcements.enabled:false şeridi kaldırır. items dizisine id,active,text,href,startsAt,endsAt alanlarıyla kayıt ekleyin. href site içi /urunler gibi bir yol olmalıdır. startsAt/endsAt null ise tarih sınırı yoktur. Tarihli örnek: 2026-12-20T09:00:00+03:00. Bitiş anında kayıt pasif olur; açık sekmeler yaklaşık 30 saniyede yenilenir. durationSeconds animasyonun süresidir. Duraklat düğmesi, hover/focus ile durma ve reduced-motion desteği vardır. Şerit header'ın üstündedir, kendisi sabit değildir.

## Popup
popup.enabled:false pencereyi kapatır. id yeni kampanyada değiştirilebilir. homeOnly:true yalnız ana sayfada gösterir. repeatHours:24 kapatıldıktan sonra yaklaşık 24 saat tekrar açmaz. delayMs:2500 2,5 saniye gecikmedir. Depolama engellenirse mevcut sayfa oturumunda bir kez gösterilir. Kapatma düğmesi ve Escape kullanılabilir. Görsel istemiyorsanız image:'' yapın. Bağlantı site içi olmalıdır. Tarihler isteğe bağlıdır. Popup'un kapanması veya ürün bağlantısına geçiş talep göndermez.

## Doğrulama
Ürün verisi, WhatsApp URL'sinin alıcısı ve kodlanmış içeriği, tarih koşulları, /urunler rotası ve render kontrolleri doğrulandı. Gerçek tarayıcıda dialog, klavye, ticker animasyonu ve fiziksel telefon testi yapılmadı. Güncel Safari/Chrome/Firefox gibi native dialog destekleyen tarayıcılar hedeflenir. Eski tarayıcıda modal açılmaz; ürün sayfası erişilebilir kalır.

## Geri alma
Kurulum sonunda yazılan yedekler/urunler-duyurular-TARIH klasöründeki ONCEKI_DOSYALAR listesi değişen mevcut dosyaları; YENI_DOSYALAR listesi yeni eklenen dosyaları belirtir. Tam geri alma için mevcut dosyaları yedeklerinden geri yükleyin ve yalnız yeni eklenenleri kaldırın. Sonra build alın. Sonradan eklediğiniz ürün içeriklerini geri almadan önce ayrıca saklayın.
