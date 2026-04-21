import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

export function LoadingScreen({ onComplete }) {
  useEffect(() => {
    // Prevent scrolling while loading
    document.body.style.overflow = 'hidden';
    
    // Total loading duration
    const timer = setTimeout(() => {
      onComplete();
    }, 2800); // 2.8 seconds

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = 'auto';
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050507]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <div className="relative flex items-center justify-center">
        {/* Animated Brand Name */}
        <motion.div className="flex gap-3 text-5xl md:text-7xl font-black tracking-tighter uppercase">
          <motion.span
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-[#f2f2f2] drop-shadow-[0_10px_30px_rgba(255,255,255,0.1)]"
          >
            Club
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-[#00d992] drop-shadow-[0_10px_30px_rgba(0,217,146,0.2)]"
          >
            Solid
          </motion.span>
        </motion.div>

        {/* Pulse Ring / Loading Indicator */}
        <motion.div
          className="absolute -inset-16 md:-inset-24 border-[1px] border-[#00d992]/20 rounded-full pointer-events-none"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1.2, opacity: [0, 0.5, 0] }}
          transition={{ duration: 2, delay: 0.6, ease: "easeOut" }}
        />
        
        {/* Subtle Progress Line */}
        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-48 h-[1px] bg-[#1a1a1e] overflow-hidden rounded-full">
          <motion.div
            className="h-full bg-gradient-to-r from-transparent via-[#00d992] to-transparent"
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ 
              duration: 1.5, 
              delay: 0.2, 
              ease: "easeInOut",
              repeat: Infinity,
              repeatDelay: 0.2
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}
