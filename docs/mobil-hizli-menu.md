# Mobil Hızlı Menü
Telefon genişliklerinde (767px ve altı) üstte logo ortalanır; Araçlar ve hamburger gizlenir. Duyuru şeridi korunur. Alt menü: Ana Sayfa, Ürünler, Hızlı Menü, Teklif Al, İletişim.

Hızlı Menü alttan açılan native dialog kullanır. Araçlar toolLinks listesinden, hizmetler services listesinden, diğer sayfalar navigation listesinden ve Hakkımızda/Rehber bağlantılarından gelir. WhatsApp numarası products.js içindeki shop.whatsappNumber alanından alınır. Kullanıcı tıklamadıkça sohbet açılmaz.

Kapatma düğmesi, Escape ve panel dışına dokunma desteklenir. İçerik kendi içinde kayar. Alt safe-area boşlukları vardır. Geniş ekran boyutuna geçildiğinde açık panel kapatılır. Desteklenmeyen eski tarayıcıda Araçlar sayfasına yönlendirme yapılır.

Yalnız MobileTabBar.tsx yenilenir, main.tsx dosyasına en sona CSS importu eklenir ve mobile-navigation.css oluşturulur. Header'ın masaüstü koduna, kayan yazıya veya ürün verilerine dokunulmaz.

Derleme, beş mobil kontrolün SSR çıktısı ve tüm sayfa/hizmet/araç bağlantıları kontrol edildi. Gerçek tarayıcıda modal odak, dokunma, safe-area ve yön değiştirme testi yapılmadı.

Geri alma: kurulumun yazdığı yedek klasöründeki MobileTabBar.tsx ve main.tsx dosyalarını kendi konumlarına geri yükleyin, src/styles/mobile-navigation.css dosyasını kaldırın ve build alın. Sonradan yaptığınız değişiklikleri geri almadan önce ayrıca saklayın.
