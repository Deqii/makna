import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { PrefsProvider } from '../../context/PrefsContext';
import { BacaanPage } from '../BacaanPage';

function renderBacaan(path: string) {
  return render(
    <PrefsProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/bacaan/:slug" element={<BacaanPage />} />
        </Routes>
      </MemoryRouter>
    </PrefsProvider>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
});

describe('BacaanPage', () => {
  it('merender rel langkah, artikel tengah, dan catatan kanan', () => {
    const { container } = renderBacaan('/bacaan/al-fatihah');

    expect(screen.getByLabelText('Alur sholat')).toBeInTheDocument();
    expect(container.querySelector('article#pg')).not.toBeNull();
    expect(screen.getByLabelText('Catatan')).toBeInTheDocument();

    const rail = screen.getByLabelText('Alur sholat');
    expect(within(rail).getByRole('link', { name: /Al-Fatihah/ })).toHaveAttribute(
      'aria-current',
      'step',
    );
  });

  it('menampilkan indikator langkah, judul, seg 11 langkah, dan chip ayat', () => {
    const { container } = renderBacaan('/bacaan/al-fatihah');

    expect(
      screen.getByText('Langkah 2 dari 11: Al-Fatihah'),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Al-Fatihah' })).toBeInTheDocument();

    expect(container.querySelectorAll('.seg i')).toHaveLength(11);
    expect(container.querySelectorAll('.seg i.on')).toHaveLength(2);

    expect(screen.getByRole('group', { name: 'Pilih ayat' })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /Ayat \d/ })).toHaveLength(7);
  });

  it('tidak menampilkan AyatChips untuk bacaan satu bagian', () => {
    renderBacaan('/bacaan/iftitah');

    expect(
      screen.queryByRole('group', { name: 'Pilih ayat' }),
    ).not.toBeInTheDocument();
  });

  it('merender halaman 404 untuk slug yang tidak dikenal', () => {
    renderBacaan('/bacaan/tidak-ada');

    expect(
      screen.getByRole('heading', { name: 'Halaman tidak ditemukan' }),
    ).toBeInTheDocument();
  });
});
