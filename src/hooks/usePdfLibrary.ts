import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../lib/db';
import type { PdfBookPageIndex, PdfBookRecord } from '../types/pdf-library';

export function usePdfLibrary() {
  const books = useLiveQuery(() => db.pdfBooks.orderBy('updatedAt').reverse().toArray(), []);
  const pages = useLiveQuery(() => db.pdfBookPages.orderBy('updatedAt').reverse().toArray(), []);

  async function addBook(book: PdfBookRecord) {
    await db.pdfBooks.put(book);
  }

  async function addPages(items: PdfBookPageIndex[]) {
    if (!items.length) return;
    await db.pdfBookPages.bulkPut(items);
  }

  async function deleteBook(id: string) {
    await db.pdfBooks.delete(id);
    const pagesForBook = await db.pdfBookPages.where('bookId').equals(id).toArray();
    await db.pdfBookPages.bulkDelete(pagesForBook.map((page) => page.id));
  }

  return {
    books: books ?? [],
    pages: pages ?? [],
    addBook,
    addPages,
    deleteBook,
  };
}