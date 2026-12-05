import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { NightSkyFooter } from './NightSkyFooter';

type LayoutProps = {
  children: ReactNode;
  mainClassName?: string;
};

export function Layout({ children, mainClassName }: LayoutProps) {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>
      <Navbar />
      <main id="main-content" className={mainClassName}>
        {children}
      </main>
      <NightSkyFooter />
    </>
  );
}
