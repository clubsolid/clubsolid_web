import React from 'react';

export function FooterLink({ icon, label }) {
  return (
    <div className="flex items-center gap-4 text-[#8b949e] hover:text-[#f2f2f2] transition-colors cursor-pointer group">
      <div className="text-[#3d3a39] group-hover:text-[#00d992] transition-colors">{icon}</div>
      <span className="text-sm font-bold uppercase tracking-widest">{label}</span>
    </div>
  );
}
