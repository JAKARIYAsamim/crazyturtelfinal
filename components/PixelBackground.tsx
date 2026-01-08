import React, { useMemo } from 'react';

const PixelBackground: React.FC = () => {
  // Generate static random pixels for the "digital noise" effect on edges
  const pixels = useMemo(() => {
    const items = [];
    const colors = ['bg-blue-200', 'bg-blue-300', 'bg-blue-100', 'bg-purple-100'];
    
    // Left side cluster
    for (let i = 0; i < 40; i++) {
      items.push({
        id: `l-${i}`,
        left: `${Math.random() * 25}%`,
        top: `${Math.random() * 100}%`,
        size: Math.random() > 0.7 ? 'w-16 h-16' : 'w-8 h-8',
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.5 + 0.2,
        delay: Math.random() * 5, 
        duration: 6 + Math.random() * 4, // Slower duration for floating
      });
    }

    // Right side cluster
    for (let i = 0; i < 40; i++) {
      items.push({
        id: `r-${i}`,
        right: `${Math.random() * 25}%`,
        top: `${Math.random() * 100}%`,
        size: Math.random() > 0.7 ? 'w-20 h-20' : 'w-10 h-10',
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.5 + 0.2,
        delay: Math.random() * 5,
        duration: 6 + Math.random() * 4,
      });
    }
    return items;
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-gradient-to-br from-white via-purple-50 to-blue-50">
      
      {/* Central Glow - Slowly breathing (Organic, not grid-like) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-purple-300/20 blur-[120px] rounded-full animate-[pulse_8s_ease-in-out_infinite]" />

      {/* The Rendered Pixels - Now gently floating instead of blinking */}
      {pixels.map((p) => (
        <div
          key={p.id}
          className={`absolute ${p.size} ${p.color}`}
          style={{
            left: p.left,
            right: p.right,
            top: p.top,
            opacity: p.opacity,
            transform: 'translate(0,0)', 
            // Switched from 'shimmer' to 'float' to avoid the blinking grid effect
            animation: `float ${p.duration}s ease-in-out infinite`,
            animationDelay: `${p.delay}s`
          }}
        />
      ))}

      {/* Hardcoded Big Blocks for Structure (Static now, removed pulse) */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-blue-200/40" />
      <div className="absolute top-32 left-0 w-16 h-16 bg-blue-300/30" />
      <div className="absolute top-0 left-32 w-16 h-16 bg-blue-100/50" />
      
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-blue-200/30" />
      <div className="absolute bottom-40 right-0 w-20 h-20 bg-blue-300/20" />
      <div className="absolute bottom-0 right-40 w-20 h-20 bg-purple-200/30" />

      {/* Grid Texture Overlay - Static (Removed animation) */}
      <div className="absolute inset-0 opacity-[0.03]" 
           style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>
    </div>
  );
};

export default PixelBackground;