import React from 'react';
import { motion, useTransform } from 'framer-motion';
import { COLORS } from '../../constants/theme';

export function ClubSolidLogo({ progress, className = "" }) {
  // Logic to animate the logo "drawing" itself or glowing
  const pathLength = useTransform(progress, [0, 0.2], [0, 1]);
  const opacity = useTransform(progress, [0, 0.15], [0, 1]);
  const scale = useTransform(progress, [0.1, 0.3], [0.8, 1]);

  return (
    <motion.svg 
      viewBox="0 0 400 300" 
      className={className}
      style={{ opacity, scale }}
    >
      {/* Isometric Logo Shape based on provided image */}
      <g fill="none" stroke={COLORS.emerald} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
        {/* Left Wing (C Shape) */}
        <motion.path 
          d="M200 100 L100 50 L100 150 L200 200 L200 180 L120 140 L120 80 L200 120 Z" 
          style={{ pathLength }}
        />
        {/* Right Wing (S Shape) */}
        <motion.path 
          d="M300 50 L200 100 L200 160 L280 120 L280 140 L200 180 L200 200 L300 150 L300 90 L220 130 L220 110 L300 70 Z" 
          style={{ pathLength }}
        />
      </g>
      {/* Internal Glow Effect */}
      <motion.path 
        d="M200 100 L100 50 L100 150 L200 200 L300 150 L300 50 Z" 
        fill={COLORS.emerald}
        initial={{ opacity: 0 }}
        style={{ opacity: useTransform(progress, [0.2, 0.4], [0, 0.1]) }}
      />
    </motion.svg>
  );
}
