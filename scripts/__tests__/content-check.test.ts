import { describe, expect, it } from 'vitest';
import { buildLock, compareLock, hashText } from '../content-check';

describe('hashText', () => {
  it('menghasilkan SHA-256 hex yang deterministik', () => {
    expect(hashText('abc')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  });

  it('berbeda saat teks Arab berubah satu harakat', () => {
    expect(hashText('الْحَمْدُ')).not.toBe(hashText('الْحَمْدِ'));
  });
});

describe('buildLock', () => {
  const lock = buildLock();

  it('memuat kunci pembuka per bacaan', () => {
    expect(lock['al-fatihah/pembuka']).toBe(hashText('الْحَمْدُ لِلَّهِ'));
  });

  it('memuat kunci setiap bagian Arab dengan format <slug>/<varian.id>/<index>', () => {
    expect(lock['al-fatihah/al-fatihah/0']).toBeDefined();
    expect(lock['al-fatihah/al-fatihah/6']).toBeDefined();
    expect(lock['iftitah/allahu-akbar-kabira/0']).toBeDefined();
  });

  it('semua nilainya berupa hash SHA-256 64 karakter hex', () => {
    expect(Object.keys(lock).length).toBeGreaterThan(11);
    for (const value of Object.values(lock)) {
      expect(value).toMatch(/^[a-f0-9]{64}$/);
    }
  });
});

describe('compareLock', () => {
  it('melaporkan tidak ada perbedaan bila lock sama', () => {
    const expected = { 'a/0': 'hash' };

    expect(compareLock(expected, { 'a/0': 'hash' })).toEqual({
      missing: [],
      extra: [],
      changed: [],
    });
  });

  it('mendeteksi hash yang berubah', () => {
    expect(compareLock({ 'a/0': 'lama' }, { 'a/0': 'baru' }).changed).toEqual(['a/0']);
  });

  it('mendeteksi kunci yang hilang dan berlebih', () => {
    const diff = compareLock({ 'a/0': 'x', 'a/1': 'y' }, { 'a/0': 'x', 'a/2': 'z' });

    expect(diff.missing).toEqual(['a/1']);
    expect(diff.extra).toEqual(['a/2']);
  });
});
