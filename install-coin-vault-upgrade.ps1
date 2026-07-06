$ErrorActionPreference = "Stop"

$root = Get-Location
$src = Join-Path $root "src"

$dirs = @(
  "src",
  "src/components/reference",
  "src/components/ui",
  "src/hooks",
  "src/lib",
  "src/pages",
  "src/types"
)

foreach ($dir in $dirs) {
  New-Item -ItemType Directory -Force -Path (Join-Path $root $dir) | Out-Null
}

@'
{
  "name": "coin-vault",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "dexie": "^4.2.0",
    "dexie-react-hooks": "^1.1.7",
    "pdfjs-dist": "^5.4.149",
    "react": "^19.1.0",
    "react-dom": "^19.1.0"
  },
  "devDependencies": {
    "@types/react": "^19.1.8",
    "@types/react-dom": "^19.1.6",
    "@vitejs/plugin-react": "^5.0.0",
    "typescript": "~5.8.3",
    "vite": "^8.1.3"
  }
}
'@ | Set-Content -Encoding UTF8 (Join-Path $root "package.json")

@'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/',
  plugins: [react()],
})
'@ | Set-Content -Encoding UTF8 (Join-Path $root "vite.config.ts")

@'
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f6f1e7" />
    <title>Coin Vault</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
'@ | Set-Content -Encoding UTF8 (Join-Path $root "index.html")

@'
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}
'@ | Set-Content -Encoding UTF8 (Join-Path $root "tsconfig.json")

@'
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}
'@ | Set-Content -Encoding UTF8 (Join-Path $root "tsconfig.app.json")

@'
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.node.tsbuildinfo",
    "target": "ES2023",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "strict": true
  },
  "include": ["vite.config.ts"]
}
'@ | Set-Content -Encoding UTF8 (Join-Path $root "tsconfig.node.json")

@'
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
'@ | Set-Content -Encoding UTF8 (Join-Path $src "main.tsx")

@'
import { PdfLibraryPage } from './pages/PdfLibraryPage'
export default function App() { return <PdfLibraryPage /> }
'@ | Set-Content -Encoding UTF8 (Join-Path $src "App.tsx")

@'
*{box-sizing:border-box}html,body,#root{min-height:100%}body{margin:0;font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:#f6f1e7;color:#1f1b16}button,input,textarea,select{font:inherit}img,canvas{display:block;max-width:100%}.page-shell{min-height:100vh;padding:32px 16px;background:#f6f1e7}.container{max-width:1180px;margin:0 auto;display:grid;gap:24px}.hero,.card,.panel,.empty-state,.status-box{background:rgba(255,255,255,.82);border:1px solid rgba(95,77,54,.14);border-radius:28px;box-shadow:0 10px 30px rgba(63,46,24,.05)}.hero,.card,.panel{padding:28px}.eyebrow{margin:0 0 10px;color:rgba(139,92,45,.8);font-size:12px;letter-spacing:.28em;text-transform:uppercase;font-weight:700}h1,h2,h3,p{margin-top:0}h1{margin-bottom:14px;font-size:clamp(2.4rem,4vw,4rem);line-height:1.05}h2{margin-bottom:10px;font-size:1.8rem}h3{margin-bottom:8px;font-size:1.2rem}.muted{color:#6d655d}.small{font-size:.92rem}.form-grid,.stack,.results-grid,.kpi-row{display:grid;gap:14px}.input,.textarea,.file-input,.select{width:100%;padding:14px 16px;border:1px solid #d8d0c6;border-radius:18px;background:#f7f4ef;color:#221d17}.textarea{min-height:120px;resize:vertical}.actions-row{display:flex;flex-wrap:wrap;gap:12px;align-items:center}.btn{border:0;border-radius:999px;padding:12px 18px;font-weight:600;cursor:pointer}.btn-primary{background:#171311;color:#fff}.btn-secondary{background:transparent;border:1px solid #d8d0c6;color:#5f5347}.btn-soft{background:#efe7da;color:#6d4b2c}.btn:disabled{cursor:not-allowed;opacity:.6}.two-col,.three-col{display:grid;gap:24px}@media (min-width:900px){.two-col{grid-template-columns:1.05fr .95fr}.three-col{grid-template-columns:.92fr 1.08fr}}.kpi{padding:18px;border-radius:22px;background:#fcfaf6;border:1px solid #e3dbd0}.kpi-value{font-size:1.6rem;font-weight:700}.result-item,.book-card,.snapshot-card{padding:18px;border-radius:22px;background:#fcfaf6;border:1px solid #e3dbd0}.pill-row{display:flex;gap:8px;flex-wrap:wrap}.pill{display:inline-flex;align-items:center;padding:6px 10px;border-radius:999px;background:#efe7da;color:#6d4b2c;font-size:.85rem}.page-preview{max-height:360px;overflow:auto;padding:12px;border:1px solid #e3dbd0;border-radius:22px;background:#fff}.snapshot-image{width:100%;border:1px solid #ddd2c3;border-radius:18px;background:#fff}.score{font-weight:700;color:#6d4b2c}
'@ | Set-Content -Encoding UTF8 (Join-Path $src "styles.css")

