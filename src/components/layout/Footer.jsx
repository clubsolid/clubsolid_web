import React from 'react';
import { ArrowUpRight, Globe, Clock, Mail } from 'lucide-react';
import { SocialBtn } from '../ui/SocialBtn';
import { FooterLink } from '../ui/FooterLink';

const Linkedin = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Twitter = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

const Instagram = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

export function Footer() {
  return (
    <footer className="bg-[#050507] pt-32 pb-12 px-8">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-32">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-6 h-6 relative flex items-center justify-center">
                <svg viewBox="0 0 400 300" className="w-full h-full text-[#00d992]">
                  <g fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M200 100 L100 50 L100 150 L200 200 L200 180 L120 140 L120 80 L200 120 Z" />
                    <path d="M300 50 L200 100 L200 160 L280 120 L280 140 L200 180 L200 200 L300 150 L300 90 L220 130 L220 110 L300 70 Z" />
                  </g>
                </svg>
              </div>
              <span className="font-black tracking-widest text-2xl uppercase">CLUBSOLID</span>
            </div>
            <p className="text-[#8b949e] text-lg max-w-sm leading-relaxed mb-10">
              The definitive partner for companies seeking to bridge the gap between concept and high-impact reality.
            </p>
            <div className="flex gap-4">
              <SocialBtn icon={<Linkedin size={18} />} href="https://www.linkedin.com/in/clubsolid" />
              <SocialBtn icon={<Twitter size={18} />} href="https://x.com/clubsolid_" />
              <SocialBtn icon={<Instagram size={18} />} href="https://www.instagram.com/clubsolid_/" />
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#00d992] mb-10 italic">Core Info</h4>
            <div className="space-y-8">
              <FooterLink icon={<Globe size={16}/>} label="Global / Remote" />
              <FooterLink icon={<Clock size={16}/>} label="09:00 — 18:00 UTC" />
              <FooterLink icon={<Mail size={16}/>} label="clubsolid.help@gmail.com" />
            </div>
          </div>

          <div className="md:col-span-4" id="connect">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#00d992] mb-10 italic">Connect</h4>
            <div className="space-y-6">
              <div>
                <p className="text-[#8b949e] text-[10px] font-bold uppercase tracking-widest mb-2">Location</p>
                <p className="text-[#f2f2f2] text-sm">Kochi, Kerala, India</p>
              </div>
              <div>
                <p className="text-[#8b949e] text-[10px] font-bold uppercase tracking-widest mb-2">Email</p>
                <p className="text-[#00d992] text-sm">clubsolid.help@gmail.com</p>
              </div>
              <div>
                <p className="text-[#8b949e] text-[10px] font-bold uppercase tracking-widest mb-2">Phone</p>
                <p className="text-[#f2f2f2] text-sm">+91 8089241819</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-[#3d3a39]/30 gap-6 text-[10px] font-bold tracking-[0.2em] text-[#3d3a39] uppercase">
          <p>© 2026 ClubSolid Collective. All rights reserved.</p>
          <div className="flex gap-12">
            <span>Privacy Protocol</span>
            <span>Terms of Engagement</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
