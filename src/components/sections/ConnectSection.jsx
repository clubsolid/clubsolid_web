import React from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';

export function ConnectSection() {
  return (
    <section id="connect" className="py-40 bg-[#050507] border-y border-[#3d3a39]/30 relative overflow-hidden">
      {/* Background graphic elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#00d992]/5 to-transparent pointer-events-none" />
      <div className="absolute -left-40 top-20 w-96 h-96 bg-[#00d992]/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-[#00d992] font-mono text-[10px] tracking-[0.5em] mb-6 uppercase italic">Connect</h2>
              <h3 className="text-5xl md:text-6xl font-black tracking-tight uppercase mb-8">Say Hi to <br />the Team!</h3>
              <p className="text-[#8b949e] text-lg leading-relaxed max-w-md">
                Whether you have a fully fleshed out concept or just a spark of inspiration, we're ready to help bring it to life. Got a Question? We’re All Ears.
              </p>
              
              <div className="mt-8 space-y-3 font-mono text-sm tracking-wide text-[#f2f2f2]">
                <div className="flex items-center gap-3 hover:text-[#00d992] transition-colors duration-300">
                  <span className="text-[#8b949e]">EMAIL //</span>
                  <a href="mailto:clubsolid.help@gmail.com">clubsolid.help@gmail.com</a>
                </div>
                <div className="flex items-center gap-3 hover:text-[#00d992] transition-colors duration-300">
                  <span className="text-[#8b949e]">PHONE //</span>
                  <a href="tel:+918089241819">+91 8089241819</a>
                </div>
              </div>

              <div className="mt-12 flex items-center gap-4 text-[#3d3a39]">
                <Sparkles size={24} className="text-[#00d992]/50" />
                <div className="h-px w-24 bg-[#3d3a39]/50"></div>
              </div>
            </motion.div>
          </div>

          <div className="lg:w-1/2 w-full">
            <motion.form 
              action="https://formsubmit.co/clubsolid.help@gmail.com" 
              method="POST"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-[#101010] border border-[#3d3a39]/50 p-8 md:p-12 rounded-3xl relative group"
            >
              <input type="hidden" name="_captcha" value="false" />
              {/* Subtle hover effect for the form card */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#00d992]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl pointer-events-none"></div>

              <div className="space-y-10 relative z-10">
                <div className="relative">
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    required
                    className="w-full bg-transparent border-b border-[#3d3a39] py-4 text-[#f2f2f2] placeholder-transparent focus:border-[#00d992] focus:outline-none transition-colors peer"
                    placeholder="Name"
                  />
                  <label htmlFor="name" className="absolute left-0 -top-3.5 text-[#8b949e] text-xs font-mono tracking-widest uppercase transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-placeholder-shown:normal-case peer-placeholder-shown:font-sans peer-focus:-top-3.5 peer-focus:text-xs peer-focus:font-mono peer-focus:uppercase peer-focus:text-[#00d992] cursor-text">
                    Name
                  </label>
                </div>

                <div className="relative">
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    required
                    className="w-full bg-transparent border-b border-[#3d3a39] py-4 text-[#f2f2f2] placeholder-transparent focus:border-[#00d992] focus:outline-none transition-colors peer"
                    placeholder="Email"
                  />
                  <label htmlFor="email" className="absolute left-0 -top-3.5 text-[#8b949e] text-xs font-mono tracking-widest uppercase transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-placeholder-shown:normal-case peer-placeholder-shown:font-sans peer-focus:-top-3.5 peer-focus:text-xs peer-focus:font-mono peer-focus:uppercase peer-focus:text-[#00d992] cursor-text">
                    Email Address
                  </label>
                </div>

                <div className="relative">
                  <textarea 
                    id="vision"
                    name="vision"
                    required
                    rows="4"
                    className="w-full bg-transparent border-b border-[#3d3a39] py-4 text-[#f2f2f2] placeholder-transparent focus:border-[#00d992] focus:outline-none transition-colors peer resize-none"
                    placeholder="Share your vision"
                  ></textarea>
                  <label htmlFor="vision" className="absolute left-0 -top-3.5 text-[#8b949e] text-xs font-mono tracking-widest uppercase transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-placeholder-shown:normal-case peer-placeholder-shown:font-sans peer-focus:-top-3.5 peer-focus:text-xs peer-focus:font-mono peer-focus:uppercase peer-focus:text-[#00d992] cursor-text">
                    Share your vision
                  </label>
                </div>

                <button 
                  type="submit"
                  className="group w-full mt-4 bg-[#050507] hover:bg-[#00d992]/10 border border-[#3d3a39] hover:border-[#00d992] text-[#f2f2f2] hover:text-[#00d992] py-5 px-8 rounded-xl font-bold tracking-widest uppercase text-sm flex justify-between items-center transition-all duration-300"
                >
                  <span>Submit Transmission</span>
                  <Send size={18} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                </button>
              </div>
            </motion.form>
          </div>

        </div>
      </div>
    </section>
  );
}
