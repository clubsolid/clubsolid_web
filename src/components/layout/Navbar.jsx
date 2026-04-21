import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-8 py-6 ${
        isScrolled ? 'bg-[#050507]/80 backdrop-blur-xl border-b border-[#3d3a39]/50 py-4' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-8 h-8 relative flex items-center justify-center">
            <svg viewBox="0 0 400 300" className="w-full h-full text-[#00d992] group-hover:scale-110 transition-transform duration-500">
              <g fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
                <path d="M200 100 L100 50 L100 150 L200 200 L200 180 L120 140 L120 80 L200 120 Z" />
                <path d="M300 50 L200 100 L200 160 L280 120 L280 140 L200 180 L200 200 L300 150 L300 90 L220 130 L220 110 L300 70 Z" />
              </g>
            </svg>
          </div>
          <span className="text-[#f2f2f2] font-bold tracking-widest text-lg">CLUBSOLID</span>
        </div>
        
        <div className="hidden md:flex items-center gap-12">
          {['Services', 'Work', 'FAQ'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-[#8b949e] hover:text-[#00d992] text-[11px] font-bold uppercase tracking-[0.2em] transition-colors">
              {item}
            </a>
          ))}
          <a href="#connect" className="bg-[#101010] border border-[#3d3a39] text-[#00d992] px-7 py-2.5 rounded-full text-[11px] font-black tracking-widest hover:border-[#00d992] hover:bg-[#00d992]/5 transition-all flex items-center gap-2">
            START YOUR BUILD
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
