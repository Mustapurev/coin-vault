import Dexie, { type Table } from 'dexie';
import type { CoinRecord } from '../types/coin';
import type { CoinImageRecord, ReferenceBook, ReferencePage } from '../types/reference';
import type { PdfBookPageIndex, PdfBookRecord, PdfPageSnapshot } from '../types/pdf-library';

class CoinVaultDatabase extends Dexie {
  coins!: Table<CoinRecord, string>;
  referenceBooks!: Table<ReferenceBook, string>;
  referencePages!: Table<ReferencePage, string>;
  coinImages!: Table<CoinImageRecord, string>;
  pdfBooks!: Table<PdfBookRecord, string>;
  pdfBookPages!: Table<PdfBookPageIndex, string>;
  pdfPageSnapshots!: Table<PdfPageSnapshot, string>;

  constructor() {
    super('coinVaultDb');

    this.version(2).stores({
      coins: 'id, title, country, year, metal, grade, updatedAt',
      referenceBooks: 'id, title, region, year, updatedAt',
      referencePages: 'id, bookId, pageNumber, country, denomination, yearStart, yearEnd, updatedAt',
      coinImages: 'id, coinId, side, createdAt',
      pdfBooks: 'id, title, region, updatedAt',
      pdfBookPages: 'id, bookId, pageNumber, bookmarked, updatedAt',
      pdfPageSnapshots: 'id, bookId, pageNumber, createdAt',
    });
  }
}

export const db = new CoinVaultDatabase();