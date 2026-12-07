import { cleanup, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import App from '../App';

beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState(null, '', '/');
});

afterEach(() => {
  cleanup();
});

function goTo(path: string) {
  window.history.replaceState(null, '', path);
  render(<App />);
}

describe('App routing', () => {
  it('merender Beranda pada rute /', () => {
    goTo('/');

    expect(
      screen.getByRole('heading', { name: 'Pahami setiap bacaan sholat' }),
    ).toBeInTheDocument();
  });

  it('mengalihkan /bacaan ke /bacaan/iftitah', async () => {
    goTo('/bacaan');

    await waitFor(() => expect(window.location.pathname).toBe('/bacaan/iftitah'));
  });

  it('mengalihkan URL lama /bacaan?langkah=2 ke /bacaan/al-fatihah', async () => {
    goTo('/bacaan?langkah=2');

    await waitFor(() => expect(window.location.pathname).toBe('/bacaan/al-fatihah'));
    expect(screen.getByRole('heading', { name: 'Al-Fatihah' })).toBeInTheDocument();
  });

  it('merender BacaanPage pada /bacaan/:slug', () => {
    goTo('/bacaan/salam');

    expect(screen.getByRole('heading', { name: 'Salam' })).toBeInTheDocument();
  });

  it('merender TentangPage pada rute /tentang', () => {
    goTo('/tentang');

    expect(
      screen.getByRole('heading', { name: 'Tentang Makna Sholat' }),
    ).toBeInTheDocument();
  });

  it('merender NotFoundPage dengan tautan kembali untuk rute yang tidak dikenal', () => {
    goTo('/tidak-ada');

    expect(
      screen.getByRole('heading', { name: 'Halaman tidak ditemukan' }),
    ).toBeInTheDocument();

    const main = within(screen.getByRole('main'));
    expect(main.getByRole('link', { name: 'Kembali ke beranda' })).toHaveAttribute('href', '/');
    expect(main.getByRole('link', { name: 'Mulai membaca' })).toHaveAttribute(
      'href',
      '/bacaan/iftitah',
    );
  });
});
