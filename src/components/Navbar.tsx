import { Link, useLocation } from 'react-router-dom';
import { Icon } from './Icon';
import { usePrefs } from '../context/PrefsContext';

export function Navbar() {
  const location = useLocation();
  const { cycleTheme, cycleSize } = usePrefs();

  const isHome = location.pathname === '/';
  const isAbout = location.pathname === '/tentang';

  return (
    <header className="nav">
      <Link className="brand" to="/">
        <span className="mark">
          <Icon name="oct" />
        </span>
        Makna Sholat
      </Link>
      <nav className="links" aria-label="Utama">
        <Link to="/#alur" aria-current={isHome ? 'page' : undefined}>
          Alur sholat
        </Link>
        <Link to="/tentang" aria-current={isAbout ? 'page' : undefined}>
          Tentang
        </Link>
      </nav>
      <div className="tools">
        <button
          type="button"
          className="icon"
          aria-label="Ganti tema"
          onClick={(event) => cycleTheme(event.currentTarget)}
        >
          <Icon name="moon" />
        </button>
        <button
          type="button"
          className="icon"
          aria-label="Ukuran teks Arab"
          onClick={() => cycleSize()}
        >
          <Icon name="type" />
        </button>
        <Link className="btn hm" to="/bacaan/iftitah">
          Mulai membaca
        </Link>
      </div>
    </header>
  );
}
