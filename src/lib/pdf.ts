import * as pdfjsLib from "pdfjs-dist"

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.mjs", import.meta.url).toString()

export async function loadPdfDocument(file: File | Blob) {
  const arrayBuffer = await file.arrayBuffer()
  return pdfjsLib.getDocument({ data: arrayBuffer }).promise
}

export async function extractPdfPages(file: File | Blob) {
  const pdf = await loadPdfDocument(file)
  const pages: Array<{ pageNumber: number; text: string }> = []

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
    const page = await pdf.getPage(pageNumber)
    const textContent = await page.getTextContent()
    const text = textContent.items
      .map((item) => ("str" in item ? item.str : ""))
      .join(" ")
      .replace(/\s+/g, " ")
      .trim()

    pages.push({ pageNumber, text })
  }

  return { totalPages: pdf.numPages, pages }
}

export async function renderPdfPageToDataUrl(file: File | Blob, pageNumber: number, scale = 1.4) {
  const pdf = await loadPdfDocument(file)
  const page = await pdf.getPage(pageNumber)
  const viewport = page.getViewport({ scale })
  const canvas = document.createElement("canvas")
  const ctx = canvas.getContext("2d")

  if (!ctx) throw new Error("Canvas context unavailable")

  canvas.width = Math.ceil(viewport.width)
  canvas.height = Math.ceil(viewport.height)

  await page.render({
    canvas,
    canvasContext: ctx,
    viewport,
  }).promise

  return canvas.toDataURL("image/png")
}
