import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CharacterProfile } from './components/CharacterProfile';
import { ExpressionMatrix } from './components/ExpressionMatrix';
import { FourSeasonsGallery } from './components/FourSeasonsGallery';
import { AIWallpaperGenerator } from './components/AIWallpaperGenerator';
import { OriginStory } from './components/OriginStory';
import { MerchShowcase } from './components/MerchShowcase';
import { InteractivePasture } from './components/InteractivePasture';
import { BrandVISystem } from './components/BrandVISystem';
import { Footer } from './components/Footer';
import { DisplayStyleMode } from './types';

const sectionAnimation = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1.0] },
};

export default function App() {
  const [styleMode, setStyleMode] = useState<DisplayStyleMode>('3d-figurine');
  const [activeSection, setActiveSection] = useState<string>('hero');

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FCFAF7] text-[#3D3228] font-sans antialiased selection:bg-[#E0A843]/30 selection:text-[#8C6044]">
      {/* Navbar */}
      <Navbar
        styleMode={styleMode}
        setStyleMode={setStyleMode}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          styleMode={styleMode}
          onExploreClick={() => scrollToSection('seasons')}
          onInteractingClick={() => scrollToSection('pasture')}
        />

        {/* Character Profile & 3-View Blueprint */}
        <motion.div {...sectionAnimation}>
          <CharacterProfile styleMode={styleMode} />
        </motion.div>

        {/* Expression Matrix */}
        <motion.div {...sectionAnimation}>
          <ExpressionMatrix styleMode={styleMode} />
        </motion.div>

        {/* Four Seasons Pasture Collection & Quicksand Pins */}
        <motion.div {...sectionAnimation}>
          <FourSeasonsGallery styleMode={styleMode} />
        </motion.div>

        {/* AI Wallpaper Generator Workshop */}
        <motion.div {...sectionAnimation}>
          <AIWallpaperGenerator />
        </motion.div>

        {/* Ningxia Yanchi Geographical Indication Story */}
        <motion.div {...sectionAnimation}>
          <OriginStory />
        </motion.div>

        {/* Merchandise Showcase & Interactive Thermos Customizer */}
        <motion.div {...sectionAnimation}>
          <MerchShowcase />
        </motion.div>

        {/* Interactive Pasture Care Simulator */}
        <motion.div {...sectionAnimation}>
          <InteractivePasture />
        </motion.div>

        {/* Brand VI Design System */}
        <motion.div {...sectionAnimation}>
          <BrandVISystem />
        </motion.div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
