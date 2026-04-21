import React from 'react';
import { motion, useTransform } from 'framer-motion';

export function ContentBlock({ progress, range, children, className = "flex items-center justify-center" }) {
  const opacity = useTransform(progress, [range[0], range[0] + 0.05, range[1] - 0.05, range[1]], [0, 1, 1, 0]);
  const y = useTransform(progress, [range[0], range[0] + 0.05], [40, 0]);

  return (
    <motion.div style={{ opacity, y }} className={`absolute inset-0 pointer-events-none z-30 ${className}`}>
      <div className="pointer-events-auto w-full px-6 md:px-12">
        {children}
      </div>
    </motion.div>
  );
}
