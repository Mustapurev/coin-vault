import { useState } from 'react';
import { extractPdfText } from '../../lib/pdf';
import { todayIso } from '../../lib/utils';
import type { PdfBookPageIndex, PdfBookRecord } from '../../types/pdf-library';

interface PdfBookUploadFormProps {
  onAddBook: (book: PdfBookRecord) => Promise<void>;
  onAddPages: (pages: PdfBookPageIndex[]) => Promise<void>;
}

export function PdfBookUploadForm({
  onAddBook,
  onAddPages,
}: PdfBookUploadFormProps) {
  const [title, setTitle] = useState('');
  const [region, setRegion] = useState('');
  const [notes, setNotes] = useState('');
  const [tags, setTags] = useState('');
  const [file, setFile] = useState<File>();
  const [status, setStatus] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim() || !file) return;

    setStatus('Extracting PDF text...');

    const extractedText = await extractPdfText(file);
    const timestamp = todayIso();
    const bookId = crypto.randomUUID();

    await onAddBook({
      id: bookId,
      title: title.trim(),
      region: region.trim() || undefined,
      notes: notes.trim() || undefined,
      tags: tags.split(',').map((item) => item.trim()).filter(Boolean),
      fileName: file.name,
      pdfBlob: file,
      extractedText,
      totalPages: undefined,
      createdAt: timestamp,
      updatedAt: timestamp,
    });

    const pageChunks = extractedText
      .split(/\f+/)
      .map((text) => text.trim())
      .filter(Boolean);

    await onAddPages(
      pageChunks.map((text, index) => ({
        id: crypto.randomUUID(),
        bookId,
        pageNumber: index + 1,
        text,
        bookmarked: false,
        notes: undefined,
        createdAt: timestamp,
        updatedAt: timestamp,
      })),
    );

    setTitle('');
    setRegion('');
    setNotes('');
    setTags('');
    setFile(undefined);
    setStatus('PDF book imported.');
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[2rem] border border-stone-200 bg-white/80 p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-800/70">
        PDF library
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-stone-900">
        Import full reference book
      </h2>

      {status ? (
        <p className="mt-4 rounded-2xl bg-stone-100 px-4 py-3 text-sm text-stone-700">
          {status}
        </p>
      ) : null}

      <div className="mt-5 grid gap-4">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Book title"
          className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3"
        />
        <input
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          placeholder="Region"
          className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3"
        />
        <input
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="Tags, comma separated"
          className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3"
        />
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Notes"
          rows={4}
          className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3"
        />
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files?.[0])}
          className="w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3"
        />
      </div>

      <button
        type="submit"
        className="mt-5 rounded-full bg-stone-900 px-5 py-3 text-sm font-medium text-white"
      >
        Import PDF book
      </button>
    </form>
  );
}