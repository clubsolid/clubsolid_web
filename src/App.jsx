import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { WorkSection } from './components/sections/WorkSection';
import { FAQSection } from './components/sections/FAQSection';
import { ConnectSection } from './components/sections/ConnectSection';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="bg-[#050507] text-[#f2f2f2] selection:bg-[#00d992] selection:text-[#050507]">
      <AnimatePresence>
        {isLoading && <LoadingScreen key="loading" onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      <Navbar />
      <HeroSection />
      <WorkSection />
      <FAQSection />
      <ConnectSection />
      <Footer />
    </div>
  );
}