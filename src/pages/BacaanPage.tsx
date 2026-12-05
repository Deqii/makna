import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { AyatChips } from '../components/AyatChips';
import { Layout } from '../components/Layout';
import { NotesSidebar } from '../components/NotesSidebar';
import { ReadingCard } from '../components/ReadingCard';
import { StepPagination } from '../components/StepPagination';
import { StepRail } from '../components/StepRail';
import { VariantPicker } from '../components/VariantPicker';
import { ALL_BACAAN, getBacaanBySlug } from '../data';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { NotFoundPage } from './NotFoundPage';

const EASING = 'cubic-bezier(.215,.61,.355,1)';

export function BacaanPage() {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const [activeBagianIndex, setActiveBagianIndex] = useState(0);
  const articleRef = useRef<HTMLElement>(null);
  const previousUrutan = useRef<number | null>(null);

  const bacaan = slug ? getBacaanBySlug(slug) : undefined;
  const hashId = location.hash.replace(/^#/, '');
  const activeVarian = bacaan?.varian.find((item) => item.id === hashId) ?? bacaan?.varian[0];
  const currentUrutan = bacaan?.urutan ?? null;

  useEffect(() => {
    setActiveBagianIndex(0);
  }, [slug]);

  useEffect(() => {
    const previous = previousUrutan.current;
    previousUrutan.current = currentUrutan;

    if (previous === null || currentUrutan === null || previous === currentUrutan || reducedMotion) {
      return;
    }

    const element = articleRef.current;

    if (!element || typeof element.animate !== 'function') {
      return;
    }

    const direction = currentUrutan > previous ? 1 : -1;

    element.animate(
      [
        { opacity: 0, transform: `translateX(${direction * 28}px)` },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 260, easing: EASING },
    );
  }, [currentUrutan, reducedMotion]);

  if (!bacaan || !activeVarian) {
    return <NotFoundPage />;
  }

  const activeBagian = activeVarian.bagian[activeBagianIndex] ?? activeVarian.bagian[0];

  if (!activeBagian) {
    return <NotFoundPage />;
  }

  function handleVariantChange(id: string) {
    navigate({ hash: id }, { replace: true });
    setActiveBagianIndex(0);
  }

  return (
    <Layout mainClassName="read">
      <StepRail activeUrutan={bacaan.urutan} />
      <article id="pg" ref={articleRef}>
        <p className="step">
          Langkah {bacaan.urutan} dari {ALL_BACAAN.length}: {bacaan.judul}
        </p>
        <div className="seg" aria-hidden="true">
          {ALL_BACAAN.map((item, index) => (
            <i key={item.slug} className={index < bacaan.urutan ? 'on' : undefined} />
          ))}
        </div>
        <h1>{bacaan.judul}</h1>
        <p className="sub">{bacaan.ringkasan}</p>
        <VariantPicker
          varian={bacaan.varian}
          activeId={activeVarian.id}
          onChange={handleVariantChange}
        />
        <AyatChips
          bagian={activeVarian.bagian}
          activeIndex={activeBagianIndex}
          onChange={setActiveBagianIndex}
        />
        <ReadingCard
          bacaan={bacaan}
          varian={activeVarian}
          bagian={activeBagian}
          bagianIndex={activeBagianIndex}
          totalBagian={activeVarian.bagian.length}
        />
        <StepPagination bacaan={bacaan} />
      </article>
      <NotesSidebar bacaan={bacaan} bagian={activeBagian} />
    </Layout>
  );
}
