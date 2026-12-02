export interface Service {id:string;name:string;image:string;description:string;featured:boolean;}
export const services: readonly Service[] = [
  {
    "id": "multimedya",
    "name": "Multimedya",
    "description": "Araç içi multimedya seçenekleri için aracınızın marka, model ve yıl bilgisini paylaşın.",
    "image": "img-1.webp",
    "featured": true
  },
  {
    "id": "ambiyans",
    "name": "Ambiyans Aydınlatma",
    "description": "Araç içi ambiyans aydınlatma seçeneklerini birlikte değerlendirelim.",
    "image": "img-2.webp",
    "featured": true
  },
  {
    "id": "ppf",
    "name": "PPF Kaplama",
    "description": "Boya koruma filmi uygulaması, kaplama alanları ve ürün seçenekleri hakkında bilgi alın.",
    "image": "img-3.webp",
    "featured": true
  },
  {
    "id": "cam-filmi",
    "name": "Cam Filmi",
    "description": "Aracınıza uygun cam filmi seçenekleri ve uygulama hakkında bizimle görüşün.",
    "image": "img-4.webp",
    "featured": false
  },
  {
    "id": "facelift",
    "name": "Facelift",
    "description": "Aracınıza uygun görünüm yenileme seçeneklerini ve parça uyumluluğunu öğrenin.",
    "image": "img-5.webp",
    "featured": false
  },
  {
    "id": "paket-donusumu",
    "name": "Paket Dönüşümü",
    "description": "Aracınız için paket dönüşümü seçenekleri ve uygulama kapsamı hakkında bilgi alın.",
    "image": "img-6.webp",
    "featured": false
  }
];
