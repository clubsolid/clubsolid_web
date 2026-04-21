import React from 'react';
import { motion, useTransform } from 'framer-motion';
import { COLORS } from '../../constants/theme';

export function NeuralCore({ progress }) {
  // Mind particles that disappear as the logo solidifies
  const opacity = useTransform(progress, [0, 0.25], [1, 0]);
  const scale = useTransform(progress, [0, 0.3], [1, 1.5]);

  return (
    <motion.div style={{ opacity, scale }} className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <svg viewBox="0 0 200 200" className="w-96 h-96 opacity-40">
        {[...Array(12)].map((_, i) => (
          <motion.circle
            key={i}
            r="1"
            fill={COLORS.emerald}
            animate={{ 
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{ 
              duration: 3 + i, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            cx={100 + Math.cos(i) * 60}
            cy={100 + Math.sin(i) * 60}
          />
        ))}
        <circle cx="100" cy="100" r="40" stroke={COLORS.emerald} strokeWidth="0.5" fill="none" className="animate-pulse" />
      </svg>
    </motion.div>
  );
}
