import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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

describe('BacaanPage isi bacaan', () => {
  it('mengganti teks bacaan saat chip ayat dipilih', async () => {
    const user = userEvent.setup();
    renderBacaan('/bacaan/al-fatihah');

    expect(screen.getByText('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Ayat 2' }));

    expect(
      screen.getByText('الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ'),
    ).toBeInTheDocument();
    expect(
      screen.queryByText('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ'),
    ).not.toBeInTheDocument();
  });

  it('mereset status terungkap saat pindah ayat dalam mode latihan', async () => {
    const user = userEvent.setup();
    renderBacaan('/bacaan/al-fatihah');

    await user.click(screen.getByRole('checkbox', { name: 'Sembunyikan latin' }));

    expect(screen.getByText('Bismillāhir raḥmānir raḥīm.')).toHaveClass('blur');

    await user.click(screen.getByRole('button', { name: 'Ayat 2' }));
    await user.click(screen.getByRole('button', { name: 'Tampilkan latin' }));

    expect(
      screen.getByText('Al-ḥamdu lillāhi rabbil ʿālamīn.'),
    ).not.toHaveClass('blur');

    await user.click(screen.getByRole('button', { name: 'Ayat 3' }));

    expect(screen.getByText('Ar-raḥmānir raḥīm.')).toHaveClass('blur');
    expect(screen.getByRole('button', { name: 'Tampilkan latin' })).toBeInTheDocument();
  });
});
