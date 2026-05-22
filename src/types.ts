export type Tab = 'play' | 'rank' | 'squad' | 'shop';

export type Position = 'GK' | 'DF' | 'MF' | 'FW';

export interface Player {
  name: string;
  number: number;
  position: Position;
  hint: string;
  imageUrl?: string;
  birthDate?: string;
  caps?: string;
  height?: string;
  description: string;
}

export interface Ranking {
  id: string;
  name: string;
  score: number;
  date: string;
  tier: string;
  isUser?: boolean;
}

export interface ShopItem {
  id: string;
  name: string;
  price: number;
  category: 'kit' | 'scarf' | 'souvenir';
  imageUrl: string;
  description: string;
  stock: number;
  purchasedCount: number;
}
