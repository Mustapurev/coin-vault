import { useState } from 'react';
import type { ReferenceBook, ReferencePage } from '../../types/reference';
import { todayIso } from '../../lib/utils';
import { ReferenceImagePreview } from './ReferenceImagePreview';

interface ReferencePageFormProps {
  books: ReferenceBook[];
  onAdd: (page: ReferencePage) => Promise<void>;
}

export function ReferencePageForm({ books, onAdd }: ReferencePageFormProps) {
  const [bookId, setBookId] = useState('');
  const [pageNumber, setPageNumber] = useState('');
  const [title, setTitle] = useState('');
  const [country, setCountry] = useState('');
  const [denomination, setDenomination] = useState('');
  const [yearStart, setYearStart] = useState('');
  const [yearEnd, setYearEnd] = useState('');
  const [keywords, setKeywords] = useState('');
  const [notes, setNotes] = useState('');
  const [imageFile, setImageFile] = useState<File>();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!bookId || !pageNumber) return;

    const timestamp = todayIso();

    await onAdd({
      id: crypto.randomUUID(),
      bookId,
      pageNumber: Number(pageNumber),
      title: title.trim() || undefined,
      country: country.trim() || undefined,
      denomination: denomination.trim() || undefined,
      yearStart: yearStart ? Number(yearStart) : undefined,
      yearEnd: yearEnd ? Number(yearEnd) : undefined,
      keywords: keywords
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      notes: notes.trim() || undefined,
      imageName: imageFile?.name,
      imageBlob: imageFile,
      createdAt: timestamp,
      updatedAt: timestamp,
    });

    setBookId('');
    setPageNumber('');
    setTitle('');
    setCountry('');
    setDenomination('');
    setYearStart('');
    setYearEnd('');
    setKeywords('');
    setNotes('');
    setImageFile(undefined);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[2rem] border border-stone-200 bg-white/80 p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-800/70">
        Reference page
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-stone-900">
        Add book page
      </h2>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <select
          value={bookId}
          onChange={(e) => setBookId(e.target.value)}
          className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3"
        >
          <option value="">Select reference book</option>
          {books.map((book) => (
            <option key={book.id} value={book.id}>
              {book.title}
            </option>
          ))}
        </select>

        <input
          value={pageNumber}
          onChange={(e) => setPageNumber(e.target.value)}
          placeholder="Page number"
          type="number"
          className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3"
        />

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Page title"
          className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3"
        />

        <input
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          placeholder="Country"
          className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3"
        />

        <input
          value={denomination}
          onChange={(e) => setDenomination(e.target.value)}
          placeholder="Denomination"
          className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3"
        />

        <input
          value={yearStart}
          onChange={(e) => setYearStart(e.target.value)}
          placeholder="Year start"
          type="number"
          className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3"
        />

        <input
          value={yearEnd}
          onChange={(e) => setYearEnd(e.target.value)}
          placeholder="Year end"
          type="number"
          className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3"
        />

        <input
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)}
          placeholder="Keywords, comma separated"
          className="md:col-span-2 w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3"
        />

        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Notes"
          className="md:col-span-2 w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3"
          rows={4}
        />

        <label className="md:col-span-2 block">
          <span className="mb-2 block text-sm font-medium text-stone-700">
            Reference page image
          </span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files?.[0])}
            className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3"
          />
        </label>

        <div className="md:col-span-2">
          <ReferenceImagePreview file={imageFile} alt="Reference page preview" />
        </div>
      </div>

      <button
        type="submit"
        className="mt-5 rounded-full bg-stone-900 px-5 py-3 text-sm font-medium text-white"
      >
        Save page
      </button>
    </form>
  );
}