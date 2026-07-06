export interface PdfBookRecord {
  id: string;
  title: string;
  notes?: string;
  region?: string;
  tags: string[];
  fileName: string;
  pdfBlob: Blob;
  extractedText?: string;
  totalPages?: number;
  createdAt: string;
  updatedAt: string;
}

export interface PdfBookPageIndex {
  id: string;
  bookId: string;
  pageNumber: number;
  text: string;
  bookmarked: boolean;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PdfPageSnapshot {
  id: string;
  bookId: string;
  pageNumber: number;
  imageBlob: Blob;
  createdAt: string;
}