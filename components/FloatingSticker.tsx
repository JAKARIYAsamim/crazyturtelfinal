import React from 'react';

interface FloatingStickerProps {
  src: string;
  alt: string;
  className?: string;
  animationClass?: string;
}

const FloatingSticker: React.FC<FloatingStickerProps> = ({ src, alt, className = "", animationClass = "animate-float" }) => {
  return (
    <div className={`absolute select-none pointer-events-none ${className} ${animationClass} z-20`}>
      <div className="relative group">
        {/* Subtle shadow/outline to make it look like a cutout */}
        <div className="absolute inset-0 bg-black/10 rounded-full transform translate-y-1 translate-x-1 blur-sm" />
        <img 
          src={src} 
          alt={alt} 
          className="relative w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 object-cover rounded-full border-2 border-white/50 shadow-xl hover:scale-105 transition-transform duration-300"
        />
      </div>
    </div>
  );
};

export default FloatingSticker;