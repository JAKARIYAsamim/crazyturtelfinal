import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  effect?: 'fade-up' | 'fade' | 'zoom';
}

const Reveal: React.FC<RevealProps> = ({ 
  children, 
  className = "", 
  delay = 0, 
  duration = 1000,
  effect = 'fade-up'
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "-50px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const getEffectStyles = () => {
    switch(effect) {
      case 'fade':
        return isVisible 
          ? "opacity-100 blur-0" 
          : "opacity-0 blur-sm";
      case 'zoom':
        return isVisible
          ? "opacity-100 scale-100 blur-0"
          : "opacity-0 scale-95 blur-sm";
      case 'fade-up':
      default:
        return isVisible 
          ? "opacity-100 translate-y-0 blur-0 scale-100" 
          : "opacity-0 translate-y-24 blur-sm scale-[0.98]";
    }
  };

  return (
    <div ref={ref} className={className}>
      <div
        className={`transform transition-all ease-[cubic-bezier(0.22,1,0.36,1)] ${getEffectStyles()}`}
        style={{ transitionDuration: `${duration}ms`, transitionDelay: `${delay}ms` }}
      >
        {children}
      </div>
    </div>
  );
};

export default Reveal;