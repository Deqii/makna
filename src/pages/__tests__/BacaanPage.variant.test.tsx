import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { PrefsProvider } from '../../context/PrefsContext';
import { BacaanPage } from '../BacaanPage';

const mocks = vi.hoisted(() => {
  const multi: import('../../types/content').Bacaan = {
    slug: 'multi',
    urutan: 1,
    judul: 'Bacaan Multi',
    ringkasan: 'Punya dua versi bacaan.',
    kapan: 'Kapan saja.',
    pembuka: 'ا',
    varian: [
      {
        id: 'versi-a',
        label: 'Versi A',
        bagian: [{ arab: 'a', latin: 'a', arti: 'a' }],
      },
      {
        id: 'versi-b',
        label: 'Versi B',
        bagian: [
          { arab: 'b', latin: 'b', arti: 'b' },
          { arab: 'b2', latin: 'b2', arti: 'b2' },
        ],
      },
    ],
    status: 'draf',
    diperbarui: '2026-12-05',
  };

  return { multi };
});

vi.mock('../../data', async (importOriginal) => {
  const original = await importOriginal<typeof import('../../data')>();

  return {
    ...original,
    ALL_BACAAN: [mocks.multi],
    getBacaanBySlug: (slug: string) => (slug === mocks.multi.slug ? mocks.multi : undefined),
  };
});

function HashProbe() {
  const location = useLocation();
  return <p data-testid="hash">{location.hash}</p>;
}

function renderBacaan(path: string) {
  return render(
    <PrefsProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/bacaan/:slug" element={<BacaanPage />} />
        </Routes>
        <HashProbe />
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

describe('BacaanPage varian', () => {
  it('memilih varian dari URL hash saat halaman dibuka', () => {
    renderBacaan('/bacaan/multi#versi-b');

    expect(screen.getByRole('button', { name: 'Versi B' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('memperbarui hash URL saat varian dipilih', async () => {
    const user = userEvent.setup();
    renderBacaan('/bacaan/multi');

    expect(screen.getByRole('button', { name: 'Versi A' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    await user.click(screen.getByRole('button', { name: 'Versi B' }));

    expect(screen.getByRole('button', { name: 'Versi B' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByTestId('hash')).toHaveTextContent('#versi-b');
  });
});
