import { usePrefs } from '../context/PrefsContext';
import type { Bacaan, Bagian } from '../types/content';

type NotesSidebarProps = {
  bacaan: Bacaan;
  bagian: Bagian;
};

export function NotesSidebar({ bacaan, bagian }: NotesSidebarProps) {
  const { hideLatin, hideArti, setHideLatin, setHideArti } = usePrefs();

  return (
    <aside className="notes" aria-label="Catatan">
      <div className="card">
        <h3>Rujukan</h3>
        {bagian.rujukan && bagian.rujukan.length > 0 ? (
          bagian.rujukan.map((rujukan, index) => (
            <p key={`${rujukan.teks}-${index}`}>
              {rujukan.url ? (
                <a href={rujukan.url} target="_blank" rel="noreferrer">
                  {rujukan.teks}
                </a>
              ) : (
                rujukan.teks
              )}
            </p>
          ))
        ) : (
          <p>
            {bacaan.status === 'draf'
              ? 'Rujukan akan dicantumkan setelah verifikasi sumber.'
              : 'Rujukan belum tersedia.'}
          </p>
        )}
      </div>
      {bagian.catatanFikih ? (
        <div className="card">
          <h3>Catatan fikih</h3>
          <p>{bagian.catatanFikih}</p>
        </div>
      ) : null}
      <div className="card">
        <h3>Mode latihan</h3>
        <label className="sw">
          Sembunyikan latin
          <input
            type="checkbox"
            checked={hideLatin}
            onChange={(event) => setHideLatin(event.target.checked)}
          />
          <i />
        </label>
        <label className="sw">
          Sembunyikan arti
          <input
            type="checkbox"
            checked={hideArti}
            onChange={(event) => setHideArti(event.target.checked)}
          />
          <i />
        </label>
      </div>
    </aside>
  );
}
