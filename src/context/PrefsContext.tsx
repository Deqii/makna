import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export type ThemeSetting = 'system' | 'light' | 'dark' | 'sepia';
export type ResolvedTheme = 'light' | 'dark' | 'sepia';
export type ArabSize = 1 | 2 | 3 | 4;

export type Prefs = {
  theme: ThemeSetting;
  size: ArabSize;
  hideLatin: boolean;
  hideArti: boolean;
};

export type PrefsContextValue = Prefs & {
  themeSetting: ThemeSetting;
  resolvedTheme: ResolvedTheme;
  cycleTheme: (triggerEl?: HTMLElement | null) => void;
  setThemeSetting: (theme: ThemeSetting) => void;
  cycleSize: () => void;
  setHideLatin: (value: boolean) => void;
  setHideArti: (value: boolean) => void;
  togglePracticeAll: () => void;
};

const STORAGE_KEY = 'ms:prefs:v1';
const THEME_CYCLE: ResolvedTheme[] = ['light', 'dark', 'sepia'];
const DEFAULT_PREFS: Prefs = {
  theme: 'system',
  size: 2,
  hideLatin: false,
  hideArti: false,
};

type ViewTransitionLike = {
  ready: Promise<void>;
  finished: Promise<void>;
};

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => ViewTransitionLike;
};

function isThemeSetting(value: unknown): value is ThemeSetting {
  return value === 'system' || value === 'light' || value === 'dark' || value === 'sepia';
}

function isSize(value: unknown): value is ArabSize {
  return value === 1 || value === 2 || value === 3 || value === 4;
}

function resolveTheme(setting: ThemeSetting): ResolvedTheme {
  if (setting !== 'system') {
    return setting;
  }

  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  return 'light';
}

function nextThemeSetting(current: ThemeSetting): ResolvedTheme {
  if (current === 'system') {
    return 'light';
  }

  const index = THEME_CYCLE.indexOf(current);
  return THEME_CYCLE[(index + 1) % THEME_CYCLE.length]!;
}

function readStoredPrefs(): Partial<Prefs> {
  if (typeof window === 'undefined') {
    return {};
  }

  const result: Partial<Prefs> = {};

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (raw) {
      const parsed: unknown = JSON.parse(raw);

      if (parsed && typeof parsed === 'object') {
        const data = parsed as Record<string, unknown>;

        if (isThemeSetting(data.theme)) {
          result.theme = data.theme;
        }
        if (isSize(data.size)) {
          result.size = data.size;
        }
        if (typeof data.hideLatin === 'boolean') {
          result.hideLatin = data.hideLatin;
        }
        if (typeof data.hideArti === 'boolean') {
          result.hideArti = data.hideArti;
        }
      }

      return result;
    }

    const legacyTheme = window.localStorage.getItem('ms:theme');
    if (isThemeSetting(legacyTheme)) {
      result.theme = legacyTheme;
    }

    const legacySize = Number(window.localStorage.getItem('ms:size'));
    if (isSize(legacySize)) {
      result.size = legacySize;
    }
  } catch {
    return {};
  }

  return result;
}

const PrefsContext = createContext<PrefsContextValue | null>(null);

function animateViewTransition(
  triggerEl: HTMLElement,
  applyTheme: () => void,
): boolean {
  const doc = document as DocumentWithViewTransition;

  if (typeof doc.startViewTransition !== 'function') {
    return false;
  }

  const root = doc.documentElement;
  root.classList.add('tt');

  const transition = doc.startViewTransition(applyTheme);

  transition.ready
    .then(() => {
      const rect = triggerEl.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      root.animate(
        {
          clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
        },
        {
          duration: 650,
          easing: 'cubic-bezier(.65,0,.35,1)',
          pseudoElement: '::view-transition-new(root)',
        } as KeyframeAnimationOptions,
      );
    })
    .catch(() => undefined);

  transition.finished
    .then(() => root.classList.remove('tt'))
    .catch(() => root.classList.remove('tt'));

  return true;
}

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>('light');
  const [hydrated, setHydrated] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const stored = readStoredPrefs();
    setPrefs((current) => ({ ...current, ...stored }));
    setHydrated(true);
  }, []);

  useEffect(() => {
    setResolvedTheme(resolveTheme(prefs.theme));
  }, [prefs.theme]);

  useEffect(() => {
    if (typeof document === 'undefined') {
      return;
    }

    const root = document.documentElement;
    root.dataset.theme = resolvedTheme;
    root.dataset.size = String(prefs.size);
  }, [resolvedTheme, prefs.size]);

  useEffect(() => {
    if (!hydrated || typeof window === 'undefined') {
      return;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      return;
    }
  }, [prefs, hydrated]);

  const cycleTheme = useCallback(
    (triggerEl?: HTMLElement | null) => {
      const nextTheme = nextThemeSetting(prefs.theme);
      const nextResolved = resolveTheme(nextTheme);

      const applied = (() => {
        if (typeof document === 'undefined' || !triggerEl || reducedMotion) {
          return false;
        }

        return animateViewTransition(triggerEl, () => {
          document.documentElement.dataset.theme = nextResolved;
          setPrefs((current) => ({ ...current, theme: nextTheme }));
        });
      })();

      if (!applied) {
        setPrefs((current) => ({ ...current, theme: nextTheme }));
      }
    },
    [prefs.theme, reducedMotion],
  );

  const setThemeSetting = useCallback((theme: ThemeSetting) => {
    setPrefs((current) => ({ ...current, theme }));
  }, []);

  const cycleSize = useCallback(() => {
    setPrefs((current) => ({
      ...current,
      size: ((current.size % 4) + 1) as ArabSize,
    }));
  }, []);

  const setHideLatin = useCallback((value: boolean) => {
    setPrefs((current) => ({ ...current, hideLatin: value }));
  }, []);

  const setHideArti = useCallback((value: boolean) => {
    setPrefs((current) => ({ ...current, hideArti: value }));
  }, []);

  const togglePracticeAll = useCallback(() => {
    setPrefs((current) => {
      const nextValue = !(current.hideLatin && current.hideArti);
      return { ...current, hideLatin: nextValue, hideArti: nextValue };
    });
  }, []);

  const value = useMemo<PrefsContextValue>(
    () => ({
      ...prefs,
      themeSetting: prefs.theme,
      resolvedTheme,
      cycleTheme,
      setThemeSetting,
      cycleSize,
      setHideLatin,
      setHideArti,
      togglePracticeAll,
    }),
    [
      prefs,
      resolvedTheme,
      cycleTheme,
      setThemeSetting,
      cycleSize,
      setHideLatin,
      setHideArti,
      togglePracticeAll,
    ],
  );

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}

export function usePrefs(): PrefsContextValue {
  const context = useContext(PrefsContext);

  if (!context) {
    throw new Error('usePrefs harus dipakai di dalam PrefsProvider');
  }

  return context;
}
