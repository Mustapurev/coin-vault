import { useState } from "react"
import { extractPdfPages, renderPdfPageToDataUrl } from "../../lib/pdf"
import { todayIso } from "../../lib/utils"
import { phashFromImageElement } from "../../lib/phash"
import type { PdfBookPageIndex, PdfBookRecord, PdfPageSnapshot } from "../../types/pdf-library"

interface Props {
  onAddBook: (book: PdfBookRecord) => Promise<void>
  onAddPages: (pages: PdfBookPageIndex[]) => Promise<void>
  onAddSnapshot: (snapshot: PdfPageSnapshot) => Promise<void>
}

export function PdfBookUploadForm({ onAddBook, onAddPages, onAddSnapshot }: Props) {
  const [title, setTitle] = useState("")
  const [region, setRegion] = useState("")
  const [notes, setNotes] = useState("")
  const [tags, setTags] = useState("")
  const [file, setFile] = useState<File>()
  const [status, setStatus] = useState("")
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!title.trim() || !file || busy) return

    setBusy(true)

    try {
      setStatus("Reading PDF and indexing pages...")
      const extracted = await extractPdfPages(file)
      const timestamp = todayIso()
      const bookId = crypto.randomUUID()

      await onAddBook({
        id: bookId,
        title: title.trim(),
        region: region.trim() || undefined,
        notes: notes.trim() || undefined,
        tags: tags.split(",").map((item) => item.trim()).filter(Boolean),
        fileName: file.name,
        pdfBlob: file,
        totalPages: extracted.totalPages,
        createdAt: timestamp,
        updatedAt: timestamp,
      })

      const firstPages = extracted.pages.slice(0, Math.min(8, extracted.pages.length))

      for (const page of firstPages) {
        const renderUrl = await renderPdfPageToDataUrl(file, page.pageNumber, 1.25)
        const img = new Image()

        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve()
          img.onerror = () => reject(new Error("Image load failed"))
          img.src = renderUrl
        })

        const imageHash = await phashFromImageElement(img)
        const blob = await fetch(renderUrl).then((r) => r.blob())

        await onAddSnapshot({
          id: crypto.randomUUID(),
          bookId,
          pageNumber: page.pageNumber,
          imageBlob: blob,
          imageHash,
          textExcerpt: page.text.slice(0, 500),
          createdAt: timestamp,
        })
      }

      await onAddPages(
        extracted.pages.map((page) => ({
          id: crypto.randomUUID(),
          bookId,
          pageNumber: page.pageNumber,
          text: page.text,
          bookmarked: false,
          notes: undefined,
          createdAt: timestamp,
          updatedAt: timestamp,
        })),
      )

      setTitle("")
      setRegion("")
      setNotes("")
      setTags("")
      setFile(undefined)
      setStatus(`Imported ${extracted.totalPages} pages and generated automatic snapshots for the first ${firstPages.length} pages.`)
    } catch (error) {
      console.error(error)
      setStatus("Failed to import PDF. Check browser console.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card stack">
      <div>
        <p className="eyebrow">PDF library</p>
        <h2>Import full reference book</h2>
        <p className="muted">Upload entire catalog PDFs. The first pages are automatically rendered as snapshots and hashed for matching.</p>
      </div>

      {status ? <div className="status-box" style={{ padding: 16 }}>{status}</div> : null}

      <div className="form-grid">
        <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Book title" />
        <input className="input" value={region} onChange={(e) => setRegion(e.target.value)} placeholder="Region" />
        <input className="input" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="Tags, comma separated" />
        <textarea className="textarea" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Notes" />
        <input className="file-input" type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files?.[0])} />
      </div>

      <div className="actions-row">
        <button className="btn btn-primary" type="submit" disabled={busy}>
          {busy ? "Importing…" : "Import PDF book"}
        </button>
      </div>
    </form>
  )
}
