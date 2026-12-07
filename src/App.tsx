import { useEffect, useRef, type ReactNode } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useSearchParams,
} from 'react-router-dom';
import { Layout } from './components/Layout';
import { PrefsProvider } from './context/PrefsContext';
import { getBacaanByUrutan } from './data';
import { useDocumentMeta } from './hooks/useDocumentMeta';
import { useReducedMotion } from './hooks/useReducedMotion';
import { BacaanPage } from './pages/BacaanPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { TentangPage } from './pages/TentangPage';
import { getPageMeta } from './seo';

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => unknown;
};

function BacaanIndexRedirect() {
  const [searchParams] = useSearchParams();
  const requested = Number(searchParams.get('langkah'));
  const urutan = Number.isInteger(requested) && requested > 0 ? requested : 1;
  const bacaan = getBacaanByUrutan(urutan) ?? getBacaanByUrutan(1);

  return <Navigate to={bacaan ? `/bacaan/${bacaan.slug}` : '/bacaan/iftitah'} replace />;
}

function RouteMeta() {
  const location = useLocation();
  const meta = getPageMeta(location.pathname);

  useDocumentMeta({ title: meta.title, description: meta.description });

  return null;
}

function RouteTransitions({ children }: { children: ReactNode }) {
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const previousPath = useRef(location.pathname);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (previousPath.current === location.pathname) {
      return;
    }

    previousPath.current = location.pathname;

    if (reducedMotion || typeof document === 'undefined') {
      return;
    }

    const run = () => {
      const element = containerRef.current;

      if (!element) {
        return;
      }

      element.classList.remove('route-fade');
      void element.offsetWidth;
      element.classList.add('route-fade');
    };

    const doc = document as DocumentWithViewTransition;

    if (typeof doc.startViewTransition === 'function') {
      doc.startViewTransition(run);
    } else {
      run();
    }
  }, [location.pathname, reducedMotion]);

  return (
    <div ref={containerRef} className="route">
      {children}
    </div>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <HomePage />
          </Layout>
        }
      />
      <Route path="/bacaan" element={<BacaanIndexRedirect />} />
      <Route path="/bacaan/:slug" element={<BacaanPage />} />
      <Route
        path="/tentang"
        element={
          <Layout>
            <TentangPage />
          </Layout>
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export function AppShell() {
  return (
    <PrefsProvider>
      <RouteMeta />
      <RouteTransitions>
        <AppRoutes />
      </RouteTransitions>
    </PrefsProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
