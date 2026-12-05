import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { usePrefs } from '../context/PrefsContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { Bacaan, Bagian, Varian } from '../types/content';

type ReadingCardProps = {
  bacaan: Bacaan;
  varian: Varian;
  bagian: Bagian;
  bagianIndex: number;
  totalBagian: number;
};

const EASING = 'cubic-bezier(.215,.61,.355,1)';

export function ReadingCard({
  bacaan,
  varian,
  bagian,
  bagianIndex,
  totalBagian,
}: ReadingCardProps) {
  const { hideLatin, hideArti, togglePracticeAll } = usePrefs();
  const reducedMotion = useReducedMotion();
  const [revealedLatin, setRevealedLatin] = useState(false);
  const [revealedArti, setRevealedArti] = useState(false);
  const [copied, setCopied] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<number | undefined>(undefined);
  const previousBagian = useRef(bagianIndex);

  useEffect(() => {
    setRevealedLatin(false);
    setRevealedArti(false);
  }, [bacaan.slug, varian.id, bagianIndex]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== undefined) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (previousBagian.current === bagianIndex) {
      return;
    }

    previousBagian.current = bagianIndex;

    if (reducedMotion) {
      return;
    }

    const element = contentRef.current;

    if (!element || typeof element.animate !== 'function') {
      return;
    }

    element.animate(
      [
        { opacity: 0, transform: 'translateY(6px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 240, easing: EASING },
    );
  }, [bagianIndex, reducedMotion]);

  const hideLatinNow = hideLatin && !revealedLatin;
  const hideArtiNow = hideArti && !revealedArti;

  const tag =
    totalBagian > 1
      ? `Ayat ${bagianIndex + 1} dari ${totalBagian}`
      : varian.label !== bacaan.judul
        ? varian.label
        : bacaan.kapan;

  async function handleCopy() {
    const text = `${bagian.arab}\n${bagian.latin}\n${bagian.arti}`;

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // clipboard tidak tersedia; tetap tampilkan umpan balik
    }

    setCopied(true);

    if (timeoutRef.current !== undefined) {
      window.clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = window.setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div ref={contentRef}>
      <section className="card" style={{ marginTop: 16 }}>
        <div className="ctop">
          <span className="chip">{tag}</span>
          <div>
            <button
              type="button"
              className={copied ? 'icon ok' : 'icon'}
              aria-label={copied ? 'Tersalin' : 'Salin teks'}
              onClick={handleCopy}
            >
              <span className="ic">
                <Icon name="copy" className="c1" />
                <Icon name="check" className="c2" />
              </span>
            </button>
            <button
              type="button"
              className="icon"
              aria-label="Sembunyikan latin dan arti"
              onClick={togglePracticeAll}
            >
              <Icon name="eye" />
            </button>
          </div>
        </div>
        <p className="ar ar-xl" dir="rtl" lang="ar">
          {bagian.arab}
        </p>
        <div className="dv">
          <Icon name="oct" />
        </div>
        {hideLatinNow ? (
          <button type="button" className="reveal" onClick={() => setRevealedLatin(true)}>
            Tampilkan latin
          </button>
        ) : null}
        <p
          className={hideLatinNow ? 'lat blur' : 'lat'}
          onClick={hideLatinNow ? () => setRevealedLatin(true) : undefined}
        >
          {bagian.latin}
        </p>
        {hideArtiNow ? (
          <button type="button" className="reveal" onClick={() => setRevealedArti(true)}>
            Tampilkan arti
          </button>
        ) : null}
        <div
          className={hideArtiNow ? 'arti blur' : 'arti'}
          onClick={hideArtiNow ? () => setRevealedArti(true) : undefined}
        >
          <b>Arti</b>
          <p>{bagian.arti}</p>
        </div>
      </section>
      {bagian.makna ? (
        <section className="card makna" style={{ marginTop: 16 }}>
          <h2>
            <span className="ci">
              <Icon name="bulb" />
            </span>
            Makna
          </h2>
          <p>{bagian.makna}</p>
          {bagian.rujukan?.[0] ? (
            <span className="chip">
              <Icon name="book" style={{ width: 16, height: 16 }} />
              {bagian.rujukan[0].teks}
            </span>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
