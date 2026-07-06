import { PdfBookList } from '../components/reference/PdfBookList';
import { PdfBookUploadForm } from '../components/reference/PdfBookUploadForm';
import { usePdfLibrary } from '../hooks/usePdfLibrary';

export function PdfLibraryPage() {
  const { books, pages, addBook, addPages, deleteBook } = usePdfLibrary();

  return (
    <main className="min-h-screen bg-[#f6f1e7] px-4 py-8 text-stone-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <section className="rounded-[2rem] border border-amber-900/10 bg-[#f8f4ec] p-6 shadow-sm shadow-amber-950/5 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-800/70">
            PDF reference library
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
            Import full coin reference books
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-stone-600">
            Store full catalog PDFs locally, extract searchable text, and prepare the library for later page snapshots and coin-image matching.
          </p>
        </section>

        <PdfBookUploadForm onAddBook={addBook} onAddPages={addPages} />

        <section>
          <h2 className="mb-4 text-2xl font-semibold text-stone-900">Imported books</h2>
          <PdfBookList books={books} pages={pages} onDelete={deleteBook} />
        </section>
      </div>
    </main>
  );
}