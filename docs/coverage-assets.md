# Araç görseli ve interaktif PPF alanı

Kaynak sayfa: https://purepng.com/photo/5568/transportation-cars-car-top-view
Görsel: https://purepng.com/public/uploads/large/purepng.com-car-top-viewcarscar-top-view-961524670079fkdn8.png
Başlık: Car Top View. Yayınlayan: datsvs; yayın tarihi 25 Nisan 2018.
Kaynak sayfa ticari kullanıma açık, atıf gerektirmeyen CC0 görsel olarak listeliyor. İnceleme: 30 Kasım 2026.

Orijinal şeffaf PNG: 1688×891 piksel. Projede 1280×676 WebP, yaklaşık 92 KB. Araç üreticisiyle iş ortaklığı veya belirli bir model için kesim şablonu iddiası yoktur.

Koruma bölgesi yolları bu temsili görsele hizalandı. Maske koordinatları kesim şablonu değildir; gerçek uygulama sınırları araca göre belirlenir.

## Güncel davranış
- Ayrı sayfa: /araclar/ppf-paket-secici
- Maske ve bölge tanımları src/components/ppf/config.ts dosyasında tutulur. Görsel yolu data.js içinde kalır.
- On bölge grubu doğrudan görsel üzerinden seçilir; çift çamurluk ve aynalar kendi gruplarında birlikte seçilir.
- Ön 3 Parça: kaput ve iki ön çamurluk. Ön 4 Parça: bunlara ön tampon eklenir.
- Tam Gövde hazır kapsamı bütün tanımlı boyalı alanları işaretler. Cam ve farlar bu kapsama dahil değildir.
- Tam kapsamdan tek bir alan çıkarıldığında diğer seçimler korunur.
- Seçimler URL parametrelerinde saklanır, teklif ve iletişim mesajına aktarılır.
- Klavyeyle Tab, Enter ve Space; görselde dokunma/fare desteği.
- Görsel yüklenemezse kaporta silueti ve seçim geometrisi kullanılmaya devam eder.
- Görsel temsilidir; araç ve panel uyumu işletmeyle netleştirilir.
