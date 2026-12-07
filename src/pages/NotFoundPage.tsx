import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFoundPage() {
  useDocumentMeta({
    title: 'Halaman tidak ditemukan — Makna Sholat',
    description:
      'Halaman yang kamu cari tidak tersedia. Kembali ke beranda atau mulai membaca dari Iftitah.',
  });

  return (
    <Layout>
      <div className="ahero">
        <div>
          <h1>Halaman tidak ditemukan</h1>
          <p className="mut">
            Halaman yang kamu cari tidak tersedia. Kembali ke beranda atau mulai membaca dari
            Iftitah.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 20 }}>
            <Link className="btn" to="/">
              Kembali ke beranda
            </Link>
            <Link
              className="btn"
              to="/bacaan/iftitah"
              style={{ background: 'var(--tint)', color: 'var(--pri)' }}
            >
              Mulai membaca
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
