import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../lib/db';
import type { ReferenceBook, ReferencePage } from '../types/reference';

export function useReferenceLibrary() {
  const books = useLiveQuery(() => db.referenceBooks.orderBy('updatedAt').reverse().toArray(), []);
  const pages = useLiveQuery(() => db.referencePages.orderBy('updatedAt').reverse().toArray(), []);

  async function addBook(book: ReferenceBook) {
    await db.referenceBooks.put(book);
  }

  async function addPage(page: ReferencePage) {
    await db.referencePages.put(page);
  }

  async function deleteBook(id: string) {
    await db.referenceBooks.delete(id);
    const linkedPages = await db.referencePages.where('bookId').equals(id).toArray();
    await db.referencePages.bulkDelete(linkedPages.map((page) => page.id));
  }

  async function deletePage(id: string) {
    await db.referencePages.delete(id);
  }

  return {
    books: books ?? [],
    pages: pages ?? [],
    addBook,
    addPage,
    deleteBook,
    deletePage,
  };
}