@'
export interface PdfBookRecord { id: string; title: string; notes?: string; region?: string; tags: string[]; fileName: string; pdfBlob: Blob; totalPages: number; createdAt: string; updatedAt: string }
export interface PdfBookPageIndex { id: string; bookId: string; pageNumber: number; text: string; bookmarked: boolean; notes?: string; createdAt: string; updatedAt: string }
export interface PdfPageSnapshot { id: string; bookId: string; pageNumber: number; imageBlob: Blob; imageHash: string; textExcerpt?: string; createdAt: string }
export interface CoinUploadRecord { id: string; title: string; notes?: string; fileName: string; imageBlob: Blob; imageHash: string; createdAt: string }
export interface MatchResult { snapshotId: string; bookId: string; pageNumber: number; score: number; reason: string; hashDistance: number }
'@ | Set-Content -Encoding UTF8 (Join-Path $src "types/pdf-library.ts")

@'
export function todayIso(){return new Date().toISOString()}
export function formatNumber(value?: number){if(typeof value!=="number"||Number.isNaN(value))return"—";return new Intl.NumberFormat("en-IN").format(value)}
export async function blobToDataUrl(blob: Blob){return await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=()=>reject(reader.error);reader.readAsDataURL(blob)})}
export function dataUrlToBlob(dataUrl: string){const [meta,base64]=dataUrl.split(",");const mime=meta.match(/data:(.*?);base64/)?.[1]??"image/png";const binary=atob(base64);const bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);return new Blob([bytes],{type:mime})}
'@ | Set-Content -Encoding UTF8 (Join-Path $src "lib/utils.ts")

@'
import Dexie,{type Table} from "dexie"
import type {CoinUploadRecord,PdfBookPageIndex,PdfBookRecord,PdfPageSnapshot} from "../types/pdf-library"
class CoinVaultDatabase extends Dexie{pdfBooks!:Table<PdfBookRecord,string>;pdfBookPages!:Table<PdfBookPageIndex,string>;pdfPageSnapshots!:Table<PdfPageSnapshot,string>;coinUploads!:Table<CoinUploadRecord,string>;constructor(){super("coinVaultDb");this.version(1).stores({pdfBooks:"id,title,region,totalPages,updatedAt",pdfBookPages:"id,bookId,pageNumber,bookmarked,updatedAt",pdfPageSnapshots:"id,bookId,pageNumber,createdAt",coinUploads:"id,title,createdAt"})}}
export const db=new CoinVaultDatabase()
'@ | Set-Content -Encoding UTF8 (Join-Path $src "lib/db.ts")

@'
import * as pdfjsLib from "pdfjs-dist"
pdfjsLib.GlobalWorkerOptions.workerSrc=new URL("pdfjs-dist/build/pdf.worker.mjs",import.meta.url).toString()
export async function loadPdfDocument(file: File|Blob){const arrayBuffer=await file.arrayBuffer();return pdfjsLib.getDocument({data:arrayBuffer}).promise}
export async function extractPdfPages(file: File|Blob){const pdf=await loadPdfDocument(file);const pages=[];for(let pageNumber=1;pageNumber<=pdf.numPages;pageNumber++){const page=await pdf.getPage(pageNumber);const textContent=await page.getTextContent();const text=textContent.items.map((item)=>("str" in item?item.str:"")).join(" ").replace(/\s+/g," ").trim();pages.push({pageNumber,text})}return{totalPages:pdf.numPages,pages}}
export async function renderPdfPageToDataUrl(file: File|Blob,pageNumber: number,scale=1.4){const pdf=await loadPdfDocument(file);const page=await pdf.getPage(pageNumber);const viewport=page.getViewport({scale});const canvas=document.createElement("canvas");const ctx=canvas.getContext("2d");if(!ctx)throw new Error("Canvas context unavailable");canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);await page.render({canvasContext:ctx,viewport}).promise;return canvas.toDataURL("image/png")}
'@ | Set-Content -Encoding UTF8 (Join-Path $src "lib/pdf.ts")

