import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './Icon';

const STAR = 'M0-6 1.6-1.6 6 0 1.6 1.6 0 6-1.6 1.6-6 0-1.6-1.6z';

type Star = [x: number, y: number, scale: number];

type SkyProps = {
  className: string;
  viewBox: string;
  preserveAspectRatio: string;
  moonX: number;
  moonY: number;
  moonRadius: number;
  stars: Star[];
};

function NightSky({ className, viewBox, preserveAspectRatio, moonX, moonY, moonRadius, stars }: SkyProps) {
  return (
    <svg
      className={`sky2 ${className}`}
      viewBox={viewBox}
      preserveAspectRatio={preserveAspectRatio}
      aria-hidden="true"
    >
      <circle className="mn" cx={moonX} cy={moonY} r={moonRadius} fill="#EAD9AE" />
      <circle
        cx={moonX + moonRadius * 0.5}
        cy={moonY - moonRadius * 0.4}
        r={moonRadius * 0.9}
        fill="#0F3A2E"
      />
      {stars.map(([x, y, scale], index) => (
        <path
          key={`${x}-${y}`}
          className="s"
          transform={`translate(${x} ${y}) scale(${scale})`}
          d={STAR}
          fill="#EAD9AE"
          style={
            {
              '--d': `${3 + (index % 4)}s`,
              animationDelay: `-${index * 0.8}s`,
            } as CSSProperties
          }
        />
      ))}
    </svg>
  );
}

const MOBILE_STARS: Star[] = [
  [262, 34, 0.8],
  [362, 108, 0.8],
  [292, 92, 0.6],
  [50, 376, 1],
  [118, 350, 0.7],
  [190, 392, 1.1],
  [250, 360, 0.6],
  [318, 396, 0.9],
  [362, 350, 0.7],
  [24, 350, 0.6],
];

const DESKTOP_STARS: Star[] = [
  [780, 60, 1.2],
  [900, 150, 1],
  [1130, 70, 1.1],
  [1190, 200, 1.3],
  [980, 270, 1],
  [1090, 340, 0.8],
  [840, 330, 1.1],
  [1230, 330, 0.9],
  [700, 200, 0.8],
  [1000, 40, 0.7],
  [760, 380, 0.9],
  [1160, 140, 0.8],
  [940, 220, 0.7],
  [1250, 60, 0.9],
];

export function NightSkyFooter() {
  const [paused, setPaused] = useState(false);

  return (
    <footer className={paused ? 'foot pz' : 'foot'}>
      <NightSky
        className="sk-m"
        viewBox="0 0 390 420"
        preserveAspectRatio="xMidYMax slice"
        moonX={322}
        moonY={52}
        moonRadius={20}
        stars={MOBILE_STARS}
      />
      <NightSky
        className="sk-d"
        viewBox="0 0 1280 420"
        preserveAspectRatio="xMaxYMax slice"
        moonX={1040}
        moonY={110}
        moonRadius={34}
        stars={DESKTOP_STARS}
      />
      <div className="foot-in">
        <Link className="brand" to="/">
          <span className="mark">
            <Icon name="oct" />
          </span>
          Makna Sholat
        </Link>
        <p>Memahami makna setiap bacaan sholat, dari iftitah sampai salam.</p>
        <div className="cols">
          <div>
            <h3>Jelajahi</h3>
            <Link to="/#alur">Alur sholat</Link>
            <Link to="/tentang">Tentang situs</Link>
          </div>
          <div>
            <h3>Bantu kami</h3>
            <Link to="/tentang#koreksi">Laporkan koreksi</Link>
            <Link to="/tentang#sumber">Sumber konten</Link>
          </div>
        </div>
        <p className="note">Situs ini membantu memahami, bukan pengganti belajar langsung dari guru.</p>
      </div>
      <button
        type="button"
        className="pzb"
        aria-pressed={paused}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? 'Lanjutkan bintang' : 'Jeda bintang'}
      </button>
    </footer>
  );
}
