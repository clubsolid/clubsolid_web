import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`border border-[#3d3a39] rounded-2xl mb-4 transition-all duration-300 ${open ? 'bg-[#151515] border-[#00d992]/30' : 'hover:border-[#3d3a39]'}`}>
      <button onClick={() => setOpen(!open)} className="w-full text-left p-8 flex justify-between items-center group">
        <span className={`text-lg font-bold tracking-tight transition-colors ${open ? 'text-[#00d992]' : 'text-[#f2f2f2]'}`}>{q}</span>
        {open ? <Minus className="text-[#00d992]" size={20} /> : <Plus className="text-[#3d3a39] group-hover:text-[#8b949e]" size={20} />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <p className="px-8 pb-8 text-[#8b949e] leading-relaxed text-sm max-w-2xl">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
