import { publicAsset } from '../lib/publicAsset';

import type { Service } from './services';
import { homeServiceVisuals } from './homeVisuals';
import { asset } from '../lib/assets';

const additional: Record<string, {src: string; alt: string}> = {
  'cam-filmi': {
    src: publicAsset('/images/simulators/car-side.webp'),
    alt: 'Koyu yan camlı SUV — cam filmi görünümü için temsili fotoğraf',
  },
  facelift: {
    src: publicAsset('/images/services/facelift.jpg'),
    alt: 'Modern far, ızgara ve ön gövde tasarımı — temsili fotoğraf',
  },
  'paket-donusumu': {
    src: publicAsset('/images/services/package.jpg'),
    alt: 'Sportif ızgara ve ön tampon tasarımı — temsili fotoğraf',
  },
};

export function serviceVisual(
  service: Pick<Service, 'id' | 'image' | 'name'>
): {src: string; alt: string} {
  return homeServiceVisuals[service.id]
    ?? additional[service.id]
    ?? {
      src: asset(service.image),
      alt: service.name + ' için temsili fotoğraf',
    };
}
