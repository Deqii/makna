import { BrowserRouter, Navigate, Route, Routes, useSearchParams } from 'react-router-dom';
import { Layout } from './components/Layout';
import { PrefsProvider } from './context/PrefsContext';
import { getBacaanByUrutan } from './data';
import { BacaanPage } from './pages/BacaanPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { TentangPage } from './pages/TentangPage';

function BacaanIndexRedirect() {
  const [searchParams] = useSearchParams();
  const requested = Number(searchParams.get('langkah'));
  const urutan = Number.isInteger(requested) && requested > 0 ? requested : 1;
  const bacaan = getBacaanByUrutan(urutan) ?? getBacaanByUrutan(1);

  return <Navigate to={bacaan ? `/bacaan/${bacaan.slug}` : '/bacaan/iftitah'} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <PrefsProvider>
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
      </PrefsProvider>
    </BrowserRouter>
  );
}
