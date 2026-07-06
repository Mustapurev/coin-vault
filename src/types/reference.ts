export interface ReferenceBook {
  id: string;
  title: string;
  author?: string;
  edition?: string;
  publisher?: string;
  region?: string;
  year?: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReferencePage {
  id: string;
  bookId: string;
  pageNumber: number;
  title?: string;
  country?: string;
  denomination?: string;
  yearStart?: number;
  yearEnd?: number;
  keywords: string[];
  notes?: string;
  imageName?: string;
  imageBlob?: Blob;
  createdAt: string;
  updatedAt: string;
}

export interface CoinImageRecord {
  id: string;
  coinId: string;
  side: 'obverse' | 'reverse' | 'other';
  imageName: string;
  imageBlob: Blob;
  createdAt: string;
}