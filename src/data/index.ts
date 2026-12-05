import type { Bacaan } from '../types/content';
import { iftitah } from './bacaan/01-iftitah';
import { alFatihah } from './bacaan/02-al-fatihah';
import { suratPendek } from './bacaan/03-surat-pendek';
import { ruku } from './bacaan/04-ruku';
import { itidal } from './bacaan/05-itidal';
import { sujud } from './bacaan/06-sujud';
import { dudukAntaraDuaSujud } from './bacaan/07-duduk-antara-dua-sujud';
import { tasyahud } from './bacaan/08-tasyahud';
import { sholawat } from './bacaan/09-sholawat';
import { doaSebelumSalam } from './bacaan/10-doa-sebelum-salam';
import { salam } from './bacaan/11-salam';

export const ALL_BACAAN: readonly Bacaan[] = [
  iftitah,
  alFatihah,
  suratPendek,
  ruku,
  itidal,
  sujud,
  dudukAntaraDuaSujud,
  tasyahud,
  sholawat,
  doaSebelumSalam,
  salam,
].sort((a, b) => a.urutan - b.urutan);

function sortByUrutan(items: readonly Bacaan[]): Bacaan[] {
  return [...items].sort((a, b) => a.urutan - b.urutan);
}

export function getBacaanBySlug(
  slug: string,
  items: readonly Bacaan[] = ALL_BACAAN,
): Bacaan | undefined {
  return items.find((bacaan) => bacaan.slug === slug);
}

export function getBacaanByUrutan(
  urutan: number,
  items: readonly Bacaan[] = ALL_BACAAN,
): Bacaan | undefined {
  return items.find((bacaan) => bacaan.urutan === urutan);
}

export function getAdjacentBacaan(
  urutan: number,
  items: readonly Bacaan[] = ALL_BACAAN,
): { prev?: Bacaan; next?: Bacaan } {
  const sorted = sortByUrutan(items);
  const index = sorted.findIndex((bacaan) => bacaan.urutan === urutan);

  if (index === -1) {
    return {};
  }

  return {
    prev: index > 0 ? sorted[index - 1] : undefined,
    next: index < sorted.length - 1 ? sorted[index + 1] : undefined,
  };
}
