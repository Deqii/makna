import { Link } from 'react-router-dom';
import { ALL_BACAAN } from '../data';

type StepRailProps = {
  activeUrutan: number;
};

export function StepRail({ activeUrutan }: StepRailProps) {
  return (
    <aside className="rail" aria-label="Alur sholat">
      <p>Alur sholat</p>
      <ol>
        {ALL_BACAAN.map((bacaan) => (
          <li key={bacaan.slug}>
            <Link
              to={`/bacaan/${bacaan.slug}`}
              aria-current={bacaan.urutan === activeUrutan ? 'step' : undefined}
            >
              <b>{bacaan.urutan}</b>
              {bacaan.judul}
            </Link>
          </li>
        ))}
      </ol>
    </aside>
  );
}
