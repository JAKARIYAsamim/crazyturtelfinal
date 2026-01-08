import React, { useState, useEffect } from 'react';
import { AppConfig } from '../App';

interface AdminPanelProps {
  config: AppConfig;
  setConfig: React.Dispatch<React.SetStateAction<AppConfig>>;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ config, setConfig }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const ADMIN_PASSWORD = "pixeladmin";

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key === 'a') {
        setIsOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Invalid password");
    }
  };

  const updateConfig = (section: keyof AppConfig, field: string, value: string) => {
    setConfig(prev => ({
      ...prev,
      [section]: {
        ...(prev[section] as any),
        [field]: value
      }
    }));
  };

  if (!isOpen) return (
    <button 
      onClick={() => setIsOpen(true)}
      className="fixed bottom-6 left-6 z-[9999] flex items-center gap-2 px-3 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/40 hover:text-white hover:bg-white/20 transition-all shadow-lg group"
      title="Admin Panel (Alt+A)"
    >
      <div className="w-5 h-5 flex items-center justify-center group-hover:rotate-90 transition-transform duration-500">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
          <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
        </svg>
      </div>
      <span className="text-[10px] font-mono uppercase tracking-widest font-bold">Admin Panel</span>
    </button>
  );

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#111] w-full max-w-2xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/40">
          <h2 className="text-white font-mono text-sm uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 bg-brand-lime rounded-full animate-pulse"></span>
            Agency Admin Panel
          </h2>
          <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-white transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
          </button>
        </div>

        {!isAuthenticated ? (
          <form onSubmit={handleLogin} className="p-12 flex flex-col items-center gap-6">
            <div className="text-center mb-4">
              <h3 className="text-2xl font-serif italic text-white mb-2">Restricted Access</h3>
              <p className="text-gray-500 text-xs font-mono uppercase">Enter password to unlock customization</p>
            </div>
            <input 
              autoFocus
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-64 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-lime transition-all text-center"
            />
            {error && <p className="text-red-500 text-xs font-mono">{error}</p>}
            <button type="submit" className="px-8 py-3 bg-brand-lime text-black font-bold uppercase text-xs tracking-widest hover:scale-105 transition-transform">
              Unlock
            </button>
            <p className="text-[10px] text-gray-700 font-mono mt-8">Default: pixeladmin</p>
          </form>
        ) : (
          <div className="p-8 overflow-y-auto custom-scrollbar flex flex-col gap-10">
            
            {/* Global Colors */}
            <section>
              <h4 className="text-[10px] font-mono uppercase text-brand-lime mb-4 tracking-[0.2em] border-b border-brand-lime/20 pb-2">Theme Colors</h4>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-500 uppercase font-mono">Brand Primary (Lime)</label>
                  <div className="flex gap-2">
                    <input type="color" value={config.colors.brandLime} onChange={(e) => updateConfig('colors', 'brandLime', e.target.value)} className="w-12 h-10 bg-transparent cursor-pointer rounded overflow-hidden" />
                    <input type="text" value={config.colors.brandLime} onChange={(e) => updateConfig('colors', 'brandLime', e.target.value)} className="flex-grow bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-xs font-mono" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-500 uppercase font-mono">Background Black</label>
                  <div className="flex gap-2">
                    <input type="color" value={config.colors.brandBlack} onChange={(e) => updateConfig('colors', 'brandBlack', e.target.value)} className="w-12 h-10 bg-transparent cursor-pointer rounded overflow-hidden" />
                    <input type="text" value={config.colors.brandBlack} onChange={(e) => updateConfig('colors', 'brandBlack', e.target.value)} className="flex-grow bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-xs font-mono" />
                  </div>
                </div>
              </div>
            </section>

            {/* Navbar Section */}
            <section>
              <h4 className="text-[10px] font-mono uppercase text-brand-lime mb-4 tracking-[0.2em] border-b border-brand-lime/20 pb-2">Navigation & Logo</h4>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-[10px] text-gray-500 uppercase font-mono">Logo Text</label>
                        <input type="text" value={config.navbar.logoText} onChange={(e) => updateConfig('navbar', 'logoText', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-xs" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] text-gray-500 uppercase font-mono">Logo Color</label>
                        <div className="flex gap-2">
                            <input type="color" value={config.navbar.logoColor} onChange={(e) => updateConfig('navbar', 'logoColor', e.target.value)} className="w-10 h-8 bg-transparent cursor-pointer" />
                            <input type="text" value={config.navbar.logoColor} onChange={(e) => updateConfig('navbar', 'logoColor', e.target.value)} className="flex-grow bg-white/5 border border-white/10 rounded px-2 text-white text-[10px]" />
                        </div>
                    </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-500 uppercase font-mono">Logo Subtitle</label>
                  <input type="text" value={config.navbar.logoSub} onChange={(e) => updateConfig('navbar', 'logoSub', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-xs" />
                </div>
              </div>
            </section>

            {/* Hero Section */}
            <section>
              <h4 className="text-[10px] font-mono uppercase text-brand-lime mb-4 tracking-[0.2em] border-b border-brand-lime/20 pb-2">Hero Section</h4>
              <div className="grid grid-cols-1 gap-6">
                {/* Text Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-[10px] text-gray-500 uppercase font-mono">Tagline (Top Box)</label>
                        <input type="text" value={config.hero.tag} onChange={(e) => updateConfig('hero', 'tag', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-xs" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] text-gray-500 uppercase font-mono">Headline Color</label>
                        <div className="flex gap-2">
                            <input type="color" value={config.hero.headlineColor} onChange={(e) => updateConfig('hero', 'headlineColor', e.target.value)} className="w-10 h-8 bg-transparent" />
                            <input type="text" value={config.hero.headlineColor} onChange={(e) => updateConfig('hero', 'headlineColor', e.target.value)} className="flex-grow bg-white/5 border border-white/10 rounded px-2 text-white text-[10px]" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] text-gray-500 uppercase font-mono">Headline Line 1</label>
                        <input type="text" value={config.hero.line1} onChange={(e) => updateConfig('hero', 'line1', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-xs" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] text-gray-500 uppercase font-mono">Headline Line 2</label>
                        <input type="text" value={config.hero.line2} onChange={(e) => updateConfig('hero', 'line2', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-xs" />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-[10px] text-gray-500 uppercase font-mono">Highlight Tag Text</label>
                        <input type="text" value={config.hero.highlight} onChange={(e) => updateConfig('hero', 'highlight', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-xs" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] text-gray-500 uppercase font-mono">Subheadline</label>
                        <input type="text" value={config.hero.subheadline} onChange={(e) => updateConfig('hero', 'subheadline', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-xs" />
                    </div>
                </div>

                {/* CTA Styling */}
                <div className="space-y-4 pt-4 border-t border-white/5">
                    <label className="text-[10px] text-gray-400 uppercase font-mono block">CTA Button Customization</label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <label className="text-[10px] text-gray-600 uppercase font-mono">Button Text</label>
                            <input type="text" value={config.hero.cta} onChange={(e) => updateConfig('hero', 'cta', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded px-3 py-2 text-white text-xs" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] text-gray-600 uppercase font-mono">Gradient Start</label>
                            <div className="flex gap-2">
                                <input type="color" value={config.hero.ctaGradientFrom} onChange={(e) => updateConfig('hero', 'ctaGradientFrom', e.target.value)} className="w-8 h-8 bg-transparent" />
                                <input type="text" value={config.hero.ctaGradientFrom} onChange={(e) => updateConfig('hero', 'ctaGradientFrom', e.target.value)} className="flex-grow bg-white/5 border border-white/10 rounded px-2 text-white text-[10px]" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] text-gray-600 uppercase font-mono">Gradient End</label>
                            <div className="flex gap-2">
                                <input type="color" value={config.hero.ctaGradientTo} onChange={(e) => updateConfig('hero', 'ctaGradientTo', e.target.value)} className="w-8 h-8 bg-transparent" />
                                <input type="text" value={config.hero.ctaGradientTo} onChange={(e) => updateConfig('hero', 'ctaGradientTo', e.target.value)} className="flex-grow bg-white/5 border border-white/10 rounded px-2 text-white text-[10px]" />
                            </div>
                        </div>
                    </div>
                </div>
              </div>
            </section>

            <button 
              onClick={() => setIsAuthenticated(false)}
              className="mt-6 text-[10px] text-gray-600 hover:text-white transition-colors font-mono uppercase tracking-widest flex items-center gap-2"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>
              Logout Session
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;