import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export function WorkItem({ index }) {
  return (
    <div className="group cursor-pointer">
      <div className="aspect-[16/10] bg-[#101010] border border-[#3d3a39] rounded-3xl overflow-hidden mb-8 relative flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#00d992]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <div className="text-center">
          <div className="text-[120px] font-black text-[#f2f2f2]/5 select-none leading-none">0{index}</div>
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
             <button className="bg-[#f2f2f2] text-[#050507] px-8 py-3 rounded-full font-black text-xs tracking-widest">VIEW CASE STUDY</button>
          </div>
        </div>
      </div>
      <div className="flex justify-between items-end border-b border-[#3d3a39]/30 pb-6 group-hover:border-[#00d992]/50 transition-colors">
        <div>
          <h4 className="text-2xl font-bold uppercase tracking-tighter mb-2 group-hover:text-[#00d992] transition-colors">Nexus Platform Beta</h4>
          <p className="text-[#8b949e] text-xs font-mono uppercase tracking-widest italic">// Web Architecture / Fintech</p>
        </div>
        <div className="w-12 h-12 rounded-full border border-[#3d3a39] flex items-center justify-center text-[#8b949e] group-hover:bg-[#00d992] group-hover:text-[#050507] group-hover:border-[#00d992] transition-all">
          <ArrowUpRight size={20} />
        </div>
      </div>
    </div>
  );
}
