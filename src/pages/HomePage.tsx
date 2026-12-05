import { AlurSection } from '../components/AlurSection';
import { Icon } from '../components/Icon';
import { MosqueHero } from '../components/MosqueHero';

const FEATURES = [
  { icon: 'type', title: 'Arab jelas', description: 'Teks besar, harakat lengkap' },
  { icon: 'eye', title: 'Mode latihan', description: 'Tutup latin dan arti' },
  { icon: 'moon', title: 'Tema malam', description: 'Nyaman dibaca saat gelap' },
] as const;

export function HomePage() {
  return (
    <>
      <MosqueHero />
      <div className="feats">
        {FEATURES.map((feature) => (
          <div className="card feat" key={feature.title}>
            <span className="ci" style={{ background: 'var(--tint)', color: 'var(--pri)' }}>
              <Icon name={feature.icon} />
            </span>
            <b>{feature.title}</b>
            <span>{feature.description}</span>
          </div>
        ))}
      </div>
      <AlurSection />
    </>
  );
}
