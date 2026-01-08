import React, { useEffect, useState } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [hideText, setHideText] = useState(false);
  const [slideUp, setSlideUp] = useState(false);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Random increment for organic feel
        const increment = Math.random() * 12; 
        return Math.min(prev + increment, 100);
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      // Animation Sequence:
      // 1. Text fades/blurs out quickly
      setTimeout(() => setHideText(true), 200);
      
      // 2. The black curtain slides up
      setTimeout(() => {
          setSlideUp(true);
      }, 800);

      // 3. Callback to parent to unmount/finish
      // Wait for the slide transition (1000ms) to complete
      setTimeout(() => {
        onComplete();
      }, 1800); 
    }
  }, [progress, onComplete]);

  return (
    <div 
        className={`fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center transition-transform duration-[1000ms] ease-[cubic-bezier(0.83,0,0.17,1)] ${slideUp ? '-translate-y-full' : 'translate-y-0'}`}
    >
        {/* Central Counter */}
        <div className={`relative transition-all duration-700 ease-out transform ${hideText ? 'opacity-0 scale-90 blur-lg' : 'opacity-100 scale-100 blur-0'}`}>
             <div className="flex items-start mix-blend-difference">
                 <span className="text-7xl md:text-[10rem] font-serif italic text-[#e5e5e5] leading-none tracking-tighter">
                    {Math.floor(progress)}
                 </span>
                 <span className="text-xl md:text-3xl font-mono text-brand-lime mt-2 md:mt-6 ml-2 md:ml-4 font-bold">%</span>
             </div>
        </div>

        {/* Footer Info */}
        <div className={`absolute bottom-8 md:bottom-12 left-0 w-full px-6 md:px-12 flex justify-between items-end font-mono text-[10px] md:text-xs uppercase tracking-widest text-[#555] transition-opacity duration-500 ${hideText ? 'opacity-0' : 'opacity-100'}`}>
            <div className="flex flex-col gap-1">
                <span>PixelPop Agency®</span>
                <span>Est. 2024</span>
            </div>
            <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full bg-brand-lime ${progress < 100 ? 'animate-pulse' : ''}`}></div>
                <span className="text-brand-lime">{progress === 100 ? 'System Ready' : 'Initializing Asset Library...'}</span>
            </div>
        </div>
        
        {/* Progress Bar Line */}
        <div className="absolute bottom-0 left-0 h-1 bg-brand-lime transition-all duration-100 ease-linear" style={{ width: `${progress}%` }}></div>
    </div>
  );
};

export default LoadingScreen;