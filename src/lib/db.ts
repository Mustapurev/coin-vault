import Dexie,{type Table} from "dexie"
import type {CoinUploadRecord,PdfBookPageIndex,PdfBookRecord,PdfPageSnapshot} from "../types/pdf-library"
class CoinVaultDatabase extends Dexie{pdfBooks!:Table<PdfBookRecord,string>;pdfBookPages!:Table<PdfBookPageIndex,string>;pdfPageSnapshots!:Table<PdfPageSnapshot,string>;coinUploads!:Table<CoinUploadRecord,string>;constructor(){super("coinVaultDb");this.version(1).stores({pdfBooks:"id,title,region,totalPages,updatedAt",pdfBookPages:"id,bookId,pageNumber,bookmarked,updatedAt",pdfPageSnapshots:"id,bookId,pageNumber,createdAt",coinUploads:"id,title,createdAt"})}}
export const db=new CoinVaultDatabase()
