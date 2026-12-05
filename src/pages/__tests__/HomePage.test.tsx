import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { HomePage } from '../HomePage';

function mockMatchMedia({ desktop = false, reducedMotion = false } = {}) {
  const matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query.includes('min-width: 1024px')
      ? desktop
      : query.includes('prefers-reduced-motion')
        ? reducedMotion
        : false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));

  window.matchMedia = matchMedia as unknown as typeof window.matchMedia;

  return matchMedia;
}

function LocationProbe() {
  const location = useLocation();
  return <p data-testid="location">{location.pathname}</p>;
}

function renderHomePage() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <HomePage />
      <LocationProbe />
    </MemoryRouter>,
  );
}

function getStage(container: HTMLElement) {
  const stage = container.querySelector<HTMLElement>('.stage');
  if (!stage) {
    throw new Error('Stage tidak ditemukan');
  }
  return within(stage);
}

beforeEach(() => {
  window.localStorage.clear();
  mockMatchMedia();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('HomePage', () => {
  it('menampilkan hero, Basmalah per kata, dan CTA utama', () => {
    const { container } = renderHomePage();

    expect(screen.getByRole('heading', { name: 'Pahami setiap bacaan sholat' })).toBeInTheDocument();

    const words = container.querySelectorAll('.hero .ar [data-word]');
    expect(words).toHaveLength(4);

    expect(screen.getByRole('link', { name: /Mulai dari Iftitah/ })).toHaveAttribute(
      'href',
      '/bacaan/iftitah',
    );
    expect(screen.getByRole('link', { name: 'Tentang situs' })).toHaveAttribute(
      'href',
      '/tentang',
    );
  });

  it('menampilkan tiga kartu fitur', () => {
    renderHomePage();

    expect(screen.getByText('Arab jelas')).toBeInTheDocument();
    expect(screen.getByText('Mode latihan')).toBeInTheDocument();
    expect(screen.getByText('Tema malam')).toBeInTheDocument();
  });

  it('menampilkan panggung langkah default dan 11 langkah pada jalur', () => {
    const { container } = renderHomePage();
    const stage = getStage(container);

    expect(stage.getByText('Langkah 1 dari 11')).toBeInTheDocument();
    expect(stage.getByRole('heading', { name: 'Iftitah' })).toBeInTheDocument();

    const list = screen.getByRole('list', { name: 'Urutan 11 langkah sholat' });
    expect(within(list).getAllByRole('listitem')).toHaveLength(11);
  });

  it('mengganti isi panggung tanpa reload saat nomor langkah diklik di desktop', async () => {
    mockMatchMedia({ desktop: true });
    const user = userEvent.setup();
    const { container } = renderHomePage();

    const list = screen.getByRole('list', { name: 'Urutan 11 langkah sholat' });
    await user.click(within(list).getByRole('link', { name: /Al-Fatihah/ }));

    expect(getStage(container).getByRole('heading', { name: 'Al-Fatihah' })).toBeInTheDocument();
    expect(getStage(container).getByText('Langkah 2 dari 11')).toBeInTheDocument();
    expect(screen.getByTestId('location')).toHaveTextContent('/');
  });

  it('berpindah langkah lewat tombol panah panggung', async () => {
    mockMatchMedia({ desktop: true });
    const user = userEvent.setup();
    const { container } = renderHomePage();

    await user.click(screen.getByRole('button', { name: 'Langkah berikutnya' }));
    expect(getStage(container).getByRole('heading', { name: 'Al-Fatihah' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Langkah sebelumnya' }));
    expect(getStage(container).getByRole('heading', { name: 'Iftitah' })).toBeInTheDocument();
  });

  it('membuka halaman bacaan saat langkah diklik di mobile', async () => {
    mockMatchMedia({ desktop: false });
    const user = userEvent.setup();
    renderHomePage();

    const list = screen.getByRole('list', { name: 'Urutan 11 langkah sholat' });
    await user.click(within(list).getByRole('link', { name: /Surat pendek/ }));

    expect(screen.getByTestId('location')).toHaveTextContent('/bacaan/surat-pendek');
  });
});
