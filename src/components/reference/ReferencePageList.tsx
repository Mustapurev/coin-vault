import type { ReferenceBook, ReferencePage } from '../../types/reference';
import { ReferenceImagePreview } from './ReferenceImagePreview';

interface ReferencePageListProps {
  books: ReferenceBook[];
  pages: ReferencePage[];
  onDelete: (id: string) => Promise<void>;
}

export function ReferencePageList({
  books,
  pages,
  onDelete,
}: ReferencePageListProps) {
  if (!pages.length) {
    return (
      <section className="rounded-[2rem] border border-dashed border-stone-300 bg-white/60 p-6 text-sm text-stone-600">
        No reference pages added yet.
      </section>
    );
  }

  return (
    <div className="grid gap-4">
      {pages.map((page) => {
        const book = books.find((item) => item.id === page.bookId);

        return (
          <article
            key={page.id}
            className="rounded-[2rem] border border-stone-200 bg-white/80 p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-800/70">
                  {book?.title ?? 'Unknown book'} · Page {page.pageNumber}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-stone-900">
                  {page.title || 'Untitled reference page'}
                </h3>
                <p className="mt-2 text-sm text-stone-600">
                  {[page.country, page.denomination, page.yearStart, page.yearEnd]
                    .filter((value) => value !== undefined && value !== '')
                    .join(' · ')}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onDelete(page.id)}
                className="rounded-full border border-stone-300 px-3 py-1.5 text-sm text-stone-600"
              >
                Delete
              </button>
            </div>

            <div className="mt-4">
              <ReferenceImagePreview
                file={page.imageBlob}
                alt={page.title || 'Reference page image'}
              />
            </div>

            {page.keywords.length ? (
              <p className="mt-4 text-sm text-stone-600">
                Keywords: {page.keywords.join(', ')}
              </p>
            ) : null}

            {page.notes ? (
              <p className="mt-2 text-sm text-stone-600">{page.notes}</p>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}