@'
export type CoinGrade =
  | 'Raw'
  | 'VG'
  | 'F'
  | 'VF'
  | 'XF'
  | 'AU'
  | 'UNC'
  | 'Proof';

export type CoinMetal =
  | 'Copper'
  | 'Bronze'
  | 'Silver'
  | 'Gold'
  | 'Nickel'
  | 'Cupro-Nickel'
  | 'Brass'
  | 'Aluminium'
  | 'Steel'
  | 'Other';

export interface CoinImageSet {
  obverse?: string;
  reverse?: string;
}

export interface CoinRecord {
  id: string;
  title: string;
  country: string;
  denomination: string;
  year: number;
  mint?: string;
  metal: CoinMetal;
  weightGrams?: number;
  diameterMm?: number;
  grade: CoinGrade;
  purchasePrice?: number;
  estimatedValue?: number;
  acquiredOn?: string;
  notes?: string;
  tags: string[];
  images: CoinImageSet;
  createdAt: string;
  updatedAt: string;
}

export interface CollectionStats {
  totalCoins: number;
  totalCountries: number;
  totalEstimatedValue: number;
  totalPurchaseValue: number;
}
'@ | Set-Content src\types\coin.ts