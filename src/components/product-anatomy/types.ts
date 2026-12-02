export type ProductMode = 'ppf' | 'multimedia';
export type LayerKind = 'film' | 'paint' | 'glass' | 'panel' | 'board' | 'cooler' | 'socket';
export interface Layer {
  id: string;
  name: string;
  description: string;
  image: string | null;
  kind: LayerKind;
  color: string;
  metrics: { label: string; value: string | null }[];
}
export interface Product {
  title: string;
  serviceId: string;
  description: string;
  layers: Layer[];
}
export interface CoveragePackage { id: string; label: string; }
