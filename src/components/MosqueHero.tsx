import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './Icon';
import { useReducedMotion } from '../hooks/useReducedMotion';

const BASMALAH = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';
const WORDS = BASMALAH.split(/\s+/);
const EASING = 'cubic-bezier(.215,.61,.355,1)';

export function MosqueHero() {
  const reducedMotion = useReducedMotion();
  const basmalahRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const element = basmalahRef.current;

    if (!element || reducedMotion || typeof element.animate !== 'function') {
      return;
    }

    const words = Array.from(element.querySelectorAll<HTMLElement>('[data-word]'));

    words.forEach((word, index) => {
      word.animate(
        [
          { opacity: 0, filter: 'blur(6px)', transform: 'translateY(10px)' },
          { opacity: 1, filter: 'blur(0)', transform: 'none' },
        ],
        { duration: 600, delay: index * 160, fill: 'backwards', easing: EASING },
      );
    });
  }, [reducedMotion]);

  return (
    <section className="hero">
      <div className="t">
        <Icon name="moon" className="acc" width={34} height={34} style={{ width: 34, height: 34 }} />
        <p className="ar" dir="rtl" lang="ar" ref={basmalahRef}>
          {WORDS.map((word, index) => (
            <span key={`${word}-${index}`}>
              <span data-word style={{ display: 'inline-block' }}>
                {word}
              </span>
              {index < WORDS.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
        <h1>Pahami setiap bacaan sholat</h1>
        <p className="lead">Dari iftitah sampai salam, sebelas langkah dengan arti dan makna.</p>
        <div className="row">
          <Link className="btn light" to="/bacaan/iftitah">
            Mulai dari Iftitah <Icon name="cr" />
          </Link>
          <Link className="btn ghost hm" to="/tentang">
            Tentang situs
          </Link>
        </div>
      </div>
      <svg
        className="mosque"
        viewBox="0 0 390 120"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
      >
        <g className="s1">
          <path d="M0 120V94H390V120z" />
          <path d="M135 94C135 56 160 42 195 42S255 56 255 94z" />
          <path d="M28 94C28 80 38 74 49 74S70 80 70 94z" />
          <path d="M320 94C320 80 330 74 341 74S362 80 362 94z" />
          <path d="M82 94V44H96V94zM294 94V44H308V94z" />
          <path d="M82 44 89 26 96 44zM294 44 301 26 308 44z" />
          <path d="M190 44h10v-14h-10z" />
        </g>
        <g fill="none" stroke="#D4A85A" strokeWidth="1.6" strokeLinecap="round">
          <path d="M195 30V20M192 14a4 4 0 1 0 5 5 3.2 3.2 0 0 1-5-5zM89 26V16M301 26V16" />
        </g>
        <g className="s2">
          <path d="M186 94V80a9 9 0 0 1 18 0V94zM108 94V84a6 6 0 0 1 12 0V94zM270 94V84a6 6 0 0 1 12 0V94z" />
        </g>
      </svg>
    </section>
  );
}
