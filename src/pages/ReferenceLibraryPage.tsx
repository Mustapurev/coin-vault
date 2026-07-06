import { ReferenceBookForm } from '../components/reference/ReferenceBookForm';
import { ReferenceBookList } from '../components/reference/ReferenceBookList';
import { ReferencePageForm } from '../components/reference/ReferencePageForm';
import { ReferencePageList } from '../components/reference/ReferencePageList';
import { useReferenceLibrary } from '../hooks/useReferenceLibrary';

export function ReferenceLibraryPage() {
  const { books, pages, addBook, addPage, deleteBook, deletePage } = useReferenceLibrary();

  return (
    <main className="min-h-screen bg-[#f6f1e7] px-4 py-8 text-stone-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <section className="rounded-[2rem] border border-amber-900/10 bg-[#f8f4ec] p-6 shadow-sm shadow-amber-950/5 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-800/70">
            Reference library
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
            Local coin book database
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-stone-600">
            Store catalog books, page records, and later page images to support local coin identification and matching.
          </p>
        </section>

        <section className="grid gap-6 xl:grid-cols-2">
          <ReferenceBookForm onAdd={addBook} />
          <ReferencePageForm books={books} onAdd={addPage} />
        </section>

        <section className="grid gap-6 xl:grid-cols-2">
          <div>
            <h2 className="mb-4 text-2xl font-semibold text-stone-900">Books</h2>
            <ReferenceBookList books={books} onDelete={deleteBook} />
          </div>

          <div>
            <h2 className="mb-4 text-2xl font-semibold text-stone-900">Pages</h2>
            <ReferencePageList books={books} pages={pages} onDelete={deletePage} />
          </div>
        </section>
      </div>
    </main>
  );
}