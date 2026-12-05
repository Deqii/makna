import { useEffect, useRef } from 'react';
import { useReducedMotion } from './useReducedMotion';

type RevealOptions = {
  line?: boolean;
};

const EASING = 'cubic-bezier(.215,.61,.355,1)';

function isDesktop(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(min-width: 1024px)').matches
  );
}

export function useRevealOnScroll<T extends HTMLElement>(options: RevealOptions = {}) {
  const { line = false } = options;
  const ref = useRef<T>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;

    if (!element || reducedMotion) {
      return;
    }

    if (typeof element.animate !== 'function' || typeof IntersectionObserver !== 'function') {
      return;
    }

    const children = Array.from(element.children).filter(
      (child): child is HTMLElement => child instanceof HTMLElement,
    );
    const previousOpacities = children.map((child) => child.style.opacity);

    children.forEach((child) => {
      child.style.opacity = '0';
    });

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) {
          return;
        }

        observer.disconnect();

        if (line) {
          element.animate(
            [{ transform: isDesktop() ? 'scaleX(0)' : 'scaleY(0)' }, { transform: 'none' }],
            { duration: 700, easing: EASING, fill: 'backwards', pseudoElement: '::before' },
          );
        }

        children.forEach((child, index) => {
          child.style.opacity = '';
          child.animate(
            [
              { opacity: 0, transform: 'translateY(12px)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 380, delay: index * 90, fill: 'both', easing: EASING },
          );
        });
      },
      { threshold: 0.2 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      children.forEach((child, index) => {
        child.style.opacity = previousOpacities[index] ?? '';
      });
    };
  }, [reducedMotion, line]);

  return ref;
}
