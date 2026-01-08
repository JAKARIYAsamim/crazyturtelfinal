import React, { useState, useEffect } from 'react';

const FloatingCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      
      // 1. Check if we've scrolled past the Hero (80% of viewport)
      const isPastHero = scrollY > viewportHeight * 0.8;
      
      // 2. Check if the Contact section is currently visible in the viewport
      const contactSection = document.getElementById('contact');
      let isContactVisible = false;

      if (contactSection) {
        const rect = contactSection.getBoundingClientRect();
        // If the top of the contact section is higher than the bottom of the window,
        // it means we have scrolled down enough to see it.
        if (rect.top < viewportHeight) {
            isContactVisible = true;
        }
      }

      // Only show if we are past hero AND NOT seeing the contact section
      if (isPastHero && !isContactVisible) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div 
        className={`fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50 transition-all duration-500 cubic-bezier(0.175, 0.885, 0.32, 1.275) ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'}`}
    >
        <button 
            onClick={handleClick}
            className="group relative flex items-center justify-between gap-3 bg-black text-white pl-5 pr-2 py-2 rounded-full border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:scale-105 transition-transform duration-300 overflow-hidden"
        >
            {/* Background Hover Effect */}
            <div className="absolute inset-0 bg-brand-lime translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"></div>

            {/* Text */}
            <span className="relative z-10 font-mono text-xs uppercase tracking-widest font-bold group-hover:text-black transition-colors duration-300">
                Book Meeting
            </span>

            {/* Icon Container */}
            <div className="relative z-10 w-8 h-8 md:w-10 md:h-10 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors duration-300">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:-rotate-45 transition-transform duration-300">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
            </div>
        </button>
    </div>
  );
};

export default FloatingCTA;