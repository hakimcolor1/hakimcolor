import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Certificates from '@/components/Certificates';
import Contact from '@/components/Contact';
import Sidebar from '@/components/Sidebar';
import Footer from '@/components/Footer';
import Backdrop from '@/components/Backdrop';
import TechMarquee from '@/components/TechMarquee';
import Spotlight from '@/components/Spotlight';

export default function Home() {
  return (
    <div className="relative w-full">
      <Backdrop />
      <Spotlight />
      <Header />
      <Sidebar />
      <div className="pb-16 md:pb-0 md:pl-24">
        <Hero />
        <TechMarquee />
        <main className="flex w-full flex-1 flex-col">
          <About />
          <Projects />
          <Certificates />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
