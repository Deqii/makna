import { act, cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { TentangPage } from '../TentangPage';

type TriggerEntry = {
  id: string;
  isIntersecting: boolean;
  intersectionRatio?: number;
};

class MockIntersectionObserver {
  static instances: MockIntersectionObserver[] = [];

  elements: Element[] = [];

  private readonly callback: IntersectionObserverCallback;

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback;
    MockIntersectionObserver.instances.push(this);
  }

  observe(element: Element) {
    this.elements.push(element);
  }

  unobserve(element: Element) {
    this.elements = this.elements.filter((current) => current !== element);
  }

  disconnect() {
    this.elements = [];
  }

  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }

  trigger(entries: TriggerEntry[]) {
    const fullEntries = entries.map((entry) => ({
      target: document.getElementById(entry.id),
      isIntersecting: entry.isIntersecting,
      intersectionRatio: entry.intersectionRatio ?? (entry.isIntersecting ? 1 : 0),
    })) as unknown as IntersectionObserverEntry[];

    this.callback(fullEntries, this as unknown as IntersectionObserver);
  }
}

function renderTentang() {
  return render(
    <MemoryRouter initialEntries={['/tentang']}>
      <TentangPage />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
  MockIntersectionObserver.instances = [];
  vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('TentangPage', () => {
  it('menampilkan hero dan panel Iqra', () => {
    renderTentang();

    expect(
      screen.getByRole('heading', { name: 'Tentang Makna Sholat' }),
    ).toBeInTheDocument();
    expect(screen.getByText('اقْرَأْ')).toBeInTheDocument();
    expect(screen.getByText('Iqraʾ')).toBeInTheDocument();
    expect(screen.getByText('Bacalah. QS. Al-ʿAlaq: 1')).toBeInTheDocument();
  });

  it('menampilkan TOC dengan tautan ke lima bagian', () => {
    renderTentang();

    const toc = screen.getByLabelText('Di halaman ini');

    const expected = [
      ['Tujuan situs', '#tujuan'],
      ['Sumber dan verifikasi', '#sumber'],
      ['Cara membaca latin', '#latin'],
      ['Perbedaan pendapat', '#pendapat'],
      ['Laporkan koreksi', '#koreksi'],
    ] as const;

    expected.forEach(([label, href]) => {
      expect(within(toc).getByRole('link', { name: label })).toHaveAttribute('href', href);
    });
  });

  it('merender kelima bagian dengan id yang benar', () => {
    const { container } = renderTentang();

    ['tujuan', 'sumber', 'latin', 'pendapat', 'koreksi'].forEach((id) => {
      expect(container.querySelector(`#${id}`)).not.toBeNull();
    });
  });

  it('menampilkan pipeline empat tahap dan enam kartu simbol latin', () => {
    const { container } = renderTentang();

    const stages = Array.from(container.querySelectorAll('.pipe > div')).map((stage) =>
      stage.querySelector('b')?.textContent,
    );
    expect(stages).toEqual(['Draf', 'Diverifikasi', 'Direview guru', 'Terbit']);

    expect(container.querySelectorAll('.syms .sym')).toHaveLength(6);
  });

  it('menampilkan catatan basmalah dan tautan koreksi GitHub', () => {
    renderTentang();

    expect(screen.getByText(/Mazhab Syafi’i/)).toBeInTheDocument();

    const correction = screen
      .getAllByRole('link', { name: 'Laporkan koreksi' })
      .find((link) => link.getAttribute('href') === 'https://github.com/Deqii/makna/issues');
    expect(correction).toBeDefined();
  });

  it('menampilkan penutup dan catatan bukan pengganti guru', () => {
    renderTentang();

    expect(screen.getByText('وَاللَّهُ أَعْلَمُ')).toBeInTheDocument();
    expect(
      screen.getByText('Situs ini membantu memahami, bukan pengganti belajar langsung dari guru.'),
    ).toBeInTheDocument();
  });

  it('memperbarui tautan aktif TOC mengikuti bagian yang terlihat', () => {
    renderTentang();

    const toc = screen.getByLabelText('Di halaman ini');
    const tujuanLink = within(toc).getByRole('link', { name: 'Tujuan situs' });
    const sumberLink = within(toc).getByRole('link', { name: 'Sumber dan verifikasi' });

    expect(tujuanLink).toHaveClass('on');

    const observer = MockIntersectionObserver.instances.find((instance) =>
      instance.elements.some((element) => element.id === 'tujuan'),
    );
    expect(observer).toBeDefined();

    act(() => {
      observer?.trigger([
        { id: 'tujuan', isIntersecting: false },
        { id: 'sumber', isIntersecting: true },
      ]);
    });

    expect(sumberLink).toHaveClass('on');
    expect(tujuanLink).not.toHaveClass('on');
  });
});
