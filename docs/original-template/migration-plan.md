# Mimari ve sayfa haritası

React + TypeScript + Vite + React Router. Bootstrap 5.3.9 yalnızca CSS olarak kullanılır. package-lock.json tam sürümleri sabitler. React state ve URL query parametreleri model araması/filtre/sıralama davranışını yönetir. Global state veya backend eklenmedi. Route modülleri lazy import ile ayrıldı.

| Kaynak içerik | Yeni URL |
|---|---|
| Banner, kısa about, featured özeti | / |
| Modeller ve featured koleksiyonu | /models |
| Her aracın kendi görseli ve açıklaması | /models/:id |
| Hakkımızda, örnek istatistik ve yorum | /about |
| Kartlardaki örnek fiyatlar | /prices |
| Blog adı altında gösterilen araçlar | /featured |
| İletişim | /contact |
| Eski /blog bağlantısı | /featured yönlendirmesi |
| Eski /price bağlantısı | /prices yönlendirmesi |
| /index.html | / yönlendirmesi |

Kaynakta üç modelin ve üç featured aracın başlıkları tekrarlanır. Gerçek marka/model adı veya özellik eklenmedi. Farklı görsel ve kaynak sırasına göre sabit ID'ler verildi. Detay sayfaları mevcut açıklama, örnek fiyat, ilgili modeller ve araca bağlı iletişim geçişi sağlar. Fiyat sayfası kaynak fiyatları karşılaştırır. Blog makalesi uydurmak yerine menü Featured olarak düzeltildi.

## Resmi kaynaklar

- https://vite.dev/guide/
- https://vite.dev/guide/features
- https://reactrouter.com/start/declarative/installation
- https://reactrouter.com/start/declarative/routing
- https://getbootstrap.com/docs/5.3/migration/

## Sınırlar

İstemcide render edilen statik SPA seçildi: Node üretim sunucusu gerektirmez. Sayfa başlıkları ve açıklamalar React tarafından güncellenir. SSG/SSR ve URL'ye özel hazır sosyal paylaşım metadata çıktısı bu teslimata dahil değildir. SEO öncelikli ticari yayın için prerender/SSG değerlendirilmelidir. Gerçek domain sağlanmadığı için canonical, sitemap ve sosyal görsel adresi uydurulmadı. SPA fallback gerçek HTTP 404 yerine 200 döndürebilir.
