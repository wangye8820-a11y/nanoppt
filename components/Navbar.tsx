import React, { useState, useEffect } from 'react';
import clsx from 'clsx';

interface NavbarProps {
  onStart: () => void;
  onTemplates: () => void;
  onPricing: () => void;
}

const Logo = () => (
  <div className="flex items-center gap-2 select-none">
    <div className="relative w-6 h-6 flex items-center justify-center">
      <div className="absolute inset-0 bg-white blur-sm opacity-40 rounded-full"></div>
      <div className="w-1.5 h-1.5 bg-white rounded-full z-10 relative"></div>
      <svg className="absolute w-full h-full animate-[spin_10s_linear_infinite]" viewBox="0 0 100 100">
        <path d="M50,10 A40,40 0 0,1 90,50" fill="none" stroke="white" strokeWidth="1" strokeOpacity="0.4" />
        <path d="M50,90 A40,40 0 0,1 10,50" fill="none" stroke="white" strokeWidth="1" strokeOpacity="0.4" />
      </svg>
    </div>
    <span className="text-lg font-bold tracking-tight text-white">NanoPPT</span>
  </div>
);

export const Navbar: React.FC<NavbarProps> = ({ onStart, onTemplates, onPricing }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={clsx(
        'fixed top-0 w-full z-50 transition-all duration-300',
        scrolled
          ? 'bg-black/80 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Logo />

        <div className="hidden md:flex items-center gap-8">
          <button onClick={onTemplates} className="text-sm text-zinc-400 hover:text-white transition-colors">
            模板
          </button>
          <button onClick={() => {
            const el = document.getElementById('features');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }} className="text-sm text-zinc-400 hover:text-white transition-colors">
            功能
          </button>
          <button onClick={onPricing} className="text-sm text-zinc-400 hover:text-white transition-colors">
            定价
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button className="text-sm text-zinc-400 hover:text-white transition-colors px-4 py-2 rounded-lg border border-zinc-800 hover:border-zinc-600">
            登录
          </button>
          <button
            onClick={onStart}
            className="text-sm font-medium bg-white text-black px-5 py-2 rounded-lg hover:bg-zinc-200 transition-all"
          >
            开始使用
          </button>
        </div>
      </div>
    </nav>
  );
};