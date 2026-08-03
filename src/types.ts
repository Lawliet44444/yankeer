export type DisplayStyleMode = '3d-figurine' | 'pixel-art' | 'vector-2d';

export type SeasonKey = 'spring' | 'summer' | 'autumn' | 'winter';

export interface ExpressionItem {
  id: string;
  name: string;
  enName: string;
  description: string;
  tag: string;
  iconName: string;
  bgGradient: string;
  quote: string;
}

export interface SeasonCollection {
  id: SeasonKey;
  name: string;
  enName: string;
  title: string;
  subtitle: string;
  themeColor: string;
  accentColor: string;
  outfitName: string;
  headwear: string;
  accessory: string;
  description: string;
  textureDetails: string[];
  quicksandElement: string;
  pins: {
    name: string;
    type: 'enamel' | 'quicksand';
    imageDesc: string;
  }[];
}

export interface MerchItem {
  id: string;
  name: string;
  enName: string;
  category: 'figurine' | 'lifestyle' | 'stationery' | 'apparel' | 'pin';
  price: string;
  description: string;
  features: string[];
  tags: string[];
  isHot?: boolean;
}

export interface Hotspot {
  id: string;
  x: number; // percentage
  y: number; // percentage
  title: string;
  titleEn: string;
  description: string;
}

export interface ColorSwatch {
  name: string;
  pinyin: string;
  hex: string;
  rgb: string;
  cmyk: string;
  usage: string;
}
