'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Certificates from '@/components/Certificates';
import Contact from '@/components/Contact';
import Sidebar from '@/components/Sidebar';
import LoadingScreen from '@/components/LoadingScreen';
import Footer from '@/components/Footer';
import GlowTracker from '@/components/GlowTracker';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      </AnimatePresence>

      {/* content is always rendered so search engines see it; loader overlays it */}
      <motion.div
          className="w-[98%] mx-auto md:w-full"
          style={{ position: 'relative', zIndex: 1 }}
        >
          <GlowTracker />
          <Header />
          <Sidebar />
          <div className="md:pl-24 pb-16 md:pb-0">
            <Hero />
            <main className="flex-1 w-full flex flex-col">
              <About />
              <Projects />
              <Certificates />
              <Contact />
            </main>
            <Footer />
          </div>
        </motion.div>
    </>
  );
}