@'
export async function phashFromImageElement(image: HTMLImageElement){const canvas=document.createElement("canvas");canvas.width=32;canvas.height=32;const ctx=canvas.getContext("2d");if(!ctx)throw new Error("Canvas context unavailable");ctx.drawImage(image,0,0,32,32);const data=ctx.getImageData(0,0,32,32).data;const gray=new Float64Array(32*32);for(let i=0;i<gray.length;i++){const idx=i*4;gray[i]=0.299*data[idx]+0.587*data[idx+1]+0.114*data[idx+2]}const avg=gray.reduce((a,b)=>a+b,0)/gray.length;let bits="";for(let i=0;i<gray.length;i++)bits+=gray[i]>avg?"1":"0";return bits}
export function hammingDistance(a: string,b: string){const len=Math.min(a.length,b.length);let d=Math.abs(a.length-b.length);for(let i=0;i<len;i++)if(a[i]!==b[i])d++;return d}
export function similarityScoreFromDistance(distance: number,maxDistance = 64){const clamped=Math.min(Math.max(distance,0),maxDistance);return Math.max(0,100-Math.round((clamped/maxDistance)*100))}
'@ | Set-Content -Encoding UTF8 (Join-Path $src "lib/phash.ts")

@'
import { hammingDistance, similarityScoreFromDistance } from "./phash"
import type {CoinUploadRecord,MatchResult,PdfBookPageIndex,PdfBookRecord,PdfPageSnapshot} from "../types/pdf-library"
function tokenize(value: string){return value.toLowerCase().replace(/[^a-z0-9\s]/g," ").split(/\s+/).filter((p)=>p.length>2)}
export function scoreMatches(params:{query: string; books: PdfBookRecord[]; pages: PdfBookPageIndex[]; snapshots: PdfPageSnapshot[]; uploads: CoinUploadRecord[]}){const {query,books,pages,snapshots,uploads}=params;const tokens=new Set(tokenize(query));const upload=uploads[0];if(upload){for(const token of tokenize(upload.title+" "+(upload.notes??"")))tokens.add(token)}if(!tokens.size)return [];const pageMap=new Map(pages.map((page)=>[`${page.bookId}:${page.pageNumber}`,page]));return snapshots.map((snapshot)=>{const page=pageMap.get(`${snapshot.bookId}:${snapshot.pageNumber}`);const book=books.find((item)=>item.id===snapshot.bookId);const haystack=`${book?.title??""} ${book?.region??""} ${(book?.tags??[]).join(" ")} ${page?.text??""} ${snapshot.textExcerpt??""}`.toLowerCase();let textScore=0;for(const token of tokens) if(haystack.includes(token)) textScore += token.length > 4 ? 18 : 10;const distance=hammingDistance(upload?.imageHash??"", snapshot.imageHash);const imageScore=similarityScoreFromDistance(distance);const finalScore=Math.round(textScore*0.55 + imageScore*0.45 + (page?.bookmarked?5:0));return {snapshotId:snapshot.id,bookId:snapshot.bookId,pageNumber:snapshot.pageNumber,score:finalScore,reason:page?.text.slice(0,180)||book?.title||"Reference snapshot",hashDistance:distance}}).filter((item)=>item.score>0).sort((a,b)=>b.score-a.score).slice(0,30) as MatchResult[]}
'@ | Set-Content -Encoding UTF8 (Join-Path $src "lib/matching.ts")

