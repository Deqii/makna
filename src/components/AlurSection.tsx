import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ALL_BACAAN } from '../data';
import { Icon } from './Icon';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import type { Bacaan } from '../types/content';

const EASING = 'cubic-bezier(.215,.61,.355,1)';
const BOUNCE_EASING = 'cubic-bezier(.34,1.56,.64,1)';

function describeBacaan(bacaan: Bacaan): string {
  const firstVarian = bacaan.varian[0];

  if (bacaan.varian.length > 1) {
    return `${bacaan.varian.length} versi`;
  }

  if (firstVarian && firstVarian.bagian.length > 1) {
    return `${firstVarian.bagian.length} ayat`;
  }

  return firstVarian?.label ?? '';
}

function isDesktop(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(min-width: 1024px)').matches
  );
}

export function AlurSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const listRef = useRevealOnScroll<HTMLOListElement>({ line: true });
  const stageContentRef = useRef<HTMLDivElement>(null);
  const stageSnippetRef = useRef<HTMLDivElement>(null);
  const previousIndex = useRef(activeIndex);

  const active = ALL_BACAAN[activeIndex];
  const firstBagian = active?.varian[0]?.bagian[0];

  useEffect(() => {
    if (previousIndex.current === activeIndex) {
      return;
    }

    previousIndex.current = activeIndex;

    if (reducedMotion) {
      return;
    }

    [stageContentRef.current, stageSnippetRef.current].forEach((element) => {
      if (!element || typeof element.animate !== 'function') {
        return;
      }

      element.animate(
        [
          { opacity: 0, transform: 'translateY(8px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 260, easing: EASING },
      );
    });

    const number = listRef.current?.querySelectorAll<HTMLElement>('.no')[activeIndex];

    if (number && typeof number.animate === 'function') {
      const bounce = number.animate(
        [{ transform: 'scale(.8)' }, { transform: 'scale(1.18)' }],
        { duration: 210, easing: 'ease-out' },
      );

      bounce.onfinish = () => {
        number.animate(
          [{ transform: 'scale(1.18)' }, { transform: 'scale(1)' }],
          { duration: 220, easing: BOUNCE_EASING },
        );
      };
    }
  }, [activeIndex, reducedMotion, listRef]);

  function handleStepClick(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (!isDesktop()) {
      return;
    }

    event.preventDefault();
    setActiveIndex(index);
  }

  function goToPrevious() {
    setActiveIndex((index) => Math.max(0, index - 1));
  }

  function goToNext() {
    setActiveIndex((index) => Math.min(ALL_BACAAN.length - 1, index + 1));
  }

  if (!active) {
    return null;
  }

  return (
    <>
      <div className="sech" id="alur">
        <h2>Alur sholat</h2>
      </div>
      <div className="stage" id="stage">
        <div className="st-l">
          <div ref={stageContentRef}>
            <span className="chip" style={{ background: 'var(--card)' }}>
              Langkah {active.urutan} dari {ALL_BACAAN.length}
            </span>
            <h3>{active.judul}</h3>
            <p className="mut">{describeBacaan(active)}</p>
            <p>{active.ringkasan}</p>
          </div>
          <div className="row">
            <Link className="btn" to={`/bacaan/${active.slug}`}>
              Buka bacaan <Icon name="cr" />
            </Link>
            <button
              type="button"
              className="icon"
              aria-label="Langkah sebelumnya"
              onClick={goToPrevious}
              disabled={activeIndex === 0}
            >
              <Icon name="cl" />
            </button>
            <button
              type="button"
              className="icon"
              aria-label="Langkah berikutnya"
              onClick={goToNext}
              disabled={activeIndex === ALL_BACAAN.length - 1}
            >
              <Icon name="cr" />
            </button>
          </div>
        </div>
        <div className="st-r" ref={stageSnippetRef}>
          <span className="chip gold">Cuplikan bacaan</span>
          <p className="ar" dir="rtl" lang="ar">
            {firstBagian?.arab ?? ''}
          </p>
          <div className="dv" style={{ width: '60%' }}>
            <Icon name="oct" />
          </div>
          <p className="lat">{firstBagian?.latin ?? ''}</p>
          <p>{firstBagian?.arti ?? ''}</p>
        </div>
      </div>
      <ol className="alur" aria-label={`Urutan ${ALL_BACAAN.length} langkah sholat`} ref={listRef}>
        {ALL_BACAAN.map((bacaan, index) => (
          <li key={bacaan.slug} className={index === activeIndex ? 'on' : undefined}>
            <Link
              to={`/bacaan/${bacaan.slug}`}
              data-index={index}
              onClick={(event) => handleStepClick(event, index)}
            >
              <b className="no">{bacaan.urutan}</b>
              <span className="tx">
                <span className="tt">{bacaan.judul}</span>
                <small>{describeBacaan(bacaan)}</small>
              </span>
              <span className="ar" dir="rtl" lang="ar">
                {bacaan.pembuka}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
