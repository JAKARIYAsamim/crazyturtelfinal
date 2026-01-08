import React, { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';

interface HighlightProps {
  color: string;
  text: string;
  delay: string;
  rotate?: string;
  type?: "normal" | "long";
  isVisible: boolean;
}

const Highlight: React.FC<HighlightProps> = ({ 
  color, 
  text, 
  delay, 
  rotate = "-1deg",
  type = "normal",
  isVisible
}) => (
  <span className="relative inline-block mx-1.5 whitespace-nowrap group cursor-default">
    {/* 1. Marker Ink Layer */}
    <span 
      className={`absolute inset-0 ${color} -z-10 block opacity-40`}
      style={{ 
          borderRadius: '4px',
          transformOrigin: 'left center',
          transform: isVisible 
              ? `scaleX(1) rotate(${rotate}) scaleY(1)` 
              : 'scaleX(0) rotate(0deg) scaleY(0.5)', 
          transition: 'transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)', 
          transitionDelay: delay 
      }}
    ></span>
    
    {/* 2. Text Layer - slight scale on hover for interactivity */}
    <span className="relative z-10 selection:bg-black selection:text-white transition-transform duration-300 inline-block group-hover:scale-105 group-hover:-rotate-1">
      {text}
    </span>
    
    {/* 3. Particle Burst */}
    <span className={`absolute -top-1 -right-1 w-2 h-2 rounded-full ${color} opacity-0`}
          style={{ 
              animation: isVisible ? `particleBurst 0.6s ease-out forwards ${delay}` : 'none'
          }}
    ></span>

    <style>{`
      @keyframes particleBurst {
          0% { opacity: 1; transform: scale(0) translate(0,0); }
          50% { opacity: 1; transform: scale(1.5) translate(5px, -5px); }
          100% { opacity: 0; transform: scale(2) translate(8px, -8px); }
      }
    `}</style>
  </span>
);

interface FloatingIconProps {
  children: React.ReactNode;
  className: string;
  delay: string;
  isVisible: boolean;
}

const FloatingIcon: React.FC<FloatingIconProps> = ({ children, className, delay, isVisible }) => (
  <div className={`absolute hidden md:block opacity-0 transition-all duration-1000 ${isVisible ? 'opacity-100 animate-float' : 'translate-y-10'} ${className}`} style={{ animationDelay: delay }}>
     {children}
  </div>
);

const Manifesto: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6 }
    );

    if (textRef.current) {
      observer.observe(textRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="relative w-full py-32 md:py-48 bg-[#fdfbf7] text-black overflow-hidden flex items-center justify-center border-b border-black/5">
      
      {/* Depth Layer 1: Animated Soft Gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className={`absolute top-[-10%] left-[-5%] w-[40vw] h-[40vw] bg-brand-lime/10 rounded-full blur-[120px] mix-blend-multiply transition-transform duration-[3s] ${isVisible ? 'scale-100 translate-y-0' : 'scale-90 -translate-y-10'}`}></div>
          <div className={`absolute bottom-[-10%] right-[-5%] w-[50vw] h-[50vw] bg-brand-lime/5 rounded-full blur-[120px] mix-blend-multiply transition-transform duration-[3s] delay-300 ${isVisible ? 'scale-100 translate-y-0' : 'scale-90 translate-y-10'}`}></div>
      </div>

      {/* Depth Layer 2: Floating 3D Elements */}
      <FloatingIcon className="top-[15%] left-[10%] text-brand-lime rotate-12" delay="0s" isVisible={isVisible}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
             <path d="M12 2L14.4 8.6L21.4 9.6L16.4 14.6L17.6 21.6L12 18.6L6.4 21.6L7.6 14.6L2.6 9.6L9.6 8.6L12 2Z" fill="currentColor" className="text-brand-lime/20" />
          </svg>
      </FloatingIcon>

      <div className="container mx-auto px-6 relative z-10 max-w-4xl text-center">
        
        {/* Main Text Block */}
        <div ref={textRef} className="perspective-1000">
            <p 
                className={`text-2xl md:text-4xl leading-[1.6] md:leading-[1.6] font-normal tracking-tight text-gray-900 font-sans antialiased transition-all duration-1000 cubic-bezier(0.2, 1, 0.3, 1) ${isVisible ? 'opacity-100 rotate-x-0 translate-y-0 scale-100' : 'opacity-0 rotate-x-12 translate-y-12 scale-95'}`}
                style={{ transformStyle: 'preserve-3d' }}
            >
              Our Mission is to be the 
              <Highlight 
                color="bg-brand-lime"
                text="ultimate global agency" 
                delay="300ms" 
                rotate="-1deg"
                isVisible={isVisible}
              />
              on 360 degree solutions. We bring our client's 
              <Highlight 
                color="bg-brand-lime"
                text="imagination and dreams" 
                delay="700ms" 
                rotate="1.5deg"
                isVisible={isVisible}
              />
              into reality. Just as a mouth watering food needs the 
              <span className={`font-serif italic font-medium text-black inline-block px-2 relative`}>
                  perfect mixture
                  <span className={`absolute bottom-1 left-0 h-[2px] bg-brand-lime transition-all duration-700 delay-[900ms] ${isVisible ? 'w-full' : 'w-0'}`}></span>
              </span>
              of ingredients, we 
              <Highlight 
                color="bg-brand-lime"
                text="stir the spoons" 
                delay="1100ms" 
                rotate="-0.5deg" 
                type="long"
                isVisible={isVisible}
              />
              to ensure your project exceeds every expectation.
            </p>
        </div>

        {/* Byline */}
        <Reveal delay={1400} effect="fade">
            <div className="mt-20 flex flex-col items-center justify-center gap-4">
                <div className={`w-[1px] bg-brand-lime transition-all duration-700 ${isVisible ? 'h-12' : 'h-0'}`}></div>
                <span className="font-sans text-sm md:text-base text-gray-500 font-medium tracking-wide">
                    Established <span className="text-black border-b border-gray-300 hover:border-brand-lime hover:text-brand-lime transition-all cursor-pointer">Crazy Turtle Interactive</span>
                </span>
            </div>
        </Reveal>

      </div>
    </section>
  );
};

export default Manifesto;