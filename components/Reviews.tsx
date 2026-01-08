import React, { useRef, useState, useEffect } from 'react';
import Reveal from './Reveal';

const reviews = [
  {
    quote: "The way they stir the spoons to create the perfect mixture of strategy and creative is unmatched.",
    author: "Mahindra Group",
    role: "Strategic Partner",
    rating: 5
  },
  {
    quote: "Crazy Turtle transformed our imaginations into reality. Their RE facilities saved us 90% in costs.",
    author: "Bombay Sweets",
    role: "Industrial Client",
    rating: 5
  },
  {
    quote: "From TVCs to app development, they provide a 360-degree solution that truly stands out in the galaxy of brands.",
    author: "Suzuki Bangladesh",
    role: "Media Client",
    rating: 5
  },
  {
    quote: "A holistic approach that studies the economy and market to ensure we stay at the top of our competitors.",
    author: "Bando Design",
    role: "Manufacturing Client",
    rating: 5
  }
];

const Star: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-brand-lime">
    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
  </svg>
);

const Reviews: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Scroll speed multiplier
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  // Triple the reviews to ensure seamless looping for the marquee animation
  const duplicatedReviews = [...reviews, ...reviews, ...reviews];

  return (
    <section id="reviews" className="w-full bg-[#f4f4f5] border-t border-black text-black py-24 md:py-32 relative overflow-hidden flex flex-col justify-center">
        <div className="container mx-auto px-6 mb-16 md:mb-24 flex flex-col md:flex-row items-end justify-between gap-8">
            <Reveal>
                <h2 className="text-5xl md:text-8xl font-serif italic tracking-tighter leading-[0.9]">
                    Success<br/>Stories
                </h2>
            </Reveal>
            <Reveal delay={200}>
                <div className="flex items-center gap-4">
                    <div className="flex gap-1">
                        {[1,2,3,4,5].map(i => <Star key={i} />)}
                    </div>
                    <span className="font-mono text-xs uppercase tracking-widest text-gray-500">Ultimate Satisfaction Guaranteed</span>
                </div>
            </Reveal>
        </div>

        <Reveal delay={400} effect="fade">
            <div 
              className={`w-full overflow-hidden cursor-grab active:cursor-grabbing select-none`}
              onMouseDown={handleMouseDown}
              onMouseLeave={handleMouseLeave}
              onMouseUp={handleMouseUp}
              onMouseMove={handleMouseMove}
            >
                <div 
                    ref={scrollRef}
                    className={`flex gap-8 py-8 px-4 overflow-x-auto no-scrollbar scroll-smooth ${!isDragging ? 'animate-marquee' : ''} group-hover:[animation-play-state:paused]`}
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {duplicatedReviews.map((review, i) => (
                        <div 
                            key={i} 
                            className="inline-block w-[320px] md:w-[550px] bg-white border-2 border-black p-8 md:p-10 whitespace-normal flex-shrink-0 shadow-[4px_4px_0px_0px_rgba(0,134,97,1)] hover:shadow-[10px_10px_0px_0px_rgba(0,134,97,1)] transition-all duration-300 pointer-events-none"
                        >
                            <div className="flex gap-1 mb-6 opacity-60">
                                {[...Array(review.rating)].map((_, i) => <Star key={i} />)}
                            </div>
                            <p className="text-xl md:text-2xl font-medium leading-tight mb-8 font-sans">
                                "{review.quote}"
                            </p>
                            <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
                                <div className="w-10 h-10 bg-brand-lime rounded-full flex items-center justify-center text-white font-bold font-mono text-xs">
                                    {review.author.charAt(0)}
                                </div>
                                <div>
                                    <div className="font-bold text-sm uppercase tracking-wide">{review.author}</div>
                                    <div className="text-gray-500 text-[10px] font-mono uppercase tracking-widest">{review.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Reveal>

        <style>{`
            .no-scrollbar::-webkit-scrollbar {
                display: none;
            }
            @keyframes marquee {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
            }
            .animate-marquee {
                animation: marquee 40s linear infinite;
                display: flex;
                width: max-content;
            }
            /* Pause marquee on drag or container hover if desired */
            .cursor-grabbing .animate-marquee {
                animation-play-state: paused;
            }
        `}</style>
    </section>
  );
};

export default Reviews;