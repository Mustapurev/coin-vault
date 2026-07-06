export interface PdfBookRecord { id: string; title: string; notes?: string; region?: string; tags: string[]; fileName: string; pdfBlob: Blob; totalPages: number; createdAt: string; updatedAt: string }
export interface PdfBookPageIndex { id: string; bookId: string; pageNumber: number; text: string; bookmarked: boolean; notes?: string; createdAt: string; updatedAt: string }
export interface PdfPageSnapshot { id: string; bookId: string; pageNumber: number; imageBlob: Blob; imageHash: string; textExcerpt?: string; createdAt: string }
export interface CoinUploadRecord { id: string; title: string; notes?: string; fileName: string; imageBlob: Blob; imageHash: string; createdAt: string }
export interface MatchResult { snapshotId: string; bookId: string; pageNumber: number; score: number; reason: string; hashDistance: number }
