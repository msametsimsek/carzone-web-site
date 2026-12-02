import type { Product, ProductMode, CoveragePackage } from './types';
export const products: Record<ProductMode, Product>;
export const coveragePackages: CoveragePackage[];
export const coverageArtwork: {
  image: string;
  source: string;
  sourceLabel: string;
  width: number;
  height: number;
  zones: Record<'hood'|'bumper'|'fenders'|'full', string>;
};
