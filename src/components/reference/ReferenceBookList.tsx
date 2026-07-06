import type { ReferenceBook } from '../../types/reference';

interface ReferenceBookListProps {
  books: ReferenceBook[];
  onDelete: (id: string) => Promise<void>;
}

export function ReferenceBookList({ books, onDelete }: ReferenceBookListProps) {
  if (!books.length) {
    return (
      <section className="rounded-[2rem] border border-dashed border-stone-300 bg-white/60 p-6 text-sm text-stone-600">
        No reference books added yet.
      </section>
    );
  }

  return (
    <div className="grid gap-4">
      {books.map((book) => (
        <article key={book.id} className="rounded-[2rem] border border-stone-200 bg-white/80 p-5 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold text-stone-900">{book.title}</h3>
              <p className="mt-2 text-sm text-stone-600">
                {[book.author, book.edition, book.publisher, book.region, book.year].filter(Boolean).join(' · ')}
              </p>
            </div>
            <button type="button" onClick={() => onDelete(book.id)} className="rounded-full border border-stone-300 px-3 py-1.5 text-sm text-stone-600">
              Delete
            </button>
          </div>
          {book.notes ? <p className="mt-4 text-sm text-stone-600">{book.notes}</p> : null}
        </article>
      ))}
    </div>
  );
}