import { cleanup, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { useDocumentMeta } from '../useDocumentMeta';

function MetaProbe({ title, description }: { title: string; description?: string }) {
  useDocumentMeta({ title, description });
  return null;
}

beforeEach(() => {
  document.title = 'Judul awal';
  document.head.querySelector('meta[name="description"]')?.remove();
});

afterEach(() => {
  cleanup();
});

describe('useDocumentMeta', () => {
  it('memperbarui document.title dan meta description saat dipasang', () => {
    render(
      <MetaProbe
        title="Tentang Makna Sholat"
        description="Tujuan, sumber, cara membaca latin, dan cara melaporkan koreksi."
      />,
    );

    expect(document.title).toBe('Tentang Makna Sholat');

    const meta = document.head.querySelector('meta[name="description"]');
    expect(meta).toHaveAttribute(
      'content',
      'Tujuan, sumber, cara membaca latin, dan cara melaporkan koreksi.',
    );
  });

  it('membuat meta description bila belum ada', () => {
    render(<MetaProbe title="Halaman" description="Deskripsi baru" />);

    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
  });

  it('mengembalikan title dan description semula saat dilepas', () => {
    const existing = document.createElement('meta');
    existing.setAttribute('name', 'description');
    existing.setAttribute('content', 'Deskripsi lama');
    document.head.appendChild(existing);

    const { unmount } = render(<MetaProbe title="Halaman" description="Deskripsi baru" />);

    expect(document.title).toBe('Halaman');

    unmount();

    expect(document.title).toBe('Judul awal');
    expect(document.head.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      'Deskripsi lama',
    );
  });
});
