import React from 'react';
import Reveal from './Reveal';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-black text-white py-12 px-4 md:px-8 border-t border-white/10">
      <Reveal effect="fade">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-8">
            
            {/* Left Block */}
            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-brand-lime rounded-full"></div>
                    <div className="font-serif italic text-2xl">Crazy Turtle Interactive</div>
                </div>
                <div className="text-sm text-gray-500 max-w-xs font-mono">
                    Global consultation agency on 360 degree solution. <br/>
                    Dhaka, Bangladesh.
                </div>
            </div>

            {/* Links */}
            <div className="flex gap-8 text-sm font-bold uppercase tracking-widest">
                <a href="https://www.crazy-turtle.com" className="hover:text-brand-lime hover:underline transition-all">Website</a>
                <a href="#" className="hover:text-brand-lime hover:underline transition-all">LinkedIn</a>
                <a href="#" className="hover:text-brand-lime hover:underline transition-all">Twitter</a>
            </div>

            {/* Copyright */}
            <div className="text-gray-600 text-xs font-mono">
                © {new Date().getFullYear()} Crazy Turtle Interactive.
            </div>

        </div>
      </Reveal>
    </footer>
  );
};

export default Footer;