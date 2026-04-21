import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { NeuralCore } from '../graphics/NeuralCore';
import { ClubSolidLogo } from '../graphics/ClubSolidLogo';
import { ContentBlock } from '../ui/ContentBlock';
import { ServiceCard } from '../ui/ServiceCard';

export function HeroSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 25 });

  // Hero Text Transforms
  const heroOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);
  const heroY = useTransform(smoothProgress, [0, 0.1], [0, -100]);

  return (
    <section ref={containerRef} className="relative h-[450vh]">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00d992] rounded-full"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.3, 0.1],
              filter: ["blur(120px)", "blur(150px)", "blur(120px)"],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#818cf8] rounded-full"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.1, 0.25, 0.1],
              filter: ["blur(120px)", "blur(160px)", "blur(120px)"],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          />
        </div>

        {/* THE EVOLVING VISUAL */}
        <div className="relative z-10 w-full max-w-4xl flex items-center justify-center">
          <NeuralCore progress={smoothProgress} />
          <ClubSolidLogo progress={smoothProgress} className="w-64 h-64 md:w-[500px] md:h-[500px] drop-shadow-[0_0_30px_rgba(0,217,146,0.15)]" />
        </div>

        {/* STAGE 1: THE SPARK */}
        <motion.div 
          style={{ opacity: heroOpacity, y: heroY }} 
          className="absolute inset-0 flex items-center max-w-7xl mx-auto px-8 w-full z-20 pointer-events-none"
        >
          <div className="w-full text-left md:mt-0 mt-32">
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-[#00d992] font-mono text-[12px] tracking-[0.6em] uppercase mb-6 italic drop-shadow-md"
            >
              The thought engine
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
              className="text-7xl md:text-[140px] font-black tracking-tighter leading-[0.85] uppercase drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
              style={{ textShadow: '0 4px 40px rgba(0, 0, 0, 0.5)' }}
            >
              Vision to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#f2f2f2] to-[#8b949e]">Solid Form.</span>
            </motion.h1>
          </div>
        </motion.div>

        {/* STAGE 2: ABOUT US (REVEAL) */}
        <ContentBlock progress={smoothProgress} range={[0.2, 0.45]} className="flex items-end justify-center pb-24 md:pb-36 w-full">
          <div className="max-w-3xl text-center px-6">
            <h2 className="text-[#00d992] font-mono text-[10px] tracking-[0.5em] mb-6 uppercase italic flex items-center justify-center gap-4 drop-shadow-md">
              <span className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#00d992]/50"></span>
              ARCHITECTURE OF SUCCESS
              <span className="w-8 h-[1px] bg-gradient-to-l from-transparent to-[#00d992]/50"></span>
            </h2>
            <p className="text-xl md:text-3xl font-light text-[#b8b3b0] leading-relaxed drop-shadow-xl" style={{ textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}>
              We are <span className="text-[#f2f2f2] font-medium">ClubSolid</span> — a digital collective transforming ambition into 
              <span className="text-[#00d992] font-medium"> precision‑built, high‑performance web experiences.</span>
            </p>
          </div>
        </ContentBlock>

        {/* STAGE 3: SERVICES (REVEAL) */}
        <ContentBlock progress={smoothProgress} range={[0.55, 0.85]}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mx-auto">
            <ServiceCard 
              num="01"
              title="Convergent Design" 
              desc="High-fidelity UI/UX that aligns brand identity with user intuition."
            />
            <ServiceCard 
              num="02"
              title="Full-Stack Engineering" 
              desc="Robust architecture spanning web, mobile, and specialized cloud systems."
            />
            <ServiceCard 
              num="03"
              title="Strategic Scaling" 
              desc="Optimizing performance and automation for explosive digital growth."
            />
          </div>
        </ContentBlock>
      </div>

      {/* Scroll Anchor for Services */}
      <div id="services" className="absolute top-[55%] w-full h-10 pointer-events-none" />
    </section>
  );
}
