import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { getBacaanByUrutan } from '../../data';
import { StepPagination } from '../StepPagination';

afterEach(() => {
  cleanup();
});

function renderPagination(urutan: number) {
  const bacaan = getBacaanByUrutan(urutan);
  if (!bacaan) {
    throw new Error(`Bacaan urutan ${urutan} tidak ditemukan`);
  }

  return render(
    <MemoryRouter>
      <StepPagination bacaan={bacaan} />
    </MemoryRouter>,
  );
}

describe('StepPagination', () => {
  it('tidak menampilkan tombol Sebelumnya pada langkah pertama', () => {
    renderPagination(1);

    expect(screen.queryByText('Sebelumnya')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Berikutnya/ })).toHaveAttribute(
      'href',
      '/bacaan/al-fatihah',
    );
  });

  it('menampilkan tombol Sebelumnya dan Berikutnya pada langkah tengah', () => {
    renderPagination(6);

    expect(screen.getByRole('link', { name: /Sebelumnya/ })).toHaveAttribute(
      'href',
      '/bacaan/itidal',
    );
    expect(screen.getByRole('link', { name: /Berikutnya/ })).toHaveAttribute(
      'href',
      '/bacaan/duduk-antara-dua-sujud',
    );
  });

  it('menampilkan Selesai dan kembali ke daftar isi pada langkah terakhir', () => {
    renderPagination(11);

    expect(screen.getByText('Selesai')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Kembali ke daftar isi/ })).toHaveAttribute(
      'href',
      '/#alur',
    );
  });
});
