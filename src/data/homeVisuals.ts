import { publicAsset } from '../lib/publicAsset';

export const homeServiceVisuals: Record<string, {
  src: string;
  alt: string;
}> = {
  multimedya: {
    src: publicAsset('/images/home/multimedia.jpg'),
    alt: 'Araç konsoluna entegre multimedya ekranı — temsili fotoğraf',
  },
  ambiyans: {
    src: publicAsset('/images/home/ambient.jpg'),
    alt: 'Mor ambiyans aydınlatmalı araç içi — temsili fotoğraf',
  },
  ppf: {
    src: publicAsset('/images/home/ppf.jpg'),
    alt: 'Kaputa koruyucu film uygulaması — temsili fotoğraf',
  },
};
