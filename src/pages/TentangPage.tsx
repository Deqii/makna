import { useEffect, useState } from 'react';
import { Icon, type IconName } from '../components/Icon';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const SECTIONS = [
  { id: 'tujuan', label: 'Tujuan situs' },
  { id: 'sumber', label: 'Sumber dan verifikasi' },
  { id: 'latin', label: 'Cara membaca latin' },
  { id: 'pendapat', label: 'Perbedaan pendapat' },
  { id: 'koreksi', label: 'Laporkan koreksi' },
] as const;

const PIPELINE: Array<{ icon: IconName; title: string; description: string }> = [
  { icon: 'pencil', title: 'Draf', description: 'Naskah ditulis' },
  { icon: 'check', title: 'Diverifikasi', description: 'Dicocokkan ke sumber' },
  { icon: 'cap', title: 'Direview guru', description: 'Ditinjau guru atau ustadz' },
  { icon: 'globe', title: 'Terbit', description: 'Tayang di situs' },
];

const SYMBOLS = [
  { symbol: 'ā', description: 'a panjang' },
  { symbol: 'ī', description: 'i panjang' },
  { symbol: 'ū', description: 'u panjang' },
  { symbol: 'ʿ', description: 'huruf ain' },
  { symbol: 'ḥ', description: 'ha dari tenggorokan' },
  { symbol: 'ṣ', description: 'sad, s tebal' },
];

const CORRECTION_URL = 'https://github.com/Deqii/makna/issues';

export function TentangPage() {
  useDocumentMeta({
    title: 'Tentang Makna Sholat',
    description: 'Tujuan, sumber, cara membaca latin, dan cara melaporkan koreksi.',
  });

  const [activeId, setActiveId] = useState<string>(SECTIONS[0].id);
  const pipeRef = useRevealOnScroll<HTMLDivElement>();
  const symsRef = useRevealOnScroll<HTMLDivElement>();

  useEffect(() => {
    if (typeof IntersectionObserver !== 'function') {
      return;
    }

    const elements = SECTIONS.map((section) => document.getElementById(section.id)).filter(
      (element): element is HTMLElement => element !== null,
    );

    if (elements.length === 0) {
      return;
    }

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visible.add(entry.target.id);
          } else {
            visible.delete(entry.target.id);
          }
        });

        const next = SECTIONS.find((section) => visible.has(section.id));
        if (next) {
          setActiveId(next.id);
        }
      },
      { threshold: 0.2, rootMargin: '-96px 0px -55% 0px' },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="ahero">
        <div>
          <h1>Tentang Makna Sholat</h1>
          <p>
            Situs untuk memahami makna bacaan sholat. Tenang dibaca, tanpa iklan, tanpa akun, dan
            bisa dilatih.
          </p>
        </div>
        <div className="iqra">
          <p className="ar" dir="rtl" lang="ar">
            اقْرَأْ
          </p>
          <div className="dv">
            <Icon name="oct" />
          </div>
          <p className="lat">Iqraʾ</p>
          <p>Bacalah. QS. Al-ʿAlaq: 1</p>
        </div>
      </section>

      <div className="abody">
        <aside className="toc" aria-label="Di halaman ini">
          <p>Di halaman ini</p>
          {SECTIONS.map((section) => (
            <a
              key={section.id}
              className={activeId === section.id ? 'on' : undefined}
              href={`#${section.id}`}
            >
              {section.label}
            </a>
          ))}
        </aside>

        <div>
          <section className="sec" id="tujuan">
            <div className="sh">
              <span className="ci">
                <Icon name="book" />
              </span>
              <h2>Tujuan situs</h2>
            </div>
            <p>
              Makna Sholat membantu memahami arti setiap bacaan sholat, dari iftitah sampai salam,
              lengkap dengan teks Arab, latin, arti, dan penjelasan singkat. Dibaca tenang di
              ponsel maupun komputer, tanpa iklan dan tanpa akun.
            </p>
          </section>

          <section className="sec" id="sumber">
            <div className="sh">
              <span className="ci">
                <Icon name="check" />
              </span>
              <h2>Sumber dan verifikasi</h2>
            </div>
            <p>
              Teks Arab disalin dari sumber tepercaya, lalu dicocokkan dengan terjemahan dan
              rujukan haditsnya sebelum tayang. Setiap bacaan melewati empat tahap.
            </p>
            <div className="card pipe" ref={pipeRef}>
              {PIPELINE.map((stage) => (
                <div key={stage.title}>
                  <span className="ci">
                    <Icon name={stage.icon} />
                  </span>
                  <b>{stage.title}</b>
                  <span className="d">{stage.description}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="sec" id="latin">
            <div className="sh">
              <span className="ci">
                <Icon name="type" />
              </span>
              <h2>Cara membaca latin</h2>
            </div>
            <p>
              Transliterasi memakai tanda kecil agar pengucapan lebih tepat. Inilah tanda yang
              paling sering muncul.
            </p>
            <div className="syms" ref={symsRef}>
              {SYMBOLS.map((item) => (
                <div className="card sym" key={item.symbol}>
                  <b>{item.symbol}</b>
                  <span>{item.description}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="sec" id="pendapat">
            <div className="sh">
              <span className="ci">
                <Icon name="scale" />
              </span>
              <h2>Perbedaan pendapat</h2>
            </div>
            <p>
              Bila ulama berbeda pendapat, kami menyebut mazhab dan dalilnya secara netral, tanpa
              menghakimi.
            </p>
            <div className="call">
              <Icon name="scale" />
              <p>
                Mazhab Syafi’i menghitung basmalah sebagai ayat pertama Al-Fatihah, sehingga
                penomoran ayat bisa berbeda antar mushaf.
              </p>
            </div>
          </section>

          <div className="green" id="koreksi">
            <div className="g">
              <span className="ci">
                <Icon name="msg" />
              </span>
              <div>
                <h2>Menemukan kesalahan?</h2>
                <p>
                  Ada yang keliru pada teks Arab, arti, atau rujukan? Laporkan lewat GitHub agar
                  segera diperbaiki.
                </p>
              </div>
            </div>
            <a className="btn light" href={CORRECTION_URL}>
              Laporkan koreksi
            </a>
          </div>

          <div className="close">
            <p className="ar" dir="rtl" lang="ar">
              وَاللَّهُ أَعْلَمُ
            </p>
            <p>Situs ini membantu memahami, bukan pengganti belajar langsung dari guru.</p>
          </div>
        </div>
      </div>
    </>
  );
}
