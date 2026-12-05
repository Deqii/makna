import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { AyatChips } from '../components/AyatChips';
import { Layout } from '../components/Layout';
import { StepRail } from '../components/StepRail';
import { VariantPicker } from '../components/VariantPicker';
import { ALL_BACAAN, getBacaanBySlug } from '../data';
import { NotFoundPage } from './NotFoundPage';

export function BacaanPage() {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const [activeBagianIndex, setActiveBagianIndex] = useState(0);

  const bacaan = slug ? getBacaanBySlug(slug) : undefined;
  const hashId = location.hash.replace(/^#/, '');
  const activeVarian = bacaan?.varian.find((item) => item.id === hashId) ?? bacaan?.varian[0];

  useEffect(() => {
    setActiveBagianIndex(0);
  }, [slug]);

  if (!bacaan || !activeVarian) {
    return <NotFoundPage />;
  }

  function handleVariantChange(id: string) {
    navigate({ hash: id }, { replace: true });
    setActiveBagianIndex(0);
  }

  return (
    <Layout mainClassName="read">
      <StepRail activeUrutan={bacaan.urutan} />
      <article id="pg">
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
      </article>
      <aside className="notes" aria-label="Catatan" />
    </Layout>
  );
}
