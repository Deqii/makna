import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { PrefsProvider } from '../../context/PrefsContext';
import type { Bacaan, Bagian } from '../../types/content';
import { NotesSidebar } from '../NotesSidebar';

const BACAAN: Bacaan = {
  slug: 'al-fatihah',
  urutan: 2,
  judul: 'Al-Fatihah',
  ringkasan: 'Ringkasan.',
  kapan: 'Dibaca setiap rakaat.',
  pembuka: 'الْحَمْدُ لِلَّهِ',
  varian: [
    {
      id: 'al-fatihah',
      label: 'Al-Fatihah',
      bagian: [{ arab: 'ا', latin: 'a', arti: 'a' }],
    },
  ],
  status: 'draf',
  diperbarui: '2026-12-05',
};

const BAGIAN: Bagian = {
  arab: 'ا',
  latin: 'a',
  arti: 'a',
  catatanFikih: 'Basmalah dihitung ayat pertama oleh mazhab Syafi’i.',
  rujukan: [
    { jenis: 'quran', teks: 'QS. Al-Fatihah: 1' },
    { jenis: 'lainnya', teks: 'Kemenag', url: 'https://example.com' },
  ],
};

function renderSidebar(bagian: Bagian, bacaan: Bacaan = BACAAN) {
  return render(
    <PrefsProvider>
      <NotesSidebar bacaan={bacaan} bagian={bagian} />
    </PrefsProvider>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
});

describe('NotesSidebar', () => {
  it('menampilkan rujukan, catatan fikih, dan mode latihan', () => {
    renderSidebar(BAGIAN);

    const notes = screen.getByLabelText('Catatan');
    expect(notes).toBeInTheDocument();
    expect(screen.getByText('QS. Al-Fatihah: 1')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Kemenag' })).toHaveAttribute(
      'href',
      'https://example.com',
    );
    expect(screen.getByText(/Basmalah dihitung ayat pertama/)).toBeInTheDocument();
    expect(screen.getByText('Mode latihan')).toBeInTheDocument();
  });

  it('tidak menampilkan kartu catatan fikih bila tidak ada', () => {
    renderSidebar({ ...BAGIAN, catatanFikih: undefined });

    expect(screen.queryByText('Catatan fikih')).not.toBeInTheDocument();
  });

  it('menampilkan fallback rujukan untuk draf tanpa rujukan', () => {
    renderSidebar({ ...BAGIAN, rujukan: [] });

    expect(
      screen.getByText('Rujukan akan dicantumkan setelah verifikasi sumber.'),
    ).toBeInTheDocument();
  });

  it('menghubungkan saklar mode latihan ke PrefsContext', async () => {
    const user = userEvent.setup();
    renderSidebar(BAGIAN);

    const latin = screen.getByRole('checkbox', { name: 'Sembunyikan latin' });
    const arti = screen.getByRole('checkbox', { name: 'Sembunyikan arti' });

    expect(latin).not.toBeChecked();
    expect(arti).not.toBeChecked();

    await user.click(latin);

    expect(latin).toBeChecked();
    expect(arti).not.toBeChecked();
  });
});
