import React from 'react';
import { Plus } from 'lucide-react';

export function ServiceCard({ num, title, desc }) {
  return (
    <div className="group bg-[#101010] border border-[#3d3a39] p-10 rounded-2xl relative overflow-hidden transition-all duration-500 hover:border-[#00d992]/50 hover:-translate-y-2">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#00d992]/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="block text-[#00d992] font-mono text-[10px] mb-8 font-black tracking-widest">{num} —</span>
      <h4 className="text-2xl font-bold mb-4 uppercase tracking-tighter">{title}</h4>
      <p className="text-[#8b949e] text-sm leading-relaxed">{desc}</p>
      <div className="mt-8 pt-8 border-t border-[#3d3a39]/50 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-[#3d3a39] group-hover:text-[#00d992] transition-colors">
        Learn More <Plus size={14} />
      </div>
    </div>
  );
}
