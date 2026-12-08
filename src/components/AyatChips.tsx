import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import type { Bagian } from '../types/content';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

type AyatChipsProps = {
  bagian: readonly Bagian[];
  activeIndex: number;
  onChange: (index: number) => void;
};

export function AyatChips({ bagian, activeIndex, onChange }: AyatChipsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLElement>(null);
  const buttonsRef = useRef<Array<HTMLButtonElement | null>>([]);

  const movePill = useCallback(() => {
    const pill = pillRef.current;
    const button = buttonsRef.current[activeIndex];

    if (!pill || !button) {
      return;
    }

    pill.style.width = `${button.offsetWidth}px`;
    pill.style.transform = `translate(${button.offsetLeft}px, ${button.offsetTop}px)`;
  }, [activeIndex]);

  useIsomorphicLayoutEffect(() => {
    movePill();
  }, [movePill, bagian.length]);

  useEffect(() => {
    const container = containerRef.current;

    if (!container || typeof ResizeObserver !== 'function') {
      return;
    }

    const observer = new ResizeObserver(() => movePill());
    observer.observe(container);
    buttonsRef.current.forEach((button) => {
      if (button) {
        observer.observe(button);
      }
    });

    return () => observer.disconnect();
  }, [movePill, bagian.length]);

  if (bagian.length <= 1) {
    return null;
  }

  return (
    <div className="chips" role="group" aria-label="Pilih ayat" ref={containerRef}>
      <i className="pill" aria-hidden="true" ref={pillRef} />
      {bagian.map((item, index) => {
        const nomor = item.nomor ?? index + 1;
        const label = item.label ?? `Ayat ${nomor}`;
        const accessibleLabel = label.includes(String(nomor))
          ? label
          : `${nomor} — ${label}`;

        return (
          <button
            key={`${item.label ?? 'bagian'}-${index}`}
            type="button"
            ref={(node) => {
              buttonsRef.current[index] = node;
            }}
            aria-pressed={index === activeIndex}
            aria-label={accessibleLabel}
            onClick={() => onChange(index)}
          >
            {nomor}
          </button>
        );
      })}
    </div>
  );
}
