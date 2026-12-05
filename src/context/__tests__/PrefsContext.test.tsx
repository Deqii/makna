import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { PrefsProvider, usePrefs } from '../PrefsContext';

function Probe() {
  const prefs = usePrefs();

  return (
    <div>
      <span data-testid="theme">{prefs.resolvedTheme}</span>
      <span data-testid="theme-setting">{prefs.themeSetting}</span>
      <span data-testid="size">{prefs.size}</span>
      <span data-testid="hideLatin">{String(prefs.hideLatin)}</span>
      <span data-testid="hideArti">{String(prefs.hideArti)}</span>
      <button onClick={() => prefs.cycleSize()}>cycle-size</button>
      <button onClick={() => prefs.cycleTheme()}>cycle-theme</button>
      <button onClick={() => prefs.togglePracticeAll()}>practice-all</button>
      <button onClick={() => prefs.setHideLatin(true)}>hide-latin</button>
      <button onClick={() => prefs.setHideArti(true)}>hide-arti</button>
    </div>
  );
}

function renderProvider() {
  return render(
    <PrefsProvider>
      <Probe />
    </PrefsProvider>,
  );
}

function readStored() {
  const raw = window.localStorage.getItem('ms:prefs:v1');
  return raw ? JSON.parse(raw) : null;
}

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.dataset.theme = '';
  document.documentElement.dataset.size = '';
});

afterEach(() => {
  cleanup();
});

describe('PrefsContext', () => {
  it('menyimpan ukuran ke ms:prefs:v1 saat cycleSize', async () => {
    const user = userEvent.setup();
    renderProvider();

    await user.click(screen.getByText('cycle-size'));

    expect(screen.getByTestId('size').textContent).toBe('3');
    expect(readStored()).toMatchObject({ size: 3 });
  });

  it('menggilir ukuran 1..4 lalu kembali ke awal', async () => {
    const user = userEvent.setup();
    renderProvider();

    for (const expected of [3, 4, 1, 2]) {
      await user.click(screen.getByText('cycle-size'));
      expect(screen.getByTestId('size').textContent).toBe(String(expected));
      expect(document.documentElement.dataset.size).toBe(String(expected));
    }
  });

  it('menyinkronkan data-theme dan data-size ke <html>', async () => {
    const user = userEvent.setup();
    renderProvider();

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(document.documentElement.dataset.size).toBe('2');

    await user.click(screen.getByText('cycle-size'));
    expect(document.documentElement.dataset.size).toBe('3');
  });

  it('memuat preferensi tersimpan dari ms:prefs:v1 saat mount', () => {
    window.localStorage.setItem(
      'ms:prefs:v1',
      JSON.stringify({ theme: 'sepia', size: 3, hideLatin: true, hideArti: false }),
    );

    renderProvider();

    expect(screen.getByTestId('theme').textContent).toBe('sepia');
    expect(screen.getByTestId('size').textContent).toBe('3');
    expect(screen.getByTestId('hideLatin').textContent).toBe('true');
    expect(document.documentElement.dataset.theme).toBe('sepia');
    expect(document.documentElement.dataset.size).toBe('3');
  });

  it('fallback ke ms:theme dan ms:size bila ms:prefs:v1 tidak ada', () => {
    window.localStorage.setItem('ms:theme', 'dark');
    window.localStorage.setItem('ms:size', '4');

    renderProvider();

    expect(screen.getByTestId('theme').textContent).toBe('dark');
    expect(screen.getByTestId('size').textContent).toBe('4');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(document.documentElement.dataset.size).toBe('4');
  });

  it('menggilir tema system -> light -> dark -> sepia -> light dan menyimpannya', async () => {
    const user = userEvent.setup();
    renderProvider();

    const expectedThemes = ['light', 'dark', 'sepia', 'light'];
    const expectedSettings = ['light', 'dark', 'sepia', 'light'];

    for (let index = 0; index < expectedThemes.length; index += 1) {
      await user.click(screen.getByText('cycle-theme'));
      expect(screen.getByTestId('theme').textContent).toBe(expectedThemes[index]);
      expect(screen.getByTestId('theme-setting').textContent).toBe(expectedSettings[index]);
      expect(document.documentElement.dataset.theme).toBe(expectedThemes[index]);
    }

    expect(readStored()).toMatchObject({ theme: 'light' });
  });

  it('togglePracticeAll menyembunyikan lalu menampilkan latin dan arti', async () => {
    const user = userEvent.setup();
    renderProvider();

    await user.click(screen.getByText('practice-all'));
    expect(screen.getByTestId('hideLatin').textContent).toBe('true');
    expect(screen.getByTestId('hideArti').textContent).toBe('true');
    expect(readStored()).toMatchObject({ hideLatin: true, hideArti: true });

    await user.click(screen.getByText('practice-all'));
    expect(screen.getByTestId('hideLatin').textContent).toBe('false');
    expect(screen.getByTestId('hideArti').textContent).toBe('false');
  });

  it('setHideLatin dan setHideArti memperbarui state', async () => {
    const user = userEvent.setup();
    renderProvider();

    await user.click(screen.getByText('hide-latin'));
    await user.click(screen.getByText('hide-arti'));

    expect(screen.getByTestId('hideLatin').textContent).toBe('true');
    expect(screen.getByTestId('hideArti').textContent).toBe('true');
  });

  it('aman dirender dengan renderToString tanpa window', () => {
    expect(() =>
      renderToString(
        <PrefsProvider>
          <Probe />
        </PrefsProvider>,
      ),
    ).not.toThrow();
  });
});
