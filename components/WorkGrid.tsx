import React from 'react';
import Reveal from './Reveal';

interface ProjectProps {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  theme: 'lime' | 'purple' | 'blue' | 'pink';
  services: string[];
}

const projects: ProjectProps[] = [
  { 
    id: '01', 
    title: "Solar EPC - Bombay Sweets", 
    category: "RE Consultation", 
    year: "2024", 
    description: "Installation of a 150.26kWp rooftop solar energy plant reducing dependency on diesel generators and saving 90% in electricity costs.",
    theme: "lime",
    services: ["Solar EPC", "Grid-Tied System", "Energy Consultation"]
  },
  { 
    id: '02', 
    title: "Tally Business Manager", 
    category: "App Development", 
    year: "20,000+ Users", 
    description: "The leading business finance manager for micro merchants, providing income-expense tracking for small businesses across the region.",
    theme: "purple",
    services: ["UI/UX Design", "Fintech Solution", "Mobile App"]
  },
  { 
    id: '03', 
    title: "Solar EPC - Bando Design", 
    category: "RE Consultation", 
    year: "2024", 
    description: "Utilizing a 5,500 sqft rooftop to install a 62.1 KWp system with Longi Solar modules and Huawei inverters for industrial efficiency.",
    theme: "blue",
    services: ["Renewable Energy", "Industrial Solar", "Consultancy"]
  },
  { 
    id: '04', 
    title: "Circleliner Platform", 
    category: "Web Development", 
    year: "10,000+ Users", 
    description: "A professional networking platform designed to facilitate global professional communities with seamless UI/UX standards.",
    theme: "pink",
    services: ["Social Platform", "Web Architecture", "Engagement Tool"]
  },
];

const DarkSelectionHeader: React.FC<{ text: string }> = ({ text }) => {
  return (
    <div className="relative inline-block p-2 group select-none scale-90 md:scale-100 origin-left">
      <div className="relative bg-transparent border-2 border-brand-lime text-brand-lime px-6 py-2 md:px-8 md:py-3 text-lg md:text-xl font-mono uppercase tracking-[0.2em] font-bold z-10 group-hover:bg-brand-lime group-hover:text-black transition-colors duration-300">
        {text}
      </div>
      <div className="absolute -top-1 -left-1 w-2.5 h-2.5 bg-white border border-black z-20" />
      <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white border border-black z-20" />
      <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-white border border-black z-20" />
      <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-white border border-black z-20" />
    </div>
  );
};

const PixelArt: React.FC<{ theme: string }> = ({ theme }) => {
    const colors = {
        lime: 'bg-brand-lime',
        purple: 'bg-[#e9d5ff]',
        blue: 'bg-[#93c5fd]',
        pink: 'bg-pink-400'
    };
    const colorClass = colors[theme as keyof typeof colors] || colors.lime;

    return (
        <div className="absolute inset-0 overflow-hidden bg-[#111]">
            <div className={`absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,_var(--brand-lime),transparent_70%)]`}></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] opacity-20">
                 <div className="grid grid-cols-12 gap-2 w-full h-full transform -rotate-12 scale-150">
                    {Array.from({ length: 60 }).map((_, i) => (
                        <div key={i} className={`${colorClass} w-full h-full opacity-0 animate-pulse`} 
                             style={{ 
                                 animationDuration: `${2 + Math.random() * 3}s`,
                                 animationDelay: `${Math.random() * 2}s`,
                                 opacity: Math.random() > 0.7 ? 0.3 : 0
                             }}></div>
                    ))}
                 </div>
            </div>
            <div className="absolute inset-0 opacity-[0.15]" 
                 style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
            </div>
        </div>
    )
}

const WorkGrid: React.FC = () => {
  return (
    <section id="work" className="w-full bg-[#050505] text-[#e5e5e5] relative z-10 border-t border-white/10">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20" 
           style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '60px 60px' }}>
      </div>

      <div className="w-full px-6 md:px-12 pt-24 pb-8 md:pt-40 md:pb-20 relative z-10 flex flex-col md:flex-row items-start md:items-end justify-between bg-gradient-to-b from-[#050505] to-transparent">
         <div className="flex flex-col items-start gap-6 md:gap-8 w-full md:w-auto">
             <Reveal>
                <DarkSelectionHeader text="Portfolio" />
             </Reveal>
             <Reveal delay={200}>
                <h2 className="text-5xl md:text-[8rem] leading-[1] font-serif italic tracking-tighter text-white mix-blend-difference">
                    Consultation<br className="hidden md:block" /> Works
                </h2>
             </Reveal>
         </div>
      </div>

      <div className="w-full relative pb-[10vh]"> 
        {projects.map((project, index) => (
          <div 
            key={project.id}
            className="sticky top-0 w-full h-screen flex items-center justify-center p-4 md:p-6 overflow-hidden"
            style={{ zIndex: index + 1 }}
          >
            <div className="relative w-full h-full md:h-[90vh] bg-[#0a0a0a] rounded-3xl md:rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl flex flex-col md:flex-row group transition-transform duration-500 ease-out hover:scale-[1.01]">
                {/* Visual Side */}
                <div className="w-full md:w-[45%] h-[25vh] md:h-full relative overflow-hidden border-b md:border-b-0 md:border-r border-white/10 bg-[#000]">
                    <PixelArt theme={project.theme} />
                    <div className="absolute top-4 left-4 z-20">
                         <div className="bg-black/40 backdrop-blur-md border border-white/10 text-white font-mono text-[9px] md:text-xs px-2 py-1 rounded-full uppercase tracking-widest flex items-center gap-1.5">
                            <div className={`w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-brand-lime animate-pulse`}></div>
                            Live Project
                         </div>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 opacity-10 md:opacity-20 mix-blend-overlay">
                        <span className="text-[25vw] md:text-[20vw] font-bold tracking-tighter text-white">{project.id}</span>
                    </div>
                </div>

                {/* Content Side */}
                <div className="w-full md:w-[55%] flex-grow h-0 md:h-full relative bg-[#080808] flex flex-col">
                    <div className="w-full border-b border-white/10 p-4 md:px-10 md:py-6 flex justify-between items-center bg-white/[0.02]">
                        <div className="flex items-center gap-3 md:gap-4">
                            <span className="text-brand-lime font-mono text-lg md:text-2xl font-bold tracking-tighter">/{project.id}</span>
                            <div className="h-3 w-px bg-white/20"></div>
                            <span className="text-gray-400 font-mono text-[9px] md:text-xs uppercase tracking-widest">{project.category}</span>
                        </div>
                        <div className="font-mono text-[9px] md:text-xs text-gray-500 border border-white/10 px-2 md:px-3 py-1 rounded-full bg-white/5">
                            {project.year}
                        </div>
                    </div>

                    <div className="flex-grow flex flex-col justify-center p-5 md:p-12 relative overflow-y-auto">
                        <h3 className="text-3xl md:text-7xl lg:text-8xl font-serif italic text-white mb-4 md:mb-8 leading-[1] tracking-tight group-hover:text-brand-lime transition-all duration-500">
                           {project.title}
                        </h3>
                        <div className="w-12 md:w-16 h-0.5 md:h-1 bg-brand-lime mb-4 md:mb-8 transform origin-left group-hover:scale-x-150 transition-transform duration-500"></div>
                        <p className="text-gray-400 text-sm md:text-2xl font-light leading-relaxed max-w-xl">
                            {project.description}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 border-t border-white/10 divide-x divide-white/10 bg-white/[0.01]">
                        <div className="p-4 md:p-8 flex flex-col justify-between gap-2 md:gap-4">
                            <span className="text-[9px] uppercase tracking-widest text-gray-600 font-mono block">Solutions</span>
                            <div className="flex flex-wrap gap-1.5 md:gap-2">
                               {project.services.slice(0, 2).map((tag, i) => (
                                   <span key={i} className="text-[10px] md:text-sm text-gray-300 font-sans border-b border-brand-lime/20 pb-0.5">{tag}</span>
                               ))}
                            </div>
                        </div>
                        <div className="p-4 md:p-8 flex flex-col justify-between items-start md:items-end group/btn cursor-pointer hover:bg-white/5 transition-colors">
                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-white/20 flex items-center justify-center text-white mb-1 md:mb-0 group-hover/btn:bg-brand-lime group-hover/btn:text-black group-hover/btn:border-brand-lime transition-all duration-300">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transform group-hover/btn:-rotate-45 transition-transform duration-300">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </div>
                            <span className="text-[9px] md:text-xs font-mono uppercase tracking-widest text-white/50 group-hover/btn:text-white transition-colors">View</span>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorkGrid;