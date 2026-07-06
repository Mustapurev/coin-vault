export function todayIso(){return new Date().toISOString()}
export function formatNumber(value?: number){if(typeof value!=="number"||Number.isNaN(value))return"â€”";return new Intl.NumberFormat("en-IN").format(value)}
export async function blobToDataUrl(blob: Blob){return await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=()=>reject(reader.error);reader.readAsDataURL(blob)})}
export function dataUrlToBlob(dataUrl: string){const [meta,base64]=dataUrl.split(",");const mime=meta.match(/data:(.*?);base64/)?.[1]??"image/png";const binary=atob(base64);const bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);return new Blob([bytes],{type:mime})}
