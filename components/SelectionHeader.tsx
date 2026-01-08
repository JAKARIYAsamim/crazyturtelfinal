import React from 'react';

interface SelectionHeaderProps {
  text: string;
}

const SelectionHeader: React.FC<SelectionHeaderProps> = ({ text }) => {
  return (
    <div className="relative inline-block p-1">
      {/* The main blue box content */}
      <div className="relative bg-[#a5c5ff] text-white px-6 py-1 md:px-10 md:py-2 text-xl md:text-3xl font-sans font-normal tracking-wide z-10">
        {text}
      </div>
      
      {/* Selection Border & Handles */}
      <div className="absolute inset-0 border border-[#8ab4f8] pointer-events-none z-20">
          {/* Top Left */}
          <div className="absolute -top-1.5 -left-1.5 w-2.5 h-2.5 bg-[#4285f4] border border-white rounded-full shadow-sm" />
          {/* Top Right */}
          <div className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 bg-[#4285f4] border border-white rounded-full shadow-sm" />
          {/* Bottom Left */}
          <div className="absolute -bottom-1.5 -left-1.5 w-2.5 h-2.5 bg-[#4285f4] border border-white rounded-full shadow-sm" />
          {/* Bottom Right */}
          <div className="absolute -bottom-1.5 -right-1.5 w-2.5 h-2.5 bg-[#4285f4] border border-white rounded-full shadow-sm" />
          
          {/* Top Center Stem */}
          <div className="absolute -top-5 left-1/2 w-[1px] h-5 bg-[#8ab4f8] -translate-x-1/2">
             <div className="absolute -top-1 left-1/2 w-2 h-2 bg-[#4285f4] rounded-full border border-white -translate-x-1/2" />
          </div>
      </div>
    </div>
  );
};

export default SelectionHeader;