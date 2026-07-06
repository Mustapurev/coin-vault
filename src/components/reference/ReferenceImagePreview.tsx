import { useEffect, useState } from 'react';
import { createObjectUrl } from '../../lib/image';

interface ReferenceImagePreviewProps {
  file?: Blob;
  alt: string;
}

export function ReferenceImagePreview({
  file,
  alt,
}: ReferenceImagePreviewProps) {
  const [url, setUrl] = useState<string>();

  useEffect(() => {
    if (!file) {
      setUrl(undefined);
      return;
    }

    const objectUrl = createObjectUrl(file);
    setUrl(objectUrl);

    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  if (!file || !url) {
    return (
      <div className="flex h-40 items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-stone-50 text-sm text-stone-500">
        No image uploaded
      </div>
    );
  }

  return (
    <img
      src={url}
      alt={alt}
      className="h-40 w-full rounded-2xl object-cover border border-stone-200"
    />
  );
}