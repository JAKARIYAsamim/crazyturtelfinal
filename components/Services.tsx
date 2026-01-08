import React, { useState } from 'react';
import Reveal from './Reveal';

const services = [
  { 
    id: '01', 
    category: "E-commerce",
    name: "International Market Expansion System", 
    desc: "A localized, high-conversion infrastructure for global retail growth.",
    tags: ["Cross-border", "Multi-currency", "Localized UX"] 
  },
  { 
    id: '02', 
    category: "WordPress",
    name: "High-Performance Headless Architecture", 
    desc: "Blazing fast speed and enterprise security using decoupled CMS solutions.",
    tags: ["React/Next.js", "Headless CMS", "Core Web Vitals"] 
  },
  { 
    id: '03', 
    category: "SharePoint",
    name: "Corporate Intelligent Intranet & Governance", 
    desc: "Seamless document flow and automated compliance for large-scale enterprises.",
    tags: ["Enterprise Search", "Data Governance", "Workflows"] 
  },
  { 
    id: '04', 
    category: "AI Agent Building",
    name: "Autonomous Lead-to-CRM Sales Agent", 
    desc: "Self-optimizing AI agents that qualify, nurture, and log leads 24/7.",
    tags: ["LLM Integration", "Lead Gen", "Automation"] 
  },
  { 
    id: '05', 
    category: "Digital Marketing",
    name: "AI Engine Optimization (AEO) & Growth Engine", 
    desc: "Optimizing your brand for the age of Answer Engines and AI Search.",
    tags: ["AEO", "Growth Hacking", "Predictive Analytics"] 
  },
  { 
    id: '06', 
    category: "Hybrid (Web + AI)",
    name: "AI-Powered Customer Support & Booking Portal", 
    desc: "End-to-end customer lifecycle management powered by intelligent logic.",
    tags: ["Booking Logic", "RAG Systems", "CRM Sync"] 
  },
  { 
    id: '07', 
    category: "SharePoint/AI",
    name: "Automated Document Intelligence & Extraction", 
    desc: "Transforming unstructured documents into actionable business intelligence.",
    tags: ["OCR", "Classification", "AI Models"] 
  },
  { 
    id: '08', 
    category: "Business Automation",
    name: "Workflow-Driven CRM & AI Integration", 
    desc: "Eliminating repetitive tasks by connecting your tech stack through AI.",
    tags: ["SaaS Integration", "Logic Flows", "Efficiency"] 
  }
];

const Marquee: React.FC<{ reverse?: boolean }> = ({ reverse }) => (
  <div className="bg-brand-lime border-y border-black py-3 md:py-5 overflow-hidden select-none relative z-20">
    <div className={`flex gap-12 md:gap-24 whitespace-nowrap ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
      {Array(10).fill("").map((_, i) => (
         <div key={i} className="flex items-center gap-12 md:gap-24">
            <span className="text-xl md:text-4xl font-mono font-black uppercase tracking-widest text-white">
                ELITE PACKAGES
            </span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 md:w-8 md:h-8 text-white animate-spin-slow">
                <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="currentColor"/>
            </svg>
            <span className="text-xl md:text-4xl font-mono font-black uppercase tracking-widest text-white">
                CRAZY TURTLE
            </span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 md:w-8 md:h-8 text-white animate-spin-slow">
                 <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="currentColor"/>
            </svg>
         </div>
      ))}
    </div>
  </div>
);

const Services: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="services" className="w-full min-h-screen bg-white text-black relative z-20 overflow-hidden flex flex-col">
      <Reveal className="flex-none" effect="fade">
        <Marquee />
      </Reveal>

      <div className="flex-grow flex flex-col justify-center container mx-auto px-4 md:px-8 max-w-[98%] xl:max-w-7xl py-12 md:py-24">
        <Reveal>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 px-2 md:px-4">
                <h2 className="text-6xl md:text-9xl font-serif italic tracking-tighter leading-[0.85] mb-8 md:mb-0">
                    High-Ticket<br/>Solutions
                </h2>
                <div className="max-w-md text-base md:text-xl font-sans text-gray-500 leading-relaxed border-l-2 border-brand-lime pl-8">
                    Targeted systems designed for enterprise growth and technical dominance. We don't just build; we engineer outcomes.
                </div>
            </div>
        </Reveal>

        <Reveal delay={200}>
            <div className="flex flex-col border-t-2 border-black">
            {services.map((service, index) => (
                <div 
                key={service.id} 
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative border-b-2 border-black cursor-pointer overflow-hidden"
                >
                <div className="absolute inset-0 bg-brand-lime origin-top transform scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] z-0"></div>
                <div className="relative z-10 w-full px-2 md:px-8 py-10 md:py-14 flex flex-col lg:flex-row justify-between items-start lg:items-center">
                    <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12 w-full lg:w-[60%] mb-8 lg:mb-0">
                    <div className="flex flex-col">
                        <span className={`font-mono text-xs font-bold tracking-wider transition-colors duration-300 ${hoveredIndex === index ? 'text-white' : 'text-gray-400'}`}>
                            ({service.id}) {service.category.toUpperCase()}
                        </span>
                    </div>
                    <h3 className={`text-3xl md:text-5xl xl:text-6xl font-medium tracking-tight leading-none transition-all duration-300 ${hoveredIndex === index ? 'text-white translate-x-1 md:translate-x-4' : 'text-black'}`}>
                        {service.name}
                    </h3>
                    </div>

                    <div className="w-full lg:w-[40%] flex flex-col lg:items-end gap-6 relative">
                        <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20">
                            <div className={`w-24 h-24 rounded-full border border-white/20 flex items-center justify-center transition-all duration-500 ease-out ${hoveredIndex === index ? 'bg-black scale-100 rotate-0' : 'bg-transparent scale-50 rotate-45 opacity-0'}`}>
                                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white">
                                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                                </svg>
                            </div>
                        </div>
                        <p className={`text-base md:text-xl font-serif italic max-w-sm lg:text-right transition-all duration-500 delay-75 lg:pr-24
                            ${hoveredIndex === index ? 'text-white lg:translate-y-0 opacity-100' : 'text-gray-600 lg:translate-y-8 lg:opacity-0'}
                        `}>
                            {service.desc}
                        </p>
                        <div className={`flex flex-wrap lg:justify-end gap-2 transition-all duration-500 delay-100 lg:pr-24
                            ${hoveredIndex === index ? 'lg:translate-y-0 lg:opacity-100' : 'lg:translate-y-8 lg:opacity-0'}
                        `}>
                            {service.tags.map((tag, i) => (
                                <span key={i} className={`px-3 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-wider border transition-colors duration-300
                                    ${hoveredIndex === index ? 'bg-black/10 border-white/20 text-white' : 'bg-gray-100 border-gray-200 text-gray-500'}
                                `}>
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
                </div>
            ))}
            </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Services;