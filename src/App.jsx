import Background from '@/components/layout/Background/Background';
import Header from '@/components/layout/Header/Header';
import Footer from '@/components/layout/Footer/Footer';
import Hero from '@/components/sections/Hero/Hero';
import Services from '@/components/sections/Services/Services';
import Skills from '@/components/sections/Skills/Skills';
import Experiences from '@/components/sections/Experiences/Experiences';
import Projects from '@/components/sections/Projects/Projects';

export default function App() {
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
