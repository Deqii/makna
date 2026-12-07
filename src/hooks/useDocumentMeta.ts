import { useEffect } from 'react';

type DocumentMeta = {
  title: string;
  description?: string;
};

export function useDocumentMeta({ title, description }: DocumentMeta) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    const existingMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = existingMeta?.getAttribute('content') ?? null;
    let createdMeta: HTMLMetaElement | null = null;

    if (description !== undefined) {
      const meta = existingMeta ?? document.createElement('meta');
      if (!existingMeta) {
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
        createdMeta = meta;
      }
      meta.setAttribute('content', description);
    }

    return () => {
      document.title = previousTitle;

      if (description === undefined) {
        return;
      }

      if (createdMeta) {
        createdMeta.remove();
      } else if (existingMeta) {
        existingMeta.setAttribute('content', previousDescription ?? '');
      }
    };
  }, [title, description]);
}