@'
import { useLiveQuery } from "dexie-react-hooks"
import { db } from "../lib/db"
import type {CoinUploadRecord,PdfBookPageIndex,PdfBookRecord,PdfPageSnapshot} from "../types/pdf-library"
export function usePdfLibrary(){const books=useLiveQuery(()=>db.pdfBooks.orderBy("updatedAt").reverse().toArray(),[]);const pages=useLiveQuery(()=>db.pdfBookPages.toArray(),[]);const snapshots=useLiveQuery(()=>db.pdfPageSnapshots.toArray(),[]);const coinUploads=useLiveQuery(()=>db.coinUploads.orderBy("createdAt").reverse().toArray(),[]);async function addBook(book: PdfBookRecord){await db.pdfBooks.put(book)}async function addPages(items: PdfBookPageIndex[]){if(items.length)await db.pdfBookPages.bulkPut(items)}async function addSnapshot(snapshot: PdfPageSnapshot){await db.pdfPageSnapshots.put(snapshot)}async function toggleBookmark(pageId: string,bookmarked: boolean){await db.pdfBookPages.update(pageId,{bookmarked,updatedAt:new Date().toISOString()})}async function updatePageNotes(pageId: string,notes: string){await db.pdfBookPages.update(pageId,{notes:notes||undefined,updatedAt:new Date().toISOString()})}async function addCoinUpload(upload: CoinUploadRecord){await db.coinUploads.put(upload)}async function deleteBook(id: string){await db.pdfBooks.delete(id);const pagesForBook=await db.pdfBookPages.where("bookId").equals(id).toArray();const snapshotsForBook=await db.pdfPageSnapshots.where("bookId").equals(id).toArray();await db.pdfBookPages.bulkDelete(pagesForBook.map((page)=>page.id));await db.pdfPageSnapshots.bulkDelete(snapshotsForBook.map((snapshot)=>snapshot.id))}return {books:books??[],pages:pages??[],snapshots:snapshots??[],coinUploads:coinUploads??[],addBook,addPages,addSnapshot,toggleBookmark,updatePageNotes,addCoinUpload,deleteBook}}
'@ | Set-Content -Encoding UTF8 (Join-Path $src "hooks/usePdfLibrary.ts")

@'
import { useState } from "react"
import { extractPdfPages, renderPdfPageToDataUrl } from "../../lib/pdf"
import { blobToDataUrl, todayIso } from "../../lib/utils"
import { phashFromImageElement } from "../../lib/phash"
import type { PdfBookPageIndex, PdfBookRecord, PdfPageSnapshot } from "../../types/pdf-library"
interface Props { onAddBook: (book: PdfBookRecord)=>Promise<void>; onAddPages: (pages: PdfBookPageIndex[])=>Promise<void>; onAddSnapshot: (snapshot: PdfPageSnapshot)=>Promise<void> }
export function PdfBookUploadForm({onAddBook,onAddPages,onAddSnapshot}: Props){const [title,setTitle]=useState("");const [region,setRegion]=useState("");const [notes,setNotes]=useState("");const [tags,setTags]=useState("");const [file,setFile]=useState<File>();const [status,setStatus]=useState("");const [busy,setBusy]=useState(false);async function handleSubmit(event: React.FormEvent<HTMLFormElement>){event.preventDefault();if(!title.trim()||!file||busy)return;setBusy(true);try{setStatus("Reading PDF and indexing pages...");const extracted=await extractPdfPages(file);const timestamp=todayIso();const bookId=crypto.randomUUID();await onAddBook({id:bookId,title:title.trim(),region:region.trim()||undefined,notes:notes.trim()||undefined,tags:tags.split(",").map((item)=>item.trim()).filter(Boolean),fileName:file.name,pdfBlob:file,totalPages:extracted.totalPages,createdAt:timestamp,updatedAt:timestamp});const firstPages=extracted.pages.slice(0,Math.min(8,extracted.pages.length));for(const page of firstPages){const renderUrl=await renderPdfPageToDataUrl(file,page.pageNumber,1.25);const img=new Image();await new Promise<void>((resolve,reject)=>{img.onload=()=>resolve();img.onerror=()=>reject(new Error("Image load failed"));img.src=renderUrl});const imageHash=await phashFromImageElement(img);const blob=await fetch(renderUrl).then((r)=>r.blob());await onAddSnapshot({id:crypto.randomUUID(),bookId,pageNumber:page.pageNumber,imageBlob:blob,imageHash,textExcerpt:page.text.slice(0,500),createdAt:timestamp})}await onAddPages(extracted.pages.map((page)=>({id:crypto.randomUUID(),bookId,pageNumber:page.pageNumber,text:page.text,bookmarked:false,notes:undefined,createdAt:timestamp,updatedAt:timestamp})));setTitle("");setRegion("");setNotes("");setTags("");setFile(undefined);setStatus(`Imported ${extracted.totalPages} pages and generated automatic snapshots for the first ${firstPages.length} pages.`)}catch(error){console.error(error);setStatus("Failed to import PDF. Check browser console.")}finally{setBusy(false)}}return <form onSubmit={handleSubmit} className="card stack"><div><p className="eyebrow">PDF library</p><h2>Import full reference book</h2><p className="muted">Upload entire catalog PDFs. The first pages are automatically rendered as snapshots and hashed for matching.</p></div>{status?<div className="status-box" style={{padding:16}}>{status}</div>:null}<div className="form-grid"><input className="input" value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Book title" /><input className="input" value={region} onChange={(e)=>setRegion(e.target.value)} placeholder="Region" /><input className="input" value={tags} onChange={(e)=>setTags(e.target.value)} placeholder="Tags, comma separated" /><textarea className="textarea" value={notes} onChange={(e)=>setNotes(e.target.value)} placeholder="Notes" /><input className="file-input" type="file" accept="application/pdf" onChange={(e)=>setFile(e.target.files?.[0])} /></div><div className="actions-row"><button className="btn btn-primary" type="submit" disabled={busy}>{busy?"Importing…":"Import PDF book"}</button></div></form>}
'@ | Set-Content -Encoding UTF8 (Join-Path $src "components/reference/PdfBookUploadForm.tsx")

@'
import { useMemo, useState } from "react"
import type { PdfBookPageIndex, PdfBookRecord } from "../../types/pdf-library"
interface Props { books: PdfBookRecord[]; pages: PdfBookPageIndex[] }
export function PdfSearchPanel({books,pages}: Props){const [query,setQuery]=useState("");const results=useMemo(()=>{const normalized=query.trim().toLowerCase();if(!normalized)return[];return pages.filter((page)=>page.text.toLowerCase().includes(normalized)).slice(0,25).map((page)=>({page,book:books.find((book)=>book.id===page.bookId)}))},[books,pages,query]);return <section className="panel stack"><div><p className="eyebrow">Search</p><h2>Search imported books</h2><p className="muted">Query the locally indexed page text from every uploaded PDF.</p></div><input className="input" value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search by coin name, ruler, mint, year, denomination..." />{query.trim()?<div className="results-grid">{results.length?results.map(({page,book})=><article key={page.id} className="result-item"><p className="eyebrow" style={{marginBottom:8}}>{book?.title??"Unknown book"} · Page {page.pageNumber}</p><p className="muted small" style={{marginBottom:0}}>{page.text.slice(0,420)||"No extracted text found on this page."}</p></article>):<div className="empty-state" style={{padding:20}}>No matching pages found.</div>}</div>:null}</section>}
'@ | Set-Content -Encoding UTF8 (Join-Path $src "components/reference/PdfSearchPanel.tsx")

@'
import type { PdfBookPageIndex, PdfBookRecord, PdfPageSnapshot } from "../../types/pdf-library"
interface Props { books: PdfBookRecord[]; pages: PdfBookPageIndex[]; snapshots: PdfPageSnapshot[]; onDelete: (id: string)=>Promise<void> }
export function PdfBookList({books,pages,snapshots,onDelete}: Props){if(!books.length)return <section className="empty-state" style={{padding:28}}>No PDF books imported yet.</section>;return <div className="stack">{books.map((book)=>{const indexedPages=pages.filter((page)=>page.bookId===book.id);const searchablePages=indexedPages.filter((page)=>page.text.trim().length>0).length;const bookmarkedPages=indexedPages.filter((page)=>page.bookmarked).length;const snapshotCount=snapshots.filter((snapshot)=>snapshot.bookId===book.id).length;return <article key={book.id} className="book-card stack"><div style={{display:"flex",justifyContent:"space-between",gap:16,alignItems:"start"}}><div><h3>{book.title}</h3><p className="muted small">{[book.region,book.fileName,`${book.totalPages} total pages`,`${searchablePages} searchable`,`${bookmarkedPages} bookmarked`,`${snapshotCount} snapshots`].filter(Boolean).join(" · ")}</p></div><button className="btn btn-secondary" type="button" onClick={()=>onDelete(book.id)}>Delete</button></div>{book.tags.length?<div className="pill-row">{book.tags.map((tag)=><span className="pill" key={tag}>{tag}</span>)}</div>:null}{book.notes?<p className="muted small">{book.notes}</p>:null}</article>})}</div>}
'@ | Set-Content -Encoding UTF8 (Join-Path $src "components/reference/PdfBookList.tsx")

@'
import { useMemo, useState } from "react"
import { renderPdfPageToDataUrl } from "../../lib/pdf"
import { dataUrlToBlob } from "../../lib/utils"
import { phashFromImageElement } from "../../lib/phash"
import type { PdfBookPageIndex, PdfBookRecord, PdfPageSnapshot } from "../../types/pdf-library"
interface Props { books: PdfBookRecord[]; pages: PdfBookPageIndex[]; snapshots: PdfPageSnapshot[]; onToggleBookmark: (pageId: string, bookmarked: boolean)=>Promise<void>; onSaveNotes: (pageId: string, notes: string)=>Promise<void>; onAddSnapshot: (snapshot: PdfPageSnapshot)=>Promise<void> }
export function PageWorkbench({books,pages,snapshots,onToggleBookmark,onSaveNotes,onAddSnapshot}: Props){const [selectedBookId,setSelectedBookId]=useState("");const [selectedPageId,setSelectedPageId]=useState("");const [draftNotes,setDraftNotes]=useState("");const [previewUrl,setPreviewUrl]=useState("");const [status,setStatus]=useState("");const [busy,setBusy]=useState(false);const filteredPages=useMemo(()=>pages.filter((page)=>!selectedBookId||page.bookId===selectedBookId),[pages,selectedBookId]);const selectedPage=useMemo(()=>filteredPages.find((page)=>page.id===selectedPageId),[filteredPages,selectedPageId]);const selectedBook=useMemo(()=>books.find((book)=>book.id===(selectedPage?.bookId||selectedBookId)),[books,selectedBookId,selectedPage]);const selectedBookSnapshots=useMemo(()=>snapshots.filter((snapshot)=>snapshot.bookId===selectedBook?.id),[selectedBook?.id,snapshots]);async function handlePreview(){if(!selectedBook||!selectedPage)return;setBusy(true);setStatus("Rendering page preview...");try{const dataUrl=await renderPdfPageToDataUrl(selectedBook.pdfBlob,selectedPage.pageNumber,1.1);setPreviewUrl(dataUrl);setDraftNotes(selectedPage.notes??"");setStatus("Preview ready.")}catch(error){console.error(error);setStatus("Could not render preview.")}finally{setBusy(false)}}async function handleSnapshot(){if(!selectedBook||!selectedPage||!previewUrl)return;const snapshotExists=snapshots.some((item)=>item.bookId===selectedBook.id&&item.pageNumber===selectedPage.pageNumber);if(snapshotExists){setStatus("Snapshot already exists for this page.");return}const img=new Image();await new Promise<void>((resolve,reject)=>{img.onload=()=>resolve();img.onerror=()=>reject(new Error("Image load failed"));img.src=previewUrl});const imageHash=await phashFromImageElement(img);await onAddSnapshot({id:crypto.randomUUID(),bookId:selectedBook.id,pageNumber:selectedPage.pageNumber,imageBlob:dataUrlToBlob(previewUrl),imageHash,textExcerpt:selectedPage.text.slice(0,500),createdAt:new Date().toISOString()});setStatus("Snapshot saved.")}async function handleSaveNotes(){if(!selectedPage)return;await onSaveNotes(selectedPage.id,draftNotes);setStatus("Page notes saved.")}async function handleToggleBookmark(){if(!selectedPage)return;await onToggleBookmark(selectedPage.id,!selectedPage.bookmarked);setStatus(selectedPage.bookmarked?"Bookmark removed.":"Page bookmarked.")}return <section className="panel stack"><div><p className="eyebrow">Workbench</p><h2>Book pages and snapshots</h2><p className="muted">Choose a book, open a page, add notes, bookmark important pages, and save snapshot images for later matching.</p></div><div className="form-grid"><select className="select" value={selectedBookId} onChange={(e)=>{setSelectedBookId(e.target.value);setSelectedPageId("");setPreviewUrl("")}}><option value="">Select book</option>{books.map((book)=><option key={book.id} value={book.id}>{book.title}</option>)}</select><select className="select" value={selectedPageId} onChange={(e)=>{setSelectedPageId(e.target.value);setPreviewUrl("")}} disabled={!selectedBookId}><option value="">Select page</option>{filteredPages.slice(0,1000).map((page)=><option key={page.id} value={page.id}>Page {page.pageNumber} {page.bookmarked?"★":""}</option>)}</select></div><div className="actions-row"><button className="btn btn-primary" type="button" onClick={handlePreview} disabled={!selectedBook||!selectedPage||busy}>Render preview</button><button className="btn btn-soft" type="button" onClick={handleToggleBookmark} disabled={!selectedPage}>{selectedPage?.bookmarked?"Remove bookmark":"Bookmark page"}</button><button className="btn btn-secondary" type="button" onClick={handleSnapshot} disabled={!previewUrl}>Save snapshot</button></div>{status?<div className="status-box" style={{padding:14}}>{status}</div>:null}{selectedPage?<><div className="kpi-row"><div className="kpi"><div className="muted small">Page number</div><div className="kpi-value">{selectedPage.pageNumber}</div></div><div className="kpi"><div className="muted small">Bookmarked</div><div className="kpi-value">{selectedPage.bookmarked?"Yes":"No"}</div></div><div className="kpi"><div className="muted small">Snapshots for book</div><div className="kpi-value">{selectedBookSnapshots.length}</div></div></div><div className="page-preview">{previewUrl?<img src={previewUrl} alt="Selected PDF page preview" className="snapshot-image" />:<p className="muted small">Render a page preview to inspect layout before saving a snapshot.</p>}</div><article className="result-item"><p className="eyebrow" style={{marginBottom:8}}>Extracted text</p><p className="muted small" style={{marginBottom:0}}>{selectedPage.text||"No extracted text on this page."}</p></article><textarea className="textarea" value={draftNotes} onChange={(e)=>setDraftNotes(e.target.value)} placeholder="Searchable notes for this page" /><div className="actions-row"><button className="btn btn-primary" type="button" onClick={handleSaveNotes}>Save page notes</button></div></>:null}</section>}
'@ | Set-Content -Encoding UTF8 (Join-Path $src "components/reference/PageWorkbench.tsx")

@'
import { useMemo, useState } from "react"
import { blobToDataUrl, todayIso } from "../../lib/utils"
import { phashFromImageElement } from "../../lib/phash"
import { scoreMatches } from "../../lib/matching"
import type { CoinUploadRecord, PdfBookPageIndex, PdfBookRecord, PdfPageSnapshot } from "../../types/pdf-library"
interface Props { books: PdfBookRecord[]; pages: PdfBookPageIndex[]; snapshots: PdfPageSnapshot[]; coinUploads: CoinUploadRecord[]; onAddUpload: (upload: CoinUploadRecord)=>Promise<void> }
export function CoinMatchLab({books,pages,snapshots,coinUploads,onAddUpload}: Props){const [title,setTitle]=useState("");const [notes,setNotes]=useState("");const [file,setFile]=useState<File>();const [query,setQuery]=useState("");const [selectedUploadId,setSelectedUploadId]=useState("");const [status,setStatus]=useState("");const selectedUpload=useMemo(()=>coinUploads.find((item)=>item.id===selectedUploadId) ?? coinUploads[0], [coinUploads,selectedUploadId]);const matches=useMemo(()=>scoreMatches({query,books,pages,snapshots,uploads:selectedUpload?[selectedUpload]:[]}),[query,books,pages,snapshots,selectedUpload]);async function handleUpload(event: React.FormEvent<HTMLFormElement>){event.preventDefault();if(!file||!title.trim())return;const imageUrl=await blobToDataUrl(file);const img=new Image();await new Promise<void>((resolve,reject)=>{img.onload=()=>resolve();img.onerror=()=>reject(new Error("Image load failed"));img.src=imageUrl});const imageHash=await phashFromImageElement(img);await onAddUpload({id:crypto.randomUUID(),title:title.trim(),notes:notes.trim()||undefined,fileName:file.name,imageBlob:file,imageHash,createdAt:todayIso()});setTitle("");setNotes("");setFile(undefined);setStatus("Coin image uploaded and hashed.")}return <section className="panel stack"><div><p className="eyebrow">Coin match lab</p><h2>Upload coin images and compare</h2><p className="muted">Uploads are hashed in-browser, then compared against stored page snapshots with text scoring mixed into the final ranking.</p></div><form onSubmit={handleUpload} className="stack"><input className="input" value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Coin title or short label" /><textarea className="textarea" value={notes} onChange={(e)=>setNotes(e.target.value)} placeholder="Visible text, ruler, mint, date, denomination, symbols..." /><input className="file-input" type="file" accept="image/*" onChange={(e)=>setFile(e.target.files?.[0])} /><div className="actions-row"><button className="btn btn-primary" type="submit">Save coin upload</button></div></form>{status?<div className="status-box" style={{padding:14}}>{status}</div>:null}<select className="select" value={selectedUploadId} onChange={(e)=>setSelectedUploadId(e.target.value)}><option value="">Use latest upload</option>{coinUploads.map((upload)=><option key={upload.id} value={upload.id}>{upload.title}</option>)}</select>{selectedUpload?<div className="result-item"><p className="eyebrow" style={{marginBottom:8}}>Selected upload</p><img src={URL.createObjectURL(selectedUpload.imageBlob)} alt={selectedUpload.title} className="snapshot-image" /><p className="muted small" style={{marginTop:12,marginBottom:0}}>{selectedUpload.title}{selectedUpload.notes?` · ${selectedUpload.notes}`:""}</p></div>:null}<input className="input" value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Enter match query: george vi one rupee india 1944 tiger" /><div className="results-grid">{matches.length?matches.map((match)=>{const snapshot=snapshots.find((item)=>item.id===match.snapshotId);const book=books.find((item)=>item.id===match.bookId);return <article key={match.snapshotId} className="result-item"><p className="eyebrow" style={{marginBottom:8}}>{book?.title??"Unknown book"} · Page {match.pageNumber}</p><p className="score">Score: {match.score} · Hash distance: {match.hashDistance}</p>{snapshot?<img src={URL.createObjectURL(snapshot.imageBlob)} alt={`Snapshot for page ${match.pageNumber}`} className="snapshot-image" />:null}<p className="muted small" style={{marginTop:12,marginBottom:0}}>{match.reason}</p></article>}):<div className="empty-state" style={{padding:20}}>Save snapshots and enter a query to see candidate matches.</div>}</div></section>}
'@ | Set-Content -Encoding UTF8 (Join-Path $src "components/reference/CoinMatchLab.tsx")

@'
import { PdfBookList } from "../components/reference/PdfBookList"
import { PdfBookUploadForm } from "../components/reference/PdfBookUploadForm"
import { PdfSearchPanel } from "../components/reference/PdfSearchPanel"
import { PageWorkbench } from "../components/reference/PageWorkbench"
import { CoinMatchLab } from "../components/reference/CoinMatchLab"
import { usePdfLibrary } from "../hooks/usePdfLibrary"
export function PdfLibraryPage(){const {books,pages,snapshots,coinUploads,addBook,addPages,addSnapshot,toggleBookmark,updatePageNotes,addCoinUpload,deleteBook}=usePdfLibrary();const bookmarkedCount=pages.filter((page)=>page.bookmarked).length;return <main className="page-shell"><div className="container"><section className="hero"><p className="eyebrow">PDF reference library</p><h1>Import, index, search, snapshot, compare</h1><p className="muted">This build is ready for deployment: upload full coin-reference PDFs, index every page locally, search across book text, bookmark important pages, save page snapshots, upload coin images, and rank snapshot matches.</p><div className="kpi-row"><div className="kpi"><div className="muted small">Books</div><div className="kpi-value">{books.length}</div></div><div className="kpi"><div className="muted small">Indexed pages</div><div className="kpi-value">{pages.length}</div></div><div className="kpi"><div className="muted small">Bookmarked pages</div><div className="kpi-value">{bookmarkedCount}</div></div><div className="kpi"><div className="muted small">Snapshots</div><div className="kpi-value">{snapshots.length}</div></div></div></section><section className="two-col"><PdfBookUploadForm onAddBook={addBook} onAddPages={addPages} onAddSnapshot={addSnapshot} /><PdfSearchPanel books={books} pages={pages} /></section><section className="three-col"><PageWorkbench books={books} pages={pages} snapshots={snapshots} onToggleBookmark={toggleBookmark} onSaveNotes={updatePageNotes} onAddSnapshot={addSnapshot} /><CoinMatchLab books={books} pages={pages} snapshots={snapshots} coinUploads={coinUploads} onAddUpload={addCoinUpload} /></section><section className="stack"><div><h2>Imported books</h2><p className="muted">Each uploaded PDF is stored locally in IndexedDB with page-level extracted text and automatic snapshots for the first pages.</p></div><PdfBookList books={books} pages={pages} snapshots={snapshots} onDelete={deleteBook} /></section></div></main>}
'@ | Set-Content -Encoding UTF8 (Join-Path $src "pages/PdfLibraryPage.tsx")

Write-Host "Done. Now run: npm install; npm run build; vercel --prod"