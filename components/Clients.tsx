import React, { useState, useEffect, useRef } from 'react';
import Reveal from './Reveal';

const brandsRow1 = [
  "TVS", "Suzuki", "Mahindra", "Hitachi", "World Bank", "Bridgestone", "Mitsubishi", "Bajaj"
];

const brandsRow2Logos = [
  { name: "SREDA", url: "https://www.bssnews.net/assets/news_photos/2025/12/18/image-343193-1766066801.jpg" },
  { name: "EY", url: "https://upload.wikimedia.org/wikipedia/commons/3/34/EY_logo_2013.svg" },
  { name: "UNDP", url: "https://upload.wikimedia.org/wikipedia/commons/b/b8/UNDP_logo.svg" },
  { name: "GIZ", url: "https://upload.wikimedia.org/wikipedia/commons/0/03/GIZ_Logo.svg" },
  { name: "Haque", url: "https://haquegroup.com/wp-content/uploads/2021/08/haque-logo-1.png" },
  { name: "Best Electronics", url: "https://www.bestelectronics.com.bd/pub/media/logo/stores/1/BE-Final-Logo-2021.png" },
  { name: "a2i", url: "https://a2i.gov.bd/wp-content/themes/a2i/assets/img/a2i-logo.png" },
  { name: "World Bank", url: "https://www.un.org/sites/un2.un.org/files/field/image/world-bank-logo_0.jpg" }
];

const Separator: React.FC<{ index: number }> = ({ index }) => {
  const shapes = [
    <svg key="1" width="30" height="30" viewBox="0 0 24 24" fill="currentColor" className="text-brand-lime w-6 h-6 md:w-16 md:h-16"><path d="M12 2L14.4 8.6L21.4 9.6L16.4 14.6L17.6 21.6L12 18.6L6.4 21.6L7.6 14.6L2.6 9.6L9.6 8.6L12 2Z"/></svg>,
    <svg key="2" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-black w-6 h-6 md:w-16 md:h-16"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    <svg key="3" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400 w-6 h-6 md:w-16 md:h-16"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"/></svg>,
    <span key="4" className="font-mono text-3xl md:text-8xl text-brand-lime font-bold">/</span>
  ];
  return (
    <div className="flex items-center justify-center mx-6 md:mx-16">
      {shapes[index % shapes.length]}
    </div>
  );
}

const CountingValue: React.FC<{ value: string }> = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);
  const match = value.match(/(\d+)(.*)/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const animate = () => {
      start += increment;
      if (start < target) {
        setDisplayValue(Math.floor(start));
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(target);
      }
    };
    requestAnimationFrame(animate);
  }, [isVisible, target]);

  return <span ref={containerRef}>{displayValue}{suffix}</span>;
};

interface BrandItem { name: string; url?: string; }

interface BrandTickerProps {
  items: (string | BrandItem)[];
  direction: 'left' | 'right';
  speed?: string;
  variant?: 'fill' | 'outline';
  fontClass?: string;
}

const BrandTicker: React.FC<BrandTickerProps> = ({ items, direction, speed = '30s', variant = 'fill', fontClass = "font-sans font-bold" }) => {
  return (
    <div className="flex overflow-hidden relative w-full select-none border-y border-black/10 bg-white hover:bg-gray-50 transition-colors duration-500">
      <div className={`flex whitespace-nowrap py-4 md:py-12 items-center ${direction === 'left' ? 'animate-marquee' : 'animate-marquee-reverse'}`} style={{ animationDuration: speed }}>
        {[...items, ...items, ...items].map((item, i) => {
          const isObject = typeof item !== 'string';
          const name = isObject ? (item as BrandItem).name : (item as string);
          const logoUrl = isObject ? (item as BrandItem).url : null;
          return (
            <div key={i} className="flex items-center group cursor-pointer h-12 md:h-32">
               <Separator index={i} />
               {logoUrl ? (
                 <div className="h-8 md:h-24 w-auto flex items-center justify-center px-2">
                    <img src={logoUrl} alt={name} className="h-full w-auto object-contain grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500" />
                 </div>
               ) : (
                 <span className={`text-4xl md:text-9xl tracking-tighter transition-all duration-300 transform group-hover:scale-105 group-hover:text-brand-lime ${fontClass} ${variant === 'outline' ? 'text-transparent [-webkit-text-stroke:1px_#000]' : 'text-black'}`}>
                  {name.toUpperCase()}
                </span>
               )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Metric: React.FC<{ label: string; value: string; desc: string }> = ({ label, value, desc }) => (
    <div className="flex flex-col gap-2 p-5 md:p-6 border-b md:border-b-0 md:border-l border-black/10 first:border-l-0 min-w-[160px] md:min-w-[200px]">
        <span className="font-mono text-[10px] uppercase tracking-widest text-gray-500">{label}</span>
        <span className="text-3xl md:text-5xl font-serif italic text-black"><CountingValue value={value} /></span>
        <span className="text-[10px] md:text-xs text-gray-600 font-medium max-w-[180px]">{desc}</span>
    </div>
)

const Clients: React.FC = () => {
  return (
    <section className="w-full bg-[#fdfbf7] py-16 md:py-32 overflow-hidden flex flex-col justify-center relative">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      <div className="container mx-auto px-6 mb-12 md:mb-20 relative z-10">
        <Reveal>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-8 border-b-2 border-black pb-8">
                <div className="max-w-2xl">
                     <div className="flex items-center gap-3 mb-4">
                        <div className="w-2 h-2 bg-brand-lime rounded-full animate-pulse"></div>
                        <span className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-gray-400">[ WE_POWER_BRANDS ]</span>
                     </div>
                     <h2 className="text-4xl md:text-8xl font-medium tracking-tight leading-[1] md:leading-[0.9]">
                        Global Impact<br/>
                        <span className="font-serif italic text-gray-400">Local expertise.</span>
                    </h2>
                </div>
                <div className="md:text-right">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-gray-500 mb-1 md:mb-2">Projects Delivered</p>
                    <p className="text-3xl md:text-4xl font-bold">250<span className="text-brand-lime">+</span></p>
                </div>
            </div>
        </Reveal>
      </div>
      <div className="flex flex-col gap-0 border-t border-black relative z-10">
          <Reveal delay={100} effect="fade">
             <BrandTicker items={brandsRow1} direction="left" speed="40s" variant="fill" fontClass="font-sans font-black" />
          </Reveal>
          <Reveal delay={200} effect="fade">
             <BrandTicker items={brandsRow2Logos} direction="right" speed="50s" />
          </Reveal>
      </div>
      <div className="container mx-auto px-6 mt-12 md:mt-20 relative z-10">
          <Reveal delay={300}>
             <div className="bg-white border border-black/10 shadow-sm flex flex-col md:flex-row items-stretch md:items-center">
                 <Metric label="Engagement" value="95%" desc="Successful consumer engagement across all campaigns." />
                 <Metric label="Media Coverage" value="90%" desc="Increase in media visibility for our partnered brands." />
                 <Metric label="User Base" value="30k+" desc="Active users on our developed digital platforms." />
                 <div className="p-6 md:p-8 flex-grow flex justify-center md:justify-end items-center">
                    <button className="group flex items-center gap-3 md:gap-4 text-[10px] md:text-sm font-bold uppercase tracking-widest hover:text-brand-lime transition-colors">
                        Partnership Inquiries
                        <div className="w-8 h-8 rounded-full border border-black flex items-center justify-center group-hover:bg-brand-lime group-hover:text-white transition-all">→</div>
                    </button>
                 </div>
             </div>
          </Reveal>
      </div>
    </section>
  );
};
export default Clients;