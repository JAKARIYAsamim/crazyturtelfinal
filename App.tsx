import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Clients from './components/Clients';
import WorkGrid from './components/WorkGrid';
import Services from './components/Services';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import LoadingScreen from './components/LoadingScreen';
import FloatingCTA from './components/FloatingCTA';

export interface AppConfig {
  navbar: {
    logoText: string;
    logoSub: string;
    logoColor: string;
  };
  hero: {
    tag: string;
    line1: string;
    line2: string;
    highlight: string;
    subheadline: string;
    cta: string;
    ctaGradientFrom: string;
    ctaGradientTo: string;
    headlineColor: string;
  };
  colors: {
    brandLime: string;
    brandBlack: string;
  };
}

const defaultConfig: AppConfig = {
  navbar: {
    logoText: "CRAZY TURTLE",
    logoSub: "/ CONSULTANCY",
    logoColor: "#ffffff",
  },
  hero: {
    tag: "YOUR MARKETING GENIE",
    line1: "bring imagination",
    line2: "into reality",
    highlight: "(360° Solution)",
    subheadline: "Stirring the spoons for your success.",
    cta: "Start Your Project",
    ctaGradientFrom: "#008661", // Crazy Turtle Green
    ctaGradientTo: "#059669",   // Emerald 600
    headlineColor: "#000000",
  },
  colors: {
    brandLime: "#008661", // Deep green from PDF
    brandBlack: "#050505",
  },
};

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [config, setConfig] = useState<AppConfig>(() => {
    const saved = localStorage.getItem('pixelpop_config');
    return saved ? JSON.parse(saved) : defaultConfig;
  });

  // Apply colors to CSS variables
  useEffect(() => {
    document.documentElement.style.setProperty('--brand-lime', config.colors.brandLime);
    document.documentElement.style.setProperty('--brand-black', config.colors.brandBlack);
    localStorage.setItem('pixelpop_config', JSON.stringify(config));
  }, [config]);

  return (
    <div className="w-full min-h-screen bg-white text-black font-sans selection:bg-brand-lime selection:text-white">
      
      {/* Loading Screen Overlay */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      <Navbar config={config.navbar} />
      <Hero config={config.hero} startAnimation={!isLoading} />
      
      <Manifesto />
      
      <Clients />
      
      <WorkGrid />
      
      <Services />

      <Reviews />
      
      <Contact />
      
      <Footer />
      
      <FloatingCTA />
    </div>
  );
};

export default App;