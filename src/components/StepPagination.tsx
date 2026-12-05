import { Link } from 'react-router-dom';
import { Icon } from './Icon';
import { getAdjacentBacaan } from '../data';
import type { Bacaan } from '../types/content';

type StepPaginationProps = {
  bacaan: Bacaan;
};

export function StepPagination({ bacaan }: StepPaginationProps) {
  const { prev, next } = getAdjacentBacaan(bacaan.urutan);

  return (
    <nav className="pn" aria-label="Langkah sholat">
      {prev ? (
        <Link to={`/bacaan/${prev.slug}`}>
          <Icon name="cl" />
          <span>
            <small>Sebelumnya</small>
            <b>{prev.judul}</b>
          </span>
        </Link>
      ) : null}
      {next ? (
        <Link className="nx" to={`/bacaan/${next.slug}`}>
          <span>
            <small>Berikutnya</small>
            <b>{next.judul}</b>
          </span>
          <Icon name="cr" />
        </Link>
      ) : (
        <Link className="nx" to="/#alur">
          <span>
            <small>Selesai</small>
            <b>Kembali ke daftar isi</b>
          </span>
          <Icon name="cr" />
        </Link>
      )}
    </nav>
  );
}
