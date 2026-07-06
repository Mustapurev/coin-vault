import { useState } from 'react';
import type { ReferenceBook } from '../../types/reference';
import { todayIso } from '../../lib/utils';

interface ReferenceBookFormProps {
  onAdd: (book: ReferenceBook) => Promise<void>;
}

export function ReferenceBookForm({ onAdd }: ReferenceBookFormProps) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [edition, setEdition] = useState('');
  const [publisher, setPublisher] = useState('');
  const [region, setRegion] = useState('');
  const [year, setYear] = useState('');
  const [notes, setNotes] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) return;

    const timestamp = todayIso();

    await onAdd({
      id: crypto.randomUUID(),
      title: title.trim(),
      author: author.trim() || undefined,
      edition: edition.trim() || undefined,
      publisher: publisher.trim() || undefined,
      region: region.trim() || undefined,
      year: year ? Number(year) : undefined,
      notes: notes.trim() || undefined,
      createdAt: timestamp,
      updatedAt: timestamp,
    });

    setTitle('');
    setAuthor('');
    setEdition('');
    setPublisher('');
    setRegion('');
    setYear('');
    setNotes('');
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[2rem] border border-stone-200 bg-white/80 p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-800/70">Reference book</p>
      <h2 className="mt-2 text-2xl font-semibold text-stone-900">Add reference book</h2>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Book title" className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3" />
        <input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Author" className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3" />
        <input value={edition} onChange={(e) => setEdition(e.target.value)} placeholder="Edition" className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3" />
        <input value={publisher} onChange={(e) => setPublisher(e.target.value)} placeholder="Publisher" className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3" />
        <input value={region} onChange={(e) => setRegion(e.target.value)} placeholder="Region" className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3" />
        <input value={year} onChange={(e) => setYear(e.target.value)} placeholder="Year" type="number" className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3" />
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Notes" className="md:col-span-2 w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3" rows={4} />
      </div>

      <button type="submit" className="mt-5 rounded-full bg-stone-900 px-5 py-3 text-sm font-medium text-white">Save book</button>
    </form>
  );
}