import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PrefsProvider } from '../../context/PrefsContext';
import type { Bacaan, Bagian, Varian } from '../../types/content';
import { ReadingCard } from '../ReadingCard';

const BAGIAN: Bagian = {
  label: 'Ayat 1',
  nomor: 1,
  arab: 'بِسْمِ اللَّهِ',
  latin: 'Bismillāh',
  arti: 'Dengan nama Allah.',
  makna: 'Memulai dengan nama Allah.',
  catatanFikih: 'Catatan.',
  rujukan: [{ jenis: 'quran', teks: 'QS. Al-Fatihah: 1' }],
};

const BAGIAN_KEDUA: Bagian = {
  ...BAGIAN,
  label: 'Ayat 2',
  nomor: 2,
  arab: 'الْحَمْدُ لِلَّهِ',
  latin: 'Al-ḥamdu lillāh',
  arti: 'Segala puji bagi Allah.',
  makna: 'Pujian untuk Allah.',
  catatanFikih: undefined,
  rujukan: [{ jenis: 'quran', teks: 'QS. Al-Fatihah: 2' }],
};

const VARIAN: Varian = {
  id: 'al-fatihah',
  label: 'Al-Fatihah',
  bagian: [BAGIAN, BAGIAN_KEDUA],
};

const BACAAN: Bacaan = {
  slug: 'al-fatihah',
  urutan: 2,
  judul: 'Al-Fatihah',
  ringkasan: 'Ringkasan.',
  kapan: 'Dibaca setiap rakaat.',
  pembuka: 'الْحَمْدُ لِلَّهِ',
  varian: [VARIAN],
  status: 'draf',
  diperbarui: '2026-12-05',
};

type CardProps = {
  bagian?: Bagian;
  bagianIndex?: number;
  totalBagian?: number;
};

function renderCard({ bagian = BAGIAN, bagianIndex = 0, totalBagian = 2 }: CardProps = {}) {
  return render(
    <PrefsProvider>
      <ReadingCard
        bacaan={BACAAN}
        varian={VARIAN}
        bagian={bagian}
        bagianIndex={bagianIndex}
        totalBagian={totalBagian}
      />
    </PrefsProvider>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('ReadingCard', () => {
  it('merender teks Arab, latin, arti, dan kartu makna dengan rujukan', () => {
    renderCard();

    expect(screen.getByText('بِسْمِ اللَّهِ')).toBeInTheDocument();
    expect(screen.getByText('Bismillāh')).toBeInTheDocument();
    expect(screen.getByText('Dengan nama Allah.')).toBeInTheDocument();
    expect(screen.getByText('Memulai dengan nama Allah.')).toBeInTheDocument();
    expect(screen.getByText('QS. Al-Fatihah: 1')).toBeInTheDocument();
    expect(screen.getByText('Ayat 1 dari 2')).toBeInTheDocument();
  });

  it('menyalin arab + latin + arti dan menampilkan umpan balik centang', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    renderCard();
    await user.click(screen.getByRole('button', { name: 'Salin teks' }));

    expect(writeText).toHaveBeenCalledWith('بِسْمِ اللَّهِ\nBismillāh\nDengan nama Allah.');
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Tersalin' })).toBeInTheDocument(),
    );
    await waitFor(
      () => expect(screen.getByRole('button', { name: 'Salin teks' })).toBeInTheDocument(),
      { timeout: 2500 },
    );
  });

  it('menyembunyikan latin dan arti lewat tombol mode latihan lalu mengungkapnya', async () => {
    const user = userEvent.setup();
    renderCard();

    await user.click(screen.getByRole('button', { name: 'Sembunyikan latin dan arti' }));

    expect(screen.getByText('Bismillāh')).toHaveClass('blur');
    expect(screen.getByText('Dengan nama Allah.').closest('.arti')).toHaveClass('blur');

    screen.getByRole('button', { name: 'Tampilkan latin' }).focus();
    await user.keyboard('{Enter}');

    expect(screen.getByText('Bismillāh')).not.toHaveClass('blur');
    expect(screen.getByText('Dengan nama Allah.').closest('.arti')).toHaveClass('blur');

    await user.click(screen.getByRole('button', { name: 'Tampilkan arti' }));
    expect(screen.getByText('Dengan nama Allah.').closest('.arti')).not.toHaveClass('blur');
  });

  it('mereset status terungkap saat indeks bagian berubah', async () => {
    const user = userEvent.setup();
    const { rerender } = renderCard();

    await user.click(screen.getByRole('button', { name: 'Sembunyikan latin dan arti' }));
    await user.click(screen.getByRole('button', { name: 'Tampilkan latin' }));
    expect(screen.getByText('Bismillāh')).not.toHaveClass('blur');

    rerender(
      <PrefsProvider>
        <ReadingCard
          bacaan={BACAAN}
          varian={VARIAN}
          bagian={BAGIAN_KEDUA}
          bagianIndex={1}
          totalBagian={2}
        />
      </PrefsProvider>,
    );

    expect(screen.getByText('Al-ḥamdu lillāh')).toHaveClass('blur');
    expect(screen.getByRole('button', { name: 'Tampilkan latin' })).toBeInTheDocument();
  });
});
