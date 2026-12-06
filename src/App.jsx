import Background from '@/components/layout/Background/Background';
import Header from '@/components/layout/Header/Header';
import Footer from '@/components/layout/Footer/Footer';
import Hero from '@/components/sections/Hero/Hero';
import Services from '@/components/sections/Services/Services';
import Skills from '@/components/sections/Skills/Skills';
import Experiences from '@/components/sections/Experiences/Experiences';
import Projects from '@/components/sections/Projects/Projects';
import { useEffect } from 'react';
import { waitForPageAssets } from '@/utils/waitForPageAssets';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function App() {
  useScrollReveal();

  // Une fois la page affichée par React : on attend toutes les images,
  // puis on retire l'écran de chargement (défini dans index.html).
  useEffect(() => {
    waitForPageAssets().then(() => window.hideLoader?.());
  }, []);

  return (
    <>
      <Background />
      <Header />
      <main>
        <Hero />
        <Services />
        <Skills />
        <Experiences />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
