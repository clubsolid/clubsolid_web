import React from 'react';
import { WorkItem } from '../ui/WorkItem';

export function WorkSection() {
  return (
    <section id="work" className="py-32 px-8 bg-[#050507]">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-[#00d992] font-mono text-[10px] tracking-[0.5em] mb-6 uppercase italic">// THE EVIDENCE</h2>
            <h3 className="text-5xl md:text-8xl font-black tracking-tighter uppercase leading-none">
              Solidified <br />Results.
            </h3>
          </div>
          <p className="text-[#8b949e] max-w-xs text-sm font-medium leading-relaxed pb-2 border-l-2 border-[#3d3a39] pl-6">
            Curated selection of enterprise-grade deployments and strategic transformations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {[1, 2, 3, 4].map((i) => (
            <WorkItem key={i} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
