export function createObjectUrl(file?: Blob | null) {
  if (!file) return undefined;
  return URL.createObjectURL(file);
}