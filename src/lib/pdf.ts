import pdfToText from 'react-pdftotext';

export async function extractPdfText(file: File) {
  return pdfToText(file);
}