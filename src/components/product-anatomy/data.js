// Gerçek ürün föyüyle doğrulanmış metrikleri value alanlarına girin.
// image: null => yerleşik şematik görsel. Örn. '/images/anatomy/ppf-tpu.webp'.
export const products = {
  ppf: {
    title: 'PPF Boya Koruma Filmi',
    serviceId: 'ppf',
    description: 'Yüzeyden araç boyasına uzanan koruma yapısını keşfedin.',
    layers: [
      {
        id: 'topcoat', name: 'Hidrofobik üst katman', kind: 'film',
        image: null, color: '#a5e7f4',
        description: 'Kendini yenileme ve su iticilik özelliklerinin bulunduğu yüzeyi temsil eder. Bu özelliklerin koşulları ve kapsamı seçilen filmin teknik föyüne göre değerlendirilir.',
        metrics: [{ label: 'Üst katman kalınlığı', value: null }, { label: 'Garanti süresi / kapsamı', value: null }],
      },
      {
        id: 'tpu', name: 'Darbe emici TPU katmanı', kind: 'film',
        image: null, color: '#6cb8d5',
        description: 'Filmin esnek gövdesini ve darbe emici bölümünü temsil eder. Film toplam kalınlığı ile yalnızca TPU kalınlığı ayrı değerlerdir.',
        metrics: [{ label: 'TPU kalınlığı · µm', value: null }, { label: 'Toplam film kalınlığı · µm', value: null }],
      },
      {
        id: 'adhesive', name: 'Akrilik yapıştırıcı', kind: 'film',
        image: null, color: '#e8d5aa',
        description: 'Filmin boyalı yüzeyle temasını sağlayan yapıştırıcı bölümüdür. Yapışma ve söküm koşulları ürüne ve yüzey durumuna göre belirlenir.',
        metrics: [{ label: 'Yapıştırıcı kalınlığı · µm', value: null }, { label: 'Yapıştırıcı teknik sınıfı', value: null }],
      },
      {
        id: 'paint', name: 'Orijinal araç boyası', kind: 'paint',
        image: null, color: '#f59a23',
        description: 'Filmin altında kalan araç yüzeyini temsil eder; PPF ürününün bir katmanı değildir. Uygulama öncesi yüzey ve boya durumu değerlendirilir.',
        metrics: [{ label: 'Yüzey durumu', value: 'Araç üzerinde değerlendirilir' }],
      },
    ],
  },
  multimedia: {
    title: 'OEM Uyumlu Multimedya',
    serviceId: 'multimedya',
    description: 'Dokunmatik yüzeyden bağlantı soketlerine uzanan donanımı inceleyin.',
    layers: [
      {
        id: 'glass', name: '2.5D dokunmatik cam', kind: 'glass',
        image: null, color: '#9bb6c8',
        description: 'Dokunmatik ön yüzey ve kenar geometrisini temsil eder. Cam ve dokunmatik yapı seçilen ürün modeline göre tanımlanır.',
        metrics: [{ label: 'Cam / dokunmatik yapı', value: null }],
      },
      {
        id: 'display', name: 'Görüntü paneli · QLED / IPS', kind: 'panel',
        image: null, color: '#5983ca',
        description: 'Görüntüyü oluşturan paneldir. QLED ve IPS bilgileri seçilen modelin teknik föyüne göre ayrı ayrı doğrulanmalıdır.',
        metrics: [{ label: 'Panel teknolojisi', value: null }, { label: 'Çözünürlük', value: null }],
      },
      {
        id: 'mainboard', name: 'İşlemci / DSP anakartı', kind: 'board',
        image: null, color: '#5aa580',
        description: 'İşlemci, bellek ve ses işleme bileşenlerini temsil eder. Sekiz çekirdekli yapı, RAM ve DSP özellikleri seçilecek modele göre tanımlanır.',
        metrics: [{ label: 'CPU / çekirdek', value: null }, { label: 'RAM / depolama', value: null }, { label: 'Ses çıkışı · RMS', value: null }],
      },
      {
        id: 'heatsink', name: 'Alüminyum soğutma bloğu', kind: 'cooler',
        image: null, color: '#9aa2ad',
        description: 'Isı dağıtımı için kullanılan arka bloğu temsil eder. Gerçek malzeme ve soğutma düzeni ürün modeline göre doğrulanmalıdır.',
        metrics: [{ label: 'Soğutma yapısı', value: null }],
      },
      {
        id: 'canbus', name: 'Plug & Play / CAN bus soketleri', kind: 'socket',
        image: null, color: '#d6ac5b',
        description: 'Araç tesisatı ve iletişim adaptörü bağlantılarını temsil eder. Soket uyumu ve korunabilen araç fonksiyonları marka, model ve yıla göre kontrol edilir.',
        metrics: [{ label: 'Araç / CAN bus uyumu', value: 'Marka, model ve yıl ile kontrol edilir' }],
      },
    ],
  },
};
export const coveragePackages = [
  { id: 'hood', label: 'Ön Kaput' },
  { id: 'bumper', label: 'Ön Tampon' },
  { id: 'fenders', label: 'Ön Çamurluklar' },
  { id: 'roof', label: 'Tavan' },
  { id: 'doors', label: 'Kapılar' },
  { id: 'mirrors', label: 'Ayna Kapakları' },
  { id: 'skirts', label: 'Marşpiyeller' },
  { id: 'rear-fenders', label: 'Arka Çamurluklar' },
  { id: 'trunk', label: 'Bagaj / Arka Kapak' },
  { id: 'rear-bumper', label: 'Arka Tampon' },
  { id: 'full', label: 'Tam Gövde' },
];

// Gerçek araç görseli ve bu görsele hizalanmış interaktif kaporta bölgeleri.
// Görsel değiştirildiğinde path koordinatları da yeni görsele göre düzenlenmelidir.
export const coverageArtwork = {
  image: '/images/anatomy/car-coverage.webp',
  source: 'https://purepng.com/photo/5568/transportation-cars-car-top-view',
  sourceLabel: 'PurePNG · Car Top View',
  width: 1688,
  height: 891,
  zones: {
    full: 'M30 450 C25 225 210 80 430 88 L1045 98 Q1195 75 1370 80 L1540 100 Q1620 130 1650 450 Q1655 770 1515 790 L1360 815 Q1220 810 1070 795 L430 805 Q180 820 30 450Z M495 153 L740 236 L740 654 L495 741 Q350 450 495 153Z M1070 250 L1355 270 Q1495 450 1360 650 L1070 656Z',
    hood: 'M110 278 Q230 240 380 180 Q300 445 380 710 Q230 665 110 620 Q50 445 110 278Z',
    bumper: 'M55 320 Q72 260 110 235 L135 280 Q72 445 135 610 L110 660 Q30 560 30 450 Q30 375 55 320Z',
    fenders: 'M105 265 Q177 124 350 94 Q440 80 495 120 L490 150 Q340 142 235 210Z M105 630 Q210 770 350 800 Q440 815 495 777 L490 746 Q345 757 235 690Z',
  },
};
