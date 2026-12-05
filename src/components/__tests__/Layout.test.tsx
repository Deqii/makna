import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { PrefsProvider } from '../../context/PrefsContext';
import { Layout } from '../Layout';

function renderLayout(initialPath = '/') {
  return render(
    <PrefsProvider>
      <MemoryRouter initialEntries={[initialPath]}>
        <Layout>
          <p>Konten halaman</p>
        </Layout>
      </MemoryRouter>
    </PrefsProvider>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.dataset.theme = '';
  document.documentElement.dataset.size = '';
});

afterEach(() => {
  cleanup();
});

describe('Layout', () => {
  it('merender skip link yang menunjuk ke #main-content', () => {
    renderLayout();

    const skipLink = screen.getByText('Langsung ke konten utama');
    expect(skipLink).toHaveAttribute('href', '#main-content');
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
  });

  it('menandai link Tentang dengan aria-current=page pada rute /tentang', () => {
    renderLayout('/tentang');
    const nav = within(screen.getByRole('navigation', { name: 'Utama' }));

    expect(nav.getByRole('link', { name: 'Tentang' })).toHaveAttribute('aria-current', 'page');
    expect(nav.getByRole('link', { name: 'Alur sholat' })).not.toHaveAttribute('aria-current');
  });

  it('menandai link Alur sholat dengan aria-current=page pada rute /', () => {
    renderLayout('/');
    const nav = within(screen.getByRole('navigation', { name: 'Utama' }));

    expect(nav.getByRole('link', { name: 'Alur sholat' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(nav.getByRole('link', { name: 'Tentang' })).not.toHaveAttribute('aria-current');
  });

  it('menjeda bintang footer saat tombol Jeda bintang diaktifkan', async () => {
    const user = userEvent.setup();
    const { container } = renderLayout();

    const button = screen.getByRole('button', { name: 'Jeda bintang' });
    expect(button).toHaveAttribute('aria-pressed', 'false');

    await user.click(button);

    const footer = container.querySelector('footer.foot');
    expect(footer?.classList.contains('pz')).toBe(true);
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toHaveTextContent('Lanjutkan bintang');
  });

  it('merender tombol tema dan ukuran teks dengan aria-label yang benar', () => {
    renderLayout();

    expect(screen.getByRole('button', { name: 'Ganti tema' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ukuran teks Arab' })).toBeInTheDocument();
  });

  it('mengganti data-theme saat tombol tema diklik', async () => {
    const user = userEvent.setup();
    renderLayout();

    expect(document.documentElement.dataset.theme).toBe('light');

    await user.click(screen.getByRole('button', { name: 'Ganti tema' }));

    expect(document.documentElement.dataset.theme).toBe('light');

    await user.click(screen.getByRole('button', { name: 'Ganti tema' }));

    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('merender langit malam mobile dan desktop serta konten footer', () => {
    const { container } = renderLayout();

    expect(container.querySelector('.sky2.sk-m')).not.toBeNull();
    expect(container.querySelector('.sky2.sk-d')).not.toBeNull();
    expect(screen.getByText('Jelajahi')).toBeInTheDocument();
    expect(screen.getByText('Bantu kami')).toBeInTheDocument();
  });
});
