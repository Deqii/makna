import type { Bacaan } from '../types/content';

export const ALL_BACAAN: readonly Bacaan[] = [];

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
