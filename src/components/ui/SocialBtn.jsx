import React from 'react';

export function SocialBtn({ icon, href }) {
  const content = icon;
  const className = "w-12 h-12 rounded-xl border border-[#3d3a39] flex items-center justify-center text-[#8b949e] hover:border-[#00d992] hover:text-[#00d992] hover:bg-[#00d992]/5 transition-all";

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }

  return (
    <button className={className}>
      {content}
    </button>
  );
}
