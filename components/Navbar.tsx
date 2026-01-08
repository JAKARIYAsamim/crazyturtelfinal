import React, { useState, useEffect } from 'react';

interface NavbarProps {
  config: {
    logoText: string;
    logoSub: string;
    logoColor: string;
  };
}

const Navbar: React.FC<NavbarProps> = ({ config }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scroll for background effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full px-6 py-4 md:px-10 md:py-8 flex justify-between items-center z-50 transition-all duration-300 
          ${scrolled ? 'md:bg-transparent bg-black/20 backdrop-blur-lg md:backdrop-blur-0' : 'bg-transparent'} 
          mix-blend-difference text-white pointer-events-none`}
      >
        {/* Pointer events auto for children */}
        
        {/* Logo Area */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex flex-col items-start leading-none group cursor-pointer pointer-events-auto"
          style={{ color: config.logoColor }}
        >
          <div className="flex items-center gap-2">
            <span className="font-serif italic font-bold text-lg md:text-2xl tracking-tight uppercase whitespace-nowrap">{config.logoText}</span>
            <span className="hidden xs:block text-[8px] md:text-xs font-sans tracking-widest uppercase mt-1 opacity-80">{config.logoSub}</span>
          </div>
          <span className="font-sans font-bold text-[10px] md:text-sm tracking-widest uppercase opacity-60 mt-0.5 md:mt-1 group-hover:translate-x-1 transition-transform duration-300">EST. 2024</span>
        </button>

        {/* Menu Button */}
        <button 
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-3 md:gap-4 pointer-events-auto"
        >
          <span className="hidden md:block font-mono text-xs uppercase tracking-widest group-hover:opacity-70 transition-opacity">Menu</span>
          <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full border border-white/40 group-hover:bg-white group-hover:text-black transition-all duration-300">
             <div className="flex flex-col gap-1.5 items-center justify-center">
                <div className="w-4 md:w-5 h-[1.5px] md:h-[2px] bg-current"></div>
                <div className="w-4 md:w-5 h-[1.5px] md:h-[2px] bg-current"></div>
             </div>
          </div>
        </button>
      </nav>

      {/* Fullscreen Overlay with Blur */}
      <div className={`fixed inset-0 bg-black/60 backdrop-blur-2xl z-[60] transition-all duration-[800ms] cubic-bezier(0.77, 0, 0.175, 1) ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
         
         {/* Close Button */}
         <div className="absolute top-6 right-6 md:top-8 md:right-10 z-50">
             <button 
                onClick={() => setIsOpen(false)}
                className="group flex items-center gap-4 text-white hover:text-brand-lime transition-colors"
             >
                <span className="hidden md:block font-mono text-xs uppercase tracking-widest">Close</span>
                <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full border border-white/20 group-hover:border-brand-lime transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                </div>
             </button>
         </div>

         {/* Menu Items */}
         <div className="h-full flex flex-col justify-center items-center px-4 relative z-10">
            <ul className="flex flex-col items-center gap-4 md:gap-6">
               {['About', 'Work', 'Services', 'Reviews', 'Contact'].map((item, index) => (
                 <li key={item} className="overflow-hidden">
                    <button 
                      onClick={() => scrollToSection(item.toLowerCase())}
                      className={`block text-4xl md:text-8xl font-serif italic text-white hover:text-brand-lime transition-colors duration-300 transform ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}
                      style={{ transitionDuration: '800ms', transitionDelay: `${100 + index * 100}ms` }}
                    >
                      {item}
                    </button>
                 </li>
               ))}
            </ul>
            
            <div className={`absolute bottom-12 flex gap-6 md:gap-8 text-gray-400 font-mono text-[10px] md:text-xs uppercase tracking-widest transition-all duration-1000 delay-500 ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <a href="#" className="hover:text-white transition-colors">Instagram</a>
                <a href="#" className="hover:text-white transition-colors">Twitter</a>
                <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            </div>
         </div>
         
         {/* Background Decoration */}
         <div className="absolute inset-0 pointer-events-none opacity-[0.05]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>
    </>
  );
};

export default Navbar